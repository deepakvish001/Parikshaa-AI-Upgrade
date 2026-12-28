Ek X-ray room mein network kehta hai "fracture". Doctor poochte hain: picture ke kis hisse ki wajah se tumne ye kaha? Jawab ek heat map hai, aur use banane ke do tareeke hain.

Network ki aakhri layer `maps` deti hai jinka shape $(K, h, w)$ hai: channel, row, column; uske channel $k$ ko $A_k$ kaho. Har channel ka apne $h \cdot w$ cells par mean $z_k$ hai, aur weights ki table $W$, shape $(M, K)$, har class ke bias ke saath $M$ classes mein se har ek ko ek score deti hai. Scores se chances bante hain:

$$s_m = b_m + \sum_{k} W[m, k] \cdot z_k, \qquad p_m = \frac{e^{s_m}}{\sum_{j} e^{s_j}}$$

Doctor class $c$ ke baare mein poochte hain; zaroori nahi ki wo sabse zyada chance wali ho.

**Map 1** class ke weights leta hai: $\; S_1 = \sum_k W[c, k] \cdot A_k$.

**Map 2** gradients leta hai. $a_k$ saare cells $(i, j)$ par $\dfrac{\partial \ln p_c}{\partial A_k[i, j]}$ ka **mean** hai. Phir $S_2 = \sum_k a_k \cdot A_k$.

Dono tables ko ek hi tarah poora karo, isi kram mein:

1. negative cells ki jagah 0 rakho;
2. `height` rows aur `width` columns tak bada karo: nayi row $Y$ purani row position $y = (Y + 0.5) \cdot h / \text{height} - 0.5$ padhti hai, jo $0 \dots h - 1$ ke andar rakhi jaati hai, columns bhi waise hi, aur sabse paas ke cells ko linearly milati hai;
3. badi table ke sabse bade number se divide karo. Jo table har jagah 0 hai wo 0 hi rehti hai.

Ant mein dono taiyaar maps $P$ aur $Q$ ko compare karo: `agree` $= \sum \min(P, Q) \, / \sum \max(P, Q)$, cell dar cell, ya 1 jab dono maps har jagah 0 hon.

**`where_it_looked(maps, W, b, c, height, width)` likho.** Map 1, map 2 aur `agree` return karo. Inputs ko mat badalna. Step 2 starter mein `enlarge(table, height, width)` naam se taiyaar hai.

Dhyaan do: scores mein hazaaron ka farq ho sakta hai. Chance 1 ke itna paas ho sakta hai ki computer theek 1 rakh le, par uska asli gradient tab bhi 0 nahi hota, aur map 2 mein wo dikhna chahiye. Function ke aas paas ka program cases padhta hai aur result print karta hai.
