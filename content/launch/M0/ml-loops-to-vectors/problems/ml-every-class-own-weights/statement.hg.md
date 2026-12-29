Har bachche ke paper marks ko ek final score me badlo, uski apni class ke plan se.

`b` classes hain, har ek me `n` bachche, aur sab wahi `d` papers likhte hain. Har class ke paas do step ka plan hai, 1 phir 2:

1. ek table `weights`: har paper ki row, `k` skills ke column. Skill score = har paper ke marks guna us skill ke liye us paper ka weight, sab jud kar.
2. ek list `value`: har skill kitni gini jaati hai. Final score = har skill score guna uski value, sab jud kar.

Class $c$ ke bachche $i$ ke liye, paper $p$ aur skill $s$:

$$\text{final}_{c,i} = \sum_{s} \text{value}_{c,s} \cdot \left( \sum_{p} \text{marks}_{c,i,p} \cdot \text{weights}_{c,p,s} \right)$$

Ek hi shape ki kai tables ek array me stack hon to wo **batch** hai; yahan har array ka pehla axis class hai.

**`final_scores(marks, weights, value)` likho.** Shapes `(b, n, d)`, `(b, d, k)` aur `(b, k)` hain.

**Shape `(b, n)` ka array return karo.** Har class sirf **apne** weights aur values use karti hai.

`n` aur `d` barabar hon tab dhyan rakho: bachche aur paper ulajh jaayein to error nahi aata, sirf score galat aate hain. Sabse bade tests har bachche, paper aur skill par Python loop ke liye bahut bade hain.
