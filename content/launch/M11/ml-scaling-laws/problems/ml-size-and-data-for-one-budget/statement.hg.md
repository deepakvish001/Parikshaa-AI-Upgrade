Ek language model train karne ke liye tumhare paas `C` flops hain. Tum zyada parameters `N` le sakte ho ya zyada tokens `D` padha sakte ho, par training ka kharch lagbhag itna hai:

$$C = 6 \cdot N \cdot D$$

yaani ek badhega to doosra ghatega. Chhote runs se final loss ka ye niyam mila:

$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$$

$E$ wo floor hai jisse neeche koi model nahi jaata, $A$ aur $\alpha$ batate hain ki size kitni tezi se madad karta hai, $B$ aur $\beta$ batate hain ki data kitni tezi se.

**`split_budget(E, A, alpha, B, beta, C, sizes)` likho.** Ye poora budget kharch karta hai aur paanch cheezein return karta hai:

1. `best_n`: wo size $N$ jiska loss sabse kam hai,
2. `best_d`: tab budget mein aane wale tokens $D$,
3. `loss`: us jagah par loss $L$,
4. `grow`: budget 10 guna ho jaaye to best size kitne guna badhta hai,
5. `extra`: ek array. `sizes` ke har size $M$ ke liye, agar size $M$ train karein aur uske tokens **usi budget** se aayein, to loss sabse kam loss se kitna upar hai.

$N$ aur $D$ ko real numbers maano; round mat karo. Pehle formula haath se nikaalo: kisi search ki zaroorat nahi hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
