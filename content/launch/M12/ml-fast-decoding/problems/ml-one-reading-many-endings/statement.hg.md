Ek chhote single-head language model se ek passage ke kai mumkin endings score karo, har ending ke liye passage dobara padhe bina.

Position $t$ par number $w$ wala word (passage ke pehle word ka $t = 0$) ye row banta hai

$$x_t = E_w + t \cdot u$$

Uski query, key aur value $q_t = x_t W_q$, $k_t = x_t W_k$ aur $v_t = x_t W_v$ hain, har ek me `h` numbers. Position khud ko aur apne se pehle sab ko dekhti hai:

$$o_t = \sum_{j \le t} a_{t,j} \, v_j$$

Yahan $a_{t,j}$ saare $j \le t$ par $q_t \cdot k_j / \sqrt{h}$ ka softmax hai. **Agle** word ke scores `V` numbers $o_t U$ hain; unka softmax uski chances deta hai. Model me aur kuch nahi: na extra layer, na residual path.

Ending $e_1, \dots, e_m$ passage ke theek baad khadi hai, to uska pehla word position `n` par hai. Uska score natural logarithms ka sum hai

$$\sum_{i=1}^{m} \log P(e_i \mid \text{passage}, e_1, \dots, e_{i-1})$$

**`score_endings(prompt, endings, E, u, Wq, Wk, Wv, U)` likho.** `prompt` `n` length ka integer array hai, aur `endings` integer arrays ki list, lengths alag ho sakti hain. Har ending ka ek score wala float array order me return karo. Har ending akele parkhi jaati hai: wo doosri ending nahi dekhti. Raw scores saikdon ya zyada ho sakte hain, isliye `exp` aur `log` ka dhyan rakho. Inputs ko mat badalna.
