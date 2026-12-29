Label smoothing ke saath class-weighted cross-entropy loss nikaalo, aur uski sabse kam mumkin value.

**`softened_loss(logits, labels, weight, soft)` likho.**

- `logits`: shape `(n, k)`, $k$ classes ke scores.
- `labels`: 0 se shuru `n` whole numbers, har row ka label $y$.
- `weight`: shape `(k,)`, har class ka weight $w_c$.
- `soft`: target ka wo hissa jo **saari** $k$ classes mein barabar banta hai, sahi wali mein bhi:

$$q_c = (1 - \text{soft}) \cdot [c = y] + \frac{\text{soft}}{k}$$

Yahan $[c = y]$ label wali class ke liye 1 hai aur baaki ke liye 0. Row ke logits ka softmax $p$ ho, to row ki cost hai

$$\ell = -\sum_c w_c \cdot q_c \cdot \log p_c$$

Batch ka loss saari rows ke $\ell$ ka sum hai, **unke labels ke weights ke sum se divide** kiya hua (har row ka $w_y$).

`soft` 0 se upar ho to ye loss kabhi 0 tak nahi pahunch sakta. Iska **floor** in labels ke liye sabse chhota mumkin batch loss hai, agar logits kuch bhi ho sakte (ya wo value jiske jitna chaaho utna paas ja sako). Uska formula haath se nikaalo.

**Return karo** loss aur floor. Logits size mein 1000 tak bade ho sakte hain. `log` natural logarithm hai. Inputs ko mat badalna.
