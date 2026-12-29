100,000 speakers tak ki causal attention bina weights ki table ke nikaalo (wo table 80 GB maangti). Weights `exp` se nahi, **feature map** se aate hain.

Speaker `i` ki `d` numbers wali query $q_i$ aur key $k_i$ hai, aur `m` numbers wali value $v_i$. $\phi$ list ke har number par alag chalta hai, aur result hamesha 0 se bada hota hai:

$$\phi(x) = 1 + x \ \text{ for } \ x \ge 0 \qquad \phi(x) = \frac{1}{1 - x} \ \text{ for } \ x < 0$$

Listener $i$ speaker $j$ ko jo weight deta hai, aur listener $i$ ka output, ye hain

$$w_{ij} = \phi(q_i) \cdot \phi(k_j) \qquad out_i = \frac{\sum_j w_{ij} \, v_j}{\sum_j w_{ij}}$$

jahan dot, dot product hai. Sums **usi talk** ke speakers $j \le i$ par chalte hain (listener khud bhi, baad wala koi nahi). Kai talks ek ke baad ek pack hain: `start[i] = 1` yaani jagah `i` par nayi talk shuru, aur `i` se pehle kaha kuch ab nahi suna jaata. `start[0]` hamesha 1 hai.

**`long_talk(Q, K, V, start)` likho.** `Q` aur `K` `(n, d)` shape ke float arrays hain, `V` `(n, m)` shape ka float array, aur `start` `(n,)` shape ka integer array. `(n, m)` shape ka **float array return karo**. Function `phi` starter me taiyaar hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
