Do bird clusters ke beech chaar aam distances nikaalo.

Jhund $A$ mein $n$ chidiyan, $B$ mein $m$, aur $d(a, b)$ chidiya $a$ aur $b$ ki seedhi doori hai.

- **single**: $a$ $A$ mein aur $b$ $B$ mein wale saare jodon par sabse chhota $d(a, b)$
- **complete**: un jodon par sabse bada $d(a, b)$
- **average**: saare $n \cdot m$ jodon par $d(a, b)$ ka mean
- **Ward**: jhund ek hone par total squared spread kitna badhta hai; $\bar{a}$, $\bar{b}$ mean points hon to

$$\text{ward} = \frac{n \cdot m}{n + m} \cdot \|\bar{a} - \bar{b}\|^2$$

Iska square root nahi lete.

**`four_gaps(A, B)` likho.** `A` ka shape `(n, d)` aur `B` ka `(m, d)`: har chidiya ki row, har coordinate ka column. **Chaar numbers return karo**, kram single, complete, average, Ward. Inputs mat badalna.
