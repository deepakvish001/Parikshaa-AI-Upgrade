`vector<vector<int>>& shelves` par chaar functions likho: book codes ki alag lambai wali rows. `n` shelves hain; shelf `r` (`1` se) `shelves[r - 1]` hai. Sab khaali shuru hoti hain.

- `void shelve(shelves, r, code)`: book shelf `r` ke right end par.
- `void takeLast(shelves, r)`: shelf `r` ki sabse right wali book hatao; khaali ho to kuch nahi.
- `int bookAt(shelves, r, c)`: shelf `r` ki jagah `c` ka code, `1` se ginkar, ya aisi jagah na ho to `-1`.
- `void shiftShelf(shelves, a, b)`: shelf `a` ki saari books shelf `b` ke right end par, usi order mein. Shelf `a` khaali. `a`, `b` ke barabar ho to kuch nahi badalta.

Baaki likha hua hai: wo shelves banata hai, functions call karta hai aur print karta hai.
