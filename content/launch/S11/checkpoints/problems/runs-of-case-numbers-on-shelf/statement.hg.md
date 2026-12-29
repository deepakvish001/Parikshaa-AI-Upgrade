Har sawaal ke liye shelf ke ek hisse ke case numbers me runs ki ginti batao.

- Shelf par `n` boxes hain. Box `i` ka case number `a_i` hai; kai boxes ek case ke ho sakte hain.
- Sawaal position `l` se `r` tak ke boxes chunta hai. Wahan ke case numbers ek-ek baar lo aur sort karo. Bina gap ke ek ke baad ek aane wale numbers ek **run** hain. Numbers `2, 3, 4, 7, 9, 10` se 3 runs bante hain: `2-4`, `7` aur `9-10`.

`q` sawaal lock hain. Sawaal `j` `x_j` aur `y_j` se diya jaata hai. `last` sawaal `j - 1` ka jawab hai, pehle ke liye `0`. Tab `l = ((x_j + last) mod n) + 1` aur `r = ((y_j + last) mod n) + 1`. Agar `l > r` ho to swap karo.

Function `countRuns(a, x, y)` likho (Python aur C me: `count_runs`). **Jawab order me return karo.**
