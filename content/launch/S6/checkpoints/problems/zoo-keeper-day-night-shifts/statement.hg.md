**Saare jobs khatam karne ke liye kam se kam shifts batao.** Agar rules gol ghoomte hain aur kuch jobs kabhi nahi ho sakte, to jawab `-1` hai.

- `n` jobs hain. Job `i` **day** job (`D`) hai ya **night** job (`N`).
- `m` rules hain. Rule `a b` kehta hai ki job `b` shuru karne se pehle job `a` khatam ho.
- Shifts badalti rehti hain: **day, night, day, night**, aise. Pehli day shift hai.
- Day shift sirf `D` jobs aur night shift sirf `N` jobs karti hai.
- Ek shift **kitne bhi** jobs ek ke baad ek kar sakti hai, bas har job ke pehle wale jobs khatam ho chuke hon, chahe usi shift me pehle.
- Shift koi job na kare tab bhi gini jaati hai.

`fewestShifts(n, kinds, rules)` likho (Python aur C me: `fewest_shifts`).
