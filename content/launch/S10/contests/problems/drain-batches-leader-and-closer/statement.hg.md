Office ki server-room team upgrade ke liye `n` servers ki ek row drain karegi. Server `i` me `m[i]` GB memory hai. Team row ko **batches** me kaat-ti hai: har batch paas-paas wale servers ka ek hissa hai, aur har server theek ek batch me hai.

Batch **safe** tab hai jab teeno niyam sahi hon:

- usme kam se kam `L` aur zyada se zyada `K` servers hain;
- uske pehle (sabse left) server ki memory batch ke har doosre server se **strictly zyada** hai;
- uske aakhri (sabse right) server ki memory batch ke har doosre server se **strictly kam** hai.

Ek server wala batch aakhri do niyam apne aap maanta hai. **Poori row ko safe batches me kaatne ke tareeke gino**, modulo `1000000007`. Do tareeke alag hain jab koi cut alag jagah par ho.

Function `drainPlans(m, L, K)` likho (Python aur C me: `drain_plans`) jo ye ginti lautaye.
