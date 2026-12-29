**Zyada se zyada `q` sawaalon me ek aisa box dhoondho jisme zyada baar aane wala rang ho.**

`n` band boxes hain, har ek me ek red ya blue ball. Tum na ball dekhte ho na rang sunte ho. Sirf do boxes `i` aur `j` chunkar pooch sakte ho ki unki balls ka rang **same** hai ya nahi.

- Agar ek rang zyada boxes me hai, to us rang wale kisi bhi box ka number lautao.
- Agar red aur blue theek barabar hain, to `0` lautao.

Limit `q` tight hai, par `n` boxes ko kisi bhi tarah bharo, kaafi hai.

`majorityBox(n, q)` likho (Python aur C me: `majority_box`) jo box number ya `0` lautaye. Starter ka `ask(i, j)` call karo:

- `1 ≤ i, j ≤ n`. Rang same ho to true, nahi to false.
- Har call ek sawaal hai. `q` se zyada sawaal par program `Too many questions` print karke ruk jaata hai, aur jawab galat hota hai.

Input me `ask` ke liye rang hain. Tumhare function ko unhe nahi padhna hai.
