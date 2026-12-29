**Teen functions likho jo built-in array methods jaisa behave karein**, **holes** wale arrays par bhi (wo jagah jahan kabhi kuch rakha hi nahi gaya, jaise `[4, , 9]`).

- `myMap(arr, fn)` usi length ka naya array return karta hai. Har bhare index `i` par usme `fn(arr[i], i, arr)` hai. Hole hole hi rehta hai, aur uske liye `fn` call nahi hota.
- `myFilter(arr, fn)` bina holes ka naya array return karta hai, jisme wo `arr[i]` values order mein hain jinke liye `fn(arr[i], i, arr)` true hai.
- `myReduce(arr, fn, init)` bhare indexes par left se right `acc = fn(acc, arr[i], i, arr)` call karta hai aur aakhri `acc` return karta hai. Agar call mein teesra argument hai to `acc` usi se shuru hota hai, **chahe wo `undefined` ho**. Agar sirf do arguments hain to `acc` pehli bhari value se shuru hota hai aur calls us index ke baad se hoti hain. Teesra argument na ho aur koi bhari value na ho, to **`TypeError` throw karo**.

Tumhare functions chalte waqt `map`, `filter`, `reduce`, `reduceRight`, `forEach`, `flat` aur `flatMap` band hain.
