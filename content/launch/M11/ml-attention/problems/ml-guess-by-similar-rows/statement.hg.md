Bina training ke attention se nayi rows ki class ka andaaza lagao: nayi row **query** hai, purani rows **keys** aur unke labels **values**.

Nayi row $x$ aur labels $y_1, \dots, y_n$ wali purani rows $r_1, \dots, r_n$ ke liye class $c$ ka vote hai

$$\text{vote}_c = \sum_{i:\ y_i = c} w_i \qquad w_i = \frac{\exp(-\|x - r_i\|^2 / T)}{\sum_{j=1}^{n} \exp(-\|x - r_j\|^2 / T)}$$

aur andaaza sabse bade vote wali class hai. $T > 0$ **temperature** hai: chhota ho to sirf sabse paas wali row bolti hai; bada ho to saari rows barabar bolti hain.

Data (weather notebook: din ke kuch measurements, aur uske baad kaisi shaam hui):

- Columns alag units me hain: koi 4 se 6 tak, koi 1000 se 3000 tak. Kisi column ki har row me ek hi number bhi ho sakta hai.
- Lambi notebooks me lagbhag paanch me se ek label galat copy hua tha.
- `T` diya nahi hai. Har notebook me sabse accha wala alag hota hai.

**`guess(rows, labels, classes, new_rows)` likho.** `rows` `(n, d)` shape ka float array hai, `labels` `(n,)` shape ka integer array jisme values `0` se `classes - 1` tak hain, aur `new_rows` `(m, d)` shape ka float array. `m` whole numbers return karo, andaaza ki gayi classes. Inputs ko mat badalna.

Columns ko jaise chaho taiyaar karo aur `T` chuno. **Bar:** har test me kam se kam 85 percent andaaze sahi hone chahiye. Nayi rows ki sahi classes input me nahi hain.

Function ke aas paas ka program notebook padhta hai aur andaaze print karta hai.
