**`myFlat(arr, depth)` aur `myFlatMap(arr, fn)` likho, jo built-in `flat` aur `flatMap` jaisa behave karein.** `arr` mein numbers, words, doosre arrays ya **holes** (khaali jagah) ho sakte hain.

- `myFlat` ek **naya array** return karta hai. Wo `arr` par order mein chalta hai. Hole chhoot jaata hai. Jo item array hai use khola jaata hai, yaani uske items par bhi isi tarah chalte hain, agar us tak pahunchne mein `depth` se kam arrays khule hain; nahi to array waisa hi judta hai, andar jo bhi ho, holes bhi. Baaki har item waisa hi judta hai.
- `depth` na diya ho to 1 hai. `Infinity` bhi ho sakta hai. `depth` 0 ya kam ho to kuch nahi khulta, par `arr` ke holes phir bhi chhoot jaate hain.
- `myFlatMap` `arr` ki har bhari jagah ke liye `fn(value, index, arr)` call karta hai. Return hua array **ek baar** khulta hai; baaki kuch bhi waisa hi judta hai.

Strings kabhi nahi khulti aur `arr` nahi badalta. Tumhare functions chalte waqt `flat`, `flatMap` aur `concat` band hain.
