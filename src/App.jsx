import { useEffect, useState } from "react"

function App(){

    const  [text ,setText] = useState("");
    // const [todos,setTodos] = useState([]);
    const [todos, setTodos] = useState(JSON.parse(localStorage.getItem("todos")) || [])
    const [editIndex,setEditIndex] = useState(null)


    useEffect(()=>{
      localStorage.setItem("todos",JSON.stringify(todos));
    },[todos])

   useEffect(()=>{
  const savedTodos = localStorage.getItem("todos")
  setTodos(JSON.parse(savedTodos))
  },[])

  function btnHandler (){
    if(editIndex !== null) {
    setTodos(todos.map((todo, i) => i === editIndex ? text : todo))
    setEditIndex(null)
    setText("")
  } else {
    setTodos([...todos, text])
    setText("")
  }
  }

const handleChange = (event) => {
  setText(event.target.value)
  console.log(text)
}

const deleteTodoHandler = (index) =>{
  setTodos(todos.filter((todo, i) =>  i !== index))
}

const editTodo =(todo,index)=>{
setText(todo)
setEditIndex(index)
}
  return (
    <div>
      <h1>My todo App</h1>

      <input type="text" value={text} onChange={handleChange}  placeholder="enter your todo task" />
      <br />
      <button onClick={btnHandler}>submit</button>

      <br />



    {
      todos.map((todo,index) =>{
        return(
          <div>
            <p>{todo}</p>
            <button onClick={()=>deleteTodoHandler(index)}>Delete todo</button>
            <button onClick={()=>editTodo(todo, index)}>Edit todo</button>

          </div>
        )
      }) 
    }

    



    </div>
  )
}

export default App