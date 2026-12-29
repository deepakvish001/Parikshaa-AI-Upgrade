Har stall **apne hi neighbours ke muqable** kitna akela hai, ye score karo. $\text{dist}(a, b)$ seedhi doori hai.

1. $r(a)$ $a$ se uske `k`-th sabse paas wale **doosre** stall tak ki doori hai. Ek jagah ke stalls ek-ek gine jaate hain.
2. $N(a)$ wo **saare** doosre stalls hain jinki doori zyada se zyada $r(a)$ ho; barabar dooriyon se `k` se zyada ho sakte hain.
3. $a$ ka room neighbours par average hai, jahan neighbour $b$ kabhi $r(b)$ se paas nahi maana jaata:

$$m(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \max(r(b), \text{dist}(a, b))$$

Ye `0` ho (ek jagah stalls ka dher) to $m(a)$ ke liye `0.5` lo.

4. Score:

$$\text{score}(a) = \frac{1}{|N(a)|} \sum_{b \in N(a)} \frac{m(a)}{m(b)}$$

Lagbhag 1 normal hai; 1 se bahut upar akela.

**`lonely_scores(X, k)` likho.** `X` `(n, d)` shape ka integer array hai, har row ek stall. Har stall ke score wala **1-D float array return karo**. `X` mat badalna.
