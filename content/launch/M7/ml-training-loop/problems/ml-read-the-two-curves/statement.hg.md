Ek training run do rows of numbers chhod jaati hai: training rows ka loss aur validation rows ka loss, har epoch ka ek ek. Coach inhe do stopwatch ki tarah padhta hai aur fault ka naam batata hai, aur wo epoch jahan se fault shuru hua.

Epochs 1 se $E$ tak gine jaate hain. $T_e$ epoch $e$ ka training loss hai aur $V_e$ uska validation loss. `wait` batata hai ki kitne epochs se aadat banti hai, `good` batata hai ki kaunsa training loss kaafi kam hai. Rules ko isi kram mein dekho; **jo pehla rule fit ho, wahi jawab hai**.

1. `blown`: kisi epoch mein $T_e$ ya $V_e$ `nan` ya `inf` hai, ya $T_e > 2 \cdot m$ hai, jahan $m$ saare **pehle ke** epochs ka sabse kam training loss hai. Jawab aisa pehla epoch hai.
2. `leak`: wo sabse lambi bina tooti stretch lo jo **epoch $E$ par khatam** hoti hai aur jiske har epoch mein $V_e < 0.8 \cdot T_e$ hai. Rule fit hai agar stretch mein kam se kam `wait` epochs hain. Jawab stretch ka pehla epoch hai.
3. `overfit`: $b$ wo epoch hai jiska $V$ sabse kam hai (tie par pehla). Rule fit hai agar $E - b \ge$ `wait`, $V_E > 1.1 \cdot V_b$ aur $T_E \lt T_b$. Jawab $b + 1$ hai.
4. Agar sabse kam $T$ bhi `good` se **zyada** hai, to model ne bahut kam seekha. $s$ wo pehla epoch hai jiske baad kisi epoch mein $T < 0.99 \cdot T_s$ nahi hai (aakhri epoch hamesha aisa hota hai). Agar $E - s \ge$ `wait` hai to jawab `stuck` aur $s$ hai, warna `short` aur $E$.
5. `fine`: upar ka kuch bhi nahi. Jawab rule 3 wala $b$ hai.

**`read_run(train, valid, good, wait)` likho.** `train` aur `valid` $E$ lambai ke 1-D float arrays hain. Word aur epoch return karo. Multiplication ke saath waise hi compare karo jaise yahan likha hai. Arrays par ek ya kuch hi passes kaafi hone chahiye.
