Do classrooms video call par baat kar rahe hain. Ek kamre ka har **listener** doosre kamre ke saare **speakers** ko dekhta hai aur unki baaton ko mila kar sunta hai. Doosra kamra na ho, to class khud ko hi sunti hai.

Ek batch mein aisi `b` calls hain. `listeners` ka shape `(b, n, d)` hai: har call ke liye `d` numbers wali `n` rows. `speakers` ka shape `(b, m, e)` hai, ya wo `None` hai: tab listeners hi speakers bhi hain, yaani `m = n` aur `e = d`. Rows words hain, aur teen matrices unse queries, keys aur values banati hain:

$$Q = L \cdot W_Q \qquad K = S \cdot W_K \qquad V = S \cdot W_V$$

Yahan $L$ ek call ke listeners hain aur $S$ uske speakers. `WQ` ka shape `(d, k)` hai, `WK` ka `(e, k)` aur `WV` ka `(e, v)`. Listener $i$ ka speaker $j$ ke liye score, aur listener $i$ ka output:

$$s_{ij} = \frac{Q_i \cdot K_j}{\sqrt{k}} \qquad O_i = \sum_{j} \frac{\exp(s_{ij})}{\sum_{r} \exp(s_{ir})} V_j$$

Dono sums sirf us call ke **asli** speakers par chalte hain. `lengths` shape `(b,)` ka integer array hai: call `c` mein speakers ki sirf pehli `lengths[c]` rows asli hain, baaki khaali bharaav hain aur unka weight 0 hona chahiye.

**`listen(listeners, speakers, WQ, WK, WV, lengths)` likho.** Outputs return karo, shape `(b, n, v)` ka float array. Saari `n` listener rows ko output milta hai, us row ko bhi jo class ke khud ko sunne par speaker ke roop mein khaali hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
