Exact nikaalo ki jab sampler sahi chances $p$ wale token ke liye $q$ se `m` tak draft guesses try karta hai to kya hota hai. Guesses independent hain.

**Imaandaar tareeka.** Target $T = p$ se shuru karo. Har guess $x$ ke liye:

- use $\min(1, T_x / q_x)$ chance se rakho; rakha to wahi jawab aur ruk jao;
- refuse hua to target wo banta hai jo abhi baaki hai: har token $y$ ke liye $r_y = \max(0, T_y - q_y)$ ho, to

$$T_y = \frac{r_y}{\sum_z r_z}$$

Saare `m` refuse hon to jawab aakhri target se draw hota hai. Tab jawab ki chances theek $p$ hoti hain, $q$ kuch bhi ho.

**Jaldbaazi wala tareeka.** Target kabhi nahi badalta: har guess $p$ se hi test hota hai, chance $\min(1, p_x / q_x)$, aur sab refuse hon to jawab $p$ se draw hota hai. Uske jawab ki chances doosri hain, $b$.

**`many_tries(p_count, q_count, m)` likho.** Dono arrays me 0 se `V` whole numbers hain; har ek ko apne sum se bhaag dekar $p$ aur $q$ banao. Simulation se nahi, exact chances me return karo:

1. chance ki imaandaar tareeka `m` me se koi guess rakhe;
2. `V` length ka array: har token ke liye chance ki imaandaar tareeka use **guess ke roop me rakhe** (ant wala draw nahi ginta);
3. jaldbaazi wala kitna galat hai: $\frac{1}{2} \sum_y |b_y - p_y|$.

Guess ke baad kuch baaki na ho (saare $r_y = 0$), to wo guess pakka rakha gaya, aur aage koi nahi chahiye. `V` aur `m` dono bade ho sakte hain: har guess ke liye saare tokens dobara dekhna bahut slow hai. Inputs ko mat badalna.
