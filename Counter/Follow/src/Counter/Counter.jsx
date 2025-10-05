import React, { useState } from 'react'

const Counter = () => {

    const [data,setdata]=useState(false)
  return (
    <div>
        <button onClick={()=> setdata(!data)}>{data ? "Folllowing" : "Follow"}</button>
    </div>
  )
}

export default Counter