Ek school mein `b` classes hain, har ek mein `n` bachche. Har bachcha wahi `d` papers likhta hai. Lekin har class teacher ka apna marking plan hai, do steps ka.

**Step 1: papers se skills.** Class ki ek table `weights` hai: har paper ki ek row aur `k` skills (reading, logic, ...) mein se har ek ka ek column. Bachche ka ek skill ka score hai har paper ke marks guna us skill ke liye us paper ka weight, sab jod kar.

**Step 2: skills se ek number.** Class ki ek list `value` bhi hai: kaunsi skill kitni ginti hai. Final score hai har skill score guna uski value, sab jod kar.

Class $c$ ke bachche $i$ ke liye, paper $p$ aur skill $s$ ke saath:

$$\text{final}_{c,i} = \sum_{s} \text{value}_{c,s} \cdot \left( \sum_{p} \text{marks}_{c,i,p} \cdot \text{weights}_{c,p,s} \right)$$

$\sum_{p}$ ka matlab hai "saare papers par jodo". Ek hi shape ki kai tables, ek array mein upar neeche rakhi hui, **batch** kehlati hain; yahan har array ka pehla axis class hai.

**`final_scores(marks, weights, value)` likho.** Shapes hain `(b, n, d)`, `(b, d, k)` aur `(b, k)`. Shape `(b, n)` ka array return karo. Class sirf **apne** weights aur values use karti hai.

Jab `n` aur `d` barabar hon tab dhyan rakho: bachche aur papers ulat jaayein to koi error nahi aata, sirf scores galat aate hain. Sabse bade tests har bachche, paper aur skill par chalne wale Python loop ke liye bahut bade hain.
