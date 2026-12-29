Do heat maps banao jo dikhaayein ki picture ke kis hisse ne class $c$ banayi, aur unhe compare karo.

Aakhri layer `maps` $(K, h, w)$ deti hai; channel $k$ $A_k$ hai. Har channel ka uske $h \cdot w$ cells par average $z_k$ hai, aur bias ke saath weights $W$ $(M, K)$ scores aur chances dete hain:

$$s_m = b_m + \sum_{k} W[m, k] \cdot z_k, \qquad p_m = \frac{e^{s_m}}{\sum_{j} e^{s_j}}$$

Class $c$ sabse likely ho, ye zaroori nahi.

**Map 1:** $\; S_1 = \sum_k W[c, k] \cdot A_k$.

**Map 2:** $a_k$, $\dfrac{\partial \ln p_c}{\partial A_k[i, j]}$ ka **saare cells** $(i, j)$ par mean hai. Phir $S_2 = \sum_k a_k \cdot A_k$.

Har map ko is order mein poora karo:

1. negative cells ko 0 karo;
2. `height` × `width` tak bada karo: nayi row $Y$ purani jagah $y = (Y + 0.5) \cdot h / \text{height} - 0.5$ padhti hai, $0 \dots h - 1$ mein clamp, columns bhi waise, paas ke cells linearly mila kar;
3. sabse bade number se divide karo; poori zero table 0 hi rehti hai.

Taiyaar $P$, $Q$ compare karo: `agree` $= \sum \min(P, Q) \, / \sum \max(P, Q)$, ya dono poore 0 hon to 1.

**`where_it_looked(maps, W, b, c, height, width)` likho.** Map 1, map 2 aur `agree` return karo. Inputs ko mat badalna. Step 2 `enlarge(table, height, width)` ki tarah taiyaar hai.

Scores mein hazaaron ka farak ho sakta hai. Chance theek 1 store ho sakta hai, lekin uska asli gradient phir bhi 0 nahi, aur map 2 ko dikhana hai.
