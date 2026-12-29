Har epoch ke training aur validation loss se batao ki kya bigda aur kis epoch se.

Epochs 1 se $E$ tak numbered hain. $T_e$ epoch $e$ ka training loss hai, $V_e$ validation loss. `wait` batata hai kitne epochs se aadat banti hai, `good` kaunsa training loss kaafi kam hai. Rules order mein dekho; **jo pehle fit ho wahi jawab**.

1. `blown`: kisi epoch mein $T_e$ ya $V_e$ `nan` ya `inf` ho, ya $T_e > 2 \cdot m$, jahan $m$ saare **pehle wale** epochs ka sabse kam training loss hai. Aisa pehla epoch do.
2. `leak`: **epoch $E$ par khatam** hone wala sabse lamba lagaatar stretch lo jisme har epoch mein $V_e < 0.8 \cdot T_e$ ho. Wo fit hai agar kam se kam `wait` epochs ka ho. Stretch ka pehla epoch do.
3. `overfit`: $b$ sabse kam $V$ wala epoch hai (tie mein pehla). Fit hai agar $E - b \ge$ `wait`, $V_E > 1.1 \cdot V_b$ aur $T_E \lt T_b$. $b + 1$ do.
4. Sabse kam $T$ `good` se **bada** ho to model ne kam seekha. $s$ wo pehla epoch hai jiske baad kisi epoch mein $T < 0.99 \cdot T_s$ nahi (aakhri epoch hamesha aisa hai). $E - s \ge$ `wait` ho to `stuck` aur $s$, warna `short` aur $E$.
5. `fine`: upar mein se kuch nahi. Rule 3 wala $b$ do.

**`read_run(train, valid, good, wait)` likho.** `train` aur `valid` $E$ lambai ke 1-D float arrays hain. Word aur epoch **return karo**. Multiplications ke saath comparison bilkul waise hi karo jaisa likha hai. Arrays par ek ya kuch passes kaafi hone chahiye.
