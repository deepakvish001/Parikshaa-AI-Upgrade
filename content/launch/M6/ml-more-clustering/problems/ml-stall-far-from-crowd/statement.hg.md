Agle chai stall se pachaas metre bhare bazaar mein door hai aur highway par bahut paas. Isliye stall sirf apne neighbours ke muqable **akela** hota hai. Maan lo $\text{dist}(a, b)$ do stalls ke beech ki seedhi distance hai.

1. $r(a)$ stall $a$ se uske `k`-ve sabse nazdeek **doosre** stall ki distance hai. Ek hi jagah ke stalls alag alag gine jaate hain.
2. Neighbours $N(a)$ wo **saare** doosre stalls hain jinki distance $r(a)$ se zyada nahi. Distance barabar ho to ye `k` se zyada ho sakte hain.
3. $a$ ki khuli jagah uske neighbours par average hai, jahan neighbour $b$ ko $r(b)$ se paas kabhi nahi maana jaata:

$$m(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \max(r(b), \text{dist}(a, b))$$

Agar ye average `0` ho (ek hi jagah stalls ka dher), to $m(a)$ ke liye `0.5` lo.

4. Score $a$ ki khuli jagah ko har neighbour ki khuli jagah se compare karta hai:

$$\text{score}(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \frac{m(a)}{m(b)}$$

Lagbhag 1 normal hai; 1 se bahut upar ka score akela hai.

**`lonely_scores(X, k)` likho.** `X` shape `(n, d)` ka integer array hai, har row ek stall. Har stall ke score ka 1-D float array return karo. `X` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
