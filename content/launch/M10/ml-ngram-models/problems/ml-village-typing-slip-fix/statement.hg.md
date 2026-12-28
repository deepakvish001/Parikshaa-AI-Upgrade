Ek bus conductor chhote phone par route ke gaon type karta hai, aur galtiyan ho jaati hain. `ranpur` ka matlab `rampur`, `raipur` ya `ranipur` ho sakta hai: sirf aas paas ke gaon bata sakte hain. Purane routes batate hain ki aam taur par kaunse gaon ke baad kaunsa aata hai.

`vocab` mein `V` sahi naam hain, ids `0` se `V - 1`. `step` whole numbers ki table hai, shape `(V + 1, V + 1)`: `step[a, b]` gaon `a` se gaon `b` jaane ki cost hai, aam ho to chhoti. Row `V` route ki shuruaat hai aur column `V` uska ant. `typed` mein `n` naam hain, jaise type hue.

Do naamon ke beech ki **slips** ready function `slips(typed, vocab)` ginta hai, jo `(n, V)` shape ka int array return karta hai. Ek slip matlab ek letter zyada, ek letter kam, ek galat letter, ya do padosi letters ulte kram mein. $x$ ke pehle $i$ letters aur $y$ ke pehle $j$ letters ke liye $D_{ij}$ lo: $D_{i0} = i$, $D_{0j} = j$, aur warna $D_{ij}$ inmein sabse chhota hai

- $D_{i-1,j} + 1$ aur $D_{i,j-1} + 1$;
- $D_{i-1,j-1}$, aur 1 zyada agar $x_i \ne y_j$;
- $D_{i-2,j-2} + 1$, sirf jab $i, j \ge 2$ aur $x_i = y_{j-1}$ aur $x_{i-1} = y_j$.

Har typed naam ke **candidates** wo gaon hain jo zyada se zyada `far` slips door hain. Agar aisa koi nahi, to candidates sabse kam slips wale gaon hain, wo saare.

Route $r_1, \dots, r_n$ har typed naam ke liye ek candidate chunta hai, aur ek hi gaon dobara aa sakta hai. $s_i$ typed naam $i$ aur gaon $r_i$ ke beech ki slips ho aur `slip` ek slip ka daam, to uski cost hai

$$\text{step}(V, r_1) + \sum_{i=2}^{n} \text{step}(r_{i-1}, r_i) + \text{step}(r_n, V) + \text{slip} \cdot \sum_{i=1}^{n} s_i$$

**`fix_route(vocab, step, typed, slip, far)` likho.** Sabse saste route ki ids aur uski cost return karo. Agar kai routes ki cost barabar ho, to wo lo jiski id us **pehli** jagah par chhoti hai jahan wo alag hote hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
