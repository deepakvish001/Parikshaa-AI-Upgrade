Kharaab run ka har ghanta budget khaata hai, isliye ek chhota program log padhkar gadbad ka naam bataye. Step `i` (1 se `n` tak) ka ek training loss aur ek validation loss hai. Dono hazaarve hisse mein whole numbers hain, yaani `2350` ka matlab 2.350. Jo loss number hi nahi tha, wo `-1` likha hai.

Ek akela step shor wala hota hai, isliye hum pichhle `w` steps ki window ke sums dekhte hain. $i \ge w$ ke liye:

$$T_i = \sum_{j=i-w+1}^{i} \text{train}_j \qquad V_i = \sum_{j=i-w+1}^{i} \text{val}_j$$

Ye niyam **isi order mein** dekho. Jo pehla sahi nikle, wahi jawab hai.

1. **`diverged`**: koi step `i` hai jahan ek loss `-1` hai, ya jahan $i \ge w$ hai aur $T_i$, $T_w, \ldots, T_i$ mein sabse chhote ke `blow` guna se **zyada** hai. Aisa pehla step batao.
2. **`overfits`**: `m` wo step hai, `w` se `n` tak, jiska $V_m$ sabse chhota hai; barabar ho to sabse pehla. Niyam tab sahi hai jab $100 \cdot V_n \ge (100 + \text{gap}) \cdot V_m$ ho aur saath mein $T_n < T_m$ bhi. `m` batao.
3. **`flat`**: step $i \ge w + p$ atka hua hai jab $100 \cdot (T_{i-p} - T_i) < \text{gain} \cdot T_{i-p}$ ho, yaani pichhle `p` steps mein `gain` percent se kam fayda hua. Niyam tab sahi hai jab step `n` atka ho. Atke hue steps ki jo bina tooti kataar `n` par khatam hoti hai, uska pehla step batao.
4. **`learning`**: upar ka kuch nahi. `n` batao.

**`name_the_fault(train, val, w, blow, gap, p, gain)` likho.** `train` aur `val` length `n` ke 1-D integer arrays hain. Shabd aur step return karo. Inputs ko mat badalna.
