Ek quiz app ke paas ek lamba passage hai aur kai possible endings. Ek chhote language model ko batana hai ki passage ke baad har ending kitni likely hai. Passage sab endings ke liye wahi hai, isliye use har baar dobara padhna bekaar hai.

Model mein ek attention head hai. Position $t$ par number $w$ wala word (passage ke pehle word ka $t = 0$ hai) ye row ban jaata hai:

$$x_t = E_w + t \cdot u$$

Uske query, key aur value hain $q_t = x_t W_q$, $k_t = x_t W_k$ aur $v_t = x_t W_v$, har ek mein `h` numbers. Ek position khud ko aur apne se pehle ki har cheez ko dekhti hai:

$$o_t = \sum_{j \le t} a_{t,j} \, v_j$$

Yahan $a_{t,j}$, saare $j \le t$ par, $q_t \cdot k_j / \sqrt{h}$ ka softmax hai. **Agle** word ke scores hain `V` numbers $o_t U$. Unka softmax agle word ke chances deta hai. Model mein aur kuch nahi hai: na koi extra layer, na residual path.

Ending $e_1, \dots, e_m$ passage ke theek baad aati hai, isliye uska pehla word position `n` par hai. Uska score natural logarithms ka jod hai:

$$\sum_{i=1}^{m} \log P(e_i \mid \text{passage}, e_1, \dots, e_{i-1})$$

**`score_endings(prompt, endings, E, u, Wq, Wk, Wv, U)` likho.** `prompt` `n` length ka integer array hai, aur `endings` integer arrays ki list hai, jinki length alag ho sakti hai. Float array return karo jisme har ending ka ek score ho, usi order mein. Har ending akeli parkhi jaati hai: wo doosri ending ko kabhi nahi dekhti. Raw scores saikdon mein ya zyada ho sakte hain, isliye `exp` aur `log` mein dhyaan rakho. Inputs ko mat badalna.
