`n` servers ki row ko **safe batches** me kaatne ke tareeke gino. Server `i` me `m[i]` GB memory hai.

Har batch paas-paas wale servers ka ek hissa hai, aur har server theek ek batch me hai. Batch **safe** tab hai jab:

- usme kam se kam `L` aur zyada se zyada `K` servers hain;
- uske pehle (sabse left) server ki memory batch ke har doosre server se **strictly zyada** hai;
- uske aakhri (sabse right) server ki memory batch ke har doosre server se **strictly kam** hai.

Ek server wala batch aakhri do niyam apne aap maanta hai.

**Tareekon ki ginti lautao, modulo `1000000007`.** Do tareeke alag hain jab koi cut alag jagah par ho.

Function `drainPlans(m, L, K)` likho (Python aur C me: `drain_plans`).
