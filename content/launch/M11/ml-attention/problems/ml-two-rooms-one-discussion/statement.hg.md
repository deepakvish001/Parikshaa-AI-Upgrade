Cross-attention nikaalo: ek kamre ka har **listener** doosre kamre ke saare **speakers** ko dekhta hai aur unki baat mix karta hai. Doosra kamra na ho, to ye self-attention hai.

Batch me `b` calls hain. `listeners` ki shape `(b, n, d)` hai: har call ke `n` rows, `d` numbers wali. `speakers` ki shape `(b, m, e)` hai, ya wo `None` hai: tab listeners hi speakers hain, to `m = n` aur `e = d`. Teen matrices rows ko queries, keys aur values banati hain:

$$Q = L \cdot W_Q \qquad K = S \cdot W_K \qquad V = S \cdot W_V$$

Yahan $L$ ek call ke listeners aur $S$ uske speakers hain. `WQ` ki shape `(d, k)`, `WK` ki `(e, k)` aur `WV` ki `(e, v)` hai. Listener $i$ ka speaker $j$ ke liye score, aur listener $i$ ka output, ye hain

$$s_{ij} = \frac{Q_i \cdot K_j}{\sqrt{k}} \qquad O_i = \sum_{j} \frac{\exp(s_{ij})}{\sum_{r} \exp(s_{ir})} V_j$$

Dono sums sirf us call ke **asli** speakers par chalte hain. `lengths` `(b,)` shape ka integer array hai: call `c` me sirf pehli `lengths[c]` speaker rows asli hain, baaki khaali bharti hain aur unhe weight 0 milna chahiye.

**`listen(listeners, speakers, WQ, WK, WV, lengths)` likho.** **Outputs return karo**, `(b, n, v)` shape ka float array. `n` listener rows me se har ek ko output milta hai, wo row bhi jo self-attention me speaker ke roop me khaali hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
