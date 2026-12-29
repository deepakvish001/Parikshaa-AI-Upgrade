Training run ka loss log padho aur uski gadbad ka naam do: diverged, overfits, flat ya learning. Step `i` (1 se `n`) ka training loss aur validation loss hai, dono hazaarve hisse me whole numbers, to `2350` matlab 2.350. Jo loss number nahi tha wo `-1` likha hai.

Ek step shor wala hota hai, isliye aakhri `w` steps ki window ke sums dekhte hain. $i \ge w$ ke liye:

$$T_i = \sum_{j=i-w+1}^{i} \text{train}_j \qquad V_i = \sum_{j=i-w+1}^{i} \text{val}_j$$

Ye rules **isi order me** check karo. Pehla jo sahi ho wahi jawab hai.

1. **`diverged`**: koi step `i` jahan loss `-1` ho, ya $i \ge w$ aur $T_i$, $T_w, \ldots, T_i$ ke sabse chhote ke `blow` guna se **zyada** ho. Pehla aisa step batao.
2. **`overfits`**: `w` se `n` me sabse chhote $V_m$ wala step `m` ho, tie par sabse pehla. Rule tab sahi jab $100 \cdot V_n \ge (100 + \text{gap}) \cdot V_m$ aur $T_n < T_m$ bhi. `m` batao.
3. **`flat`**: step $i \ge w + p$ stuck hai jab $100 \cdot (T_{i-p} - T_i) < \text{gain} \cdot T_{i-p}$, yaani aakhri `p` steps me `gain` percent se kam jeet. Rule tab sahi jab step `n` stuck ho. `n` par khatam hone wali stuck steps ki lagaataar row ka pehla step batao.
4. **`learning`**: upar me se kuch nahi. `n` batao.

**`name_the_fault(train, val, w, blow, gap, p, gain)` likho.** `train` aur `val` `n` length ke 1-D integer arrays hain. Word aur step return karo. Inputs ko mat badalna.
