Galat type hue village naamon ka route theek karo: typing slips aur "kis village ke baad aam taur par kaunsa aata hai", dono dekhkar sahi naamon ka sabse sasta sequence chuno.

- `vocab`: `V` sahi naam, ids `0` se `V - 1`.
- `step`: whole numbers, shape `(V + 1, V + 1)`. `step[a, b]` village `a` se village `b` jaane ka cost hai, aam raasta ho to chhota. Row `V` route ki shuruaat hai aur column `V` uska ant.
- `typed`: `n` naam, jaise type hue the.

Do naamon ke beech ki **slips** taiyaar function `slips(typed, vocab)` ginta hai, jo `(n, V)` shape ka int array deta hai. Slip yaani ek letter zyada, ek letter gayab, ek galat letter, ya do padosi letters ulte order me. $x$ ke pehle $i$ letters aur $y$ ke pehle $j$ letters ke liye $D_{ij}$ me, $D_{i0} = i$, $D_{0j} = j$, warna $D_{ij}$ inme sabse chhota hai:

- $D_{i-1,j} + 1$ aur $D_{i,j-1} + 1$;
- $D_{i-1,j-1}$, plus 1 agar $x_i \ne y_j$;
- $D_{i-2,j-2} + 1$, sirf agar $i, j \ge 2$ aur $x_i = y_{j-1}$ aur $x_{i-1} = y_j$.

Har typed naam ke **candidates** wo villages hain jo zyada se zyada `far` slips door hain. Aisa koi na ho, to sabse kam slips wale saare villages candidates hain.

Route $r_1, \dots, r_n$ har typed naam ke liye ek candidate chunta hai; village dobara aa sakta hai. $s_i$ typed naam $i$ aur village $r_i$ ke beech ki slips hain aur `slip` ek slip ka daam, to route ka cost hai

$$\text{step}(V, r_1) + \sum_{i=2}^{n} \text{step}(r_{i-1}, r_i) + \text{step}(r_n, V) + \text{slip} \cdot \sum_{i=1}^{n} s_i$$

**`fix_route(vocab, step, typed, slip, far)` likho.** Sabse saste route ki ids aur uska cost return karo. Kai routes ka cost barabar ho, to jahan wo **pehli** baar alag hote hain wahan chhoti id wala lo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
