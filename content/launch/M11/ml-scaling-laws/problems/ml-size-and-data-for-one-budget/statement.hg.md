`C` training flops ko model size `N` aur data `D` par aise kharch karo ki loss sabse kam ho. Training lagbhag ye kharch leti hai

$$C = 6 \cdot N \cdot D$$

yaani ek zyada lo to doosra kam. Final loss aise hai

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

$E$ wo floor hai jise koi model nahi haraa sakta, $A$ aur $\alpha$ batate hain ki size kitni tezi se madad karta hai, $B$ aur $\beta$ ki data kitni tezi se.

**`split_budget(E, A, alpha, B, beta, C, sizes)` likho.** Ye poora budget kharch karke paanch cheezein return karta hai:

1. `best_n`: sabse kam loss wala size $N$,
2. `best_d`: tab budget jitne tokens $D$ kharidta hai,
3. `loss`: us point par loss $L$,
4. `grow`: budget 10 guna bada ho to best size kitne guna bada hota hai,
5. `extra`: ek array. `sizes` ke har size $M$ ke liye, agar size $M$ train karein aur **wahi budget** uske tokens de, to loss sabse kam se kitna zyada hai.

$N$ aur $D$ ko real numbers maano; round mat karo. Pehle haath se formula nikaalo: search ki zarurat nahi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
