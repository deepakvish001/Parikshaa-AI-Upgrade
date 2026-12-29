Random sketch ke column space ke andar `A` ka best rank-`k` approximation dhundo, aur uski singular values aur kho gaya share do.

`A` badi table hai. `G` me `A` ke har column ki ek row aur `l` columns random numbers hain. `p` extra passes ke saath sketch in `l` columns ka hai:

$$Y = (A A^\top)^p A \, G$$

Table **reachable** hai jab uska har column $Y$ ke columns ke multiples ka jod ho. Usme **zyada se zyada `k` layers** hain jab wo (ek column) guna (ek row) wali zyada se zyada `k` tables ka jod ho.

$T$ wo reachable table hai jisme `k` tak layers hon aur jo $A$ ke sabse paas ho, yaani $\sum_{ij} (A_{ij} - T_{ij})^2$ sabse chhota.

**`sketch_layers(A, G, p, k)` likho** aur **return karo:**

- $T$ ki `k` singular values ka array, sabse badi pehle, kam hon to end me zeros;
- kho gaya share $\sum_{ij} (A_{ij} - T_{ij})^2 \; / \; \sum_{ij} A_{ij}^2$ (zeros wali table ke liye 0).

$Y$ ko bilkul waise hi compute karo to zyada passes par jawab kharab hota hai: saare columns ek hi disha me aa jaate hain. Formula sirf batata hai ki kaunsa $T$ chahiye; wahan kaise pahunchna hai ye tumhari marzi. $T$ "reachable" shabd ke bina wali best `k`-layer table nahi hai.

Test tables chhoti hain, aur har ready `np.linalg` call allowed hai.
