Ek mausam club ke paas purane dinon ki notebook hai: har din ke kuch measurements aur ek label, yaani uske baad shaam kaisi rahi. Naye dinon ke liye sirf measurements hain. Attention bina kisi training ke label ka andaza laga sakta hai: nayi row **query** hai, purani rows **keys** hain, aur unke labels **values**.

Nayi row $x$ aur purani rows $r_1, \dots, r_n$ ke liye, jinke labels $y_1, \dots, y_n$ hain, class $c$ ka vote hai

$$\text{vote}_c = \sum_{i:\ y_i = c} w_i \qquad w_i = \frac{\exp(-\|x - r_i\|^2 / T)}{\sum_{j=1}^{n} \exp(-\|x - r_j\|^2 / T)}$$

aur andaza wo class hai jiska vote sabse bada ho. $T > 0$ **temperature** hai: chhota ho to sirf sabse paas wali row bolti hai; bada ho to saari rows barabar bolti hain.

Notebook ke baare mein teen baatein:

- Columns alag-alag units mein hain: ek 4 se 6 tak ho sakta hai aur doosra 1000 se 3000 tak. Koi column har row mein ek hi number bhi rakh sakta hai.
- Lambi notebooks mein lagbhag paanch mein se ek label galat copy hua hai.
- `T` koi nahi batata. Sabse achha wala har notebook ke liye alag hota hai.

**`guess(rows, labels, classes, new_rows)` likho.** `rows` shape `(n, d)` ka float array hai, `labels` shape `(n,)` ka integer array jisme `0` se `classes - 1` tak values hain, aur `new_rows` shape `(m, d)` ka float array. `m` poore numbers return karo, yaani andaza lagayi classes. Inputs ko mat badalna.

Columns ko taiyaar karna aur `T` chunna tumhare haath mein hai. **Bar:** har test mein kam se kam 85 percent andaze sahi hone chahiye. Nayi rows ki sahi classes input mein nahi hain.

Function ke aas paas ka program notebook padhta hai aur andaze print karta hai.
