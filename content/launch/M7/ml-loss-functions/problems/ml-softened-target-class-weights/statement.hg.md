Ek model batata hai ki pot par kaunsa glaze hai. Labels jaldi mein likhe gaye the, isliye hum nahi chahte ki model kisi bhi label par 100 percent sure ho. Hum har label ko **soften** karte hain: $k$ glazes ho, to target ka `soft` hissa **saare** $k$ glazes mein barabar bantta hai, sahi wale mein bhi, aur baaki hissa label $y$ par rehta hai:

$$q_c = (1 - \text{soft}) \cdot [c = y] + \frac{\text{soft}}{k}$$

Yahan $[c = y]$ label wale glaze ke liye 1 hai aur baaki ke liye 0. Kam milne wale glaze zyada maayne rakhte hain, isliye glaze $c$ ka weight $w_c$ hai. $p$ agar pot ke logits ka softmax ho, to pot ki cost hai

$$\ell = -\sum_c w_c \cdot q_c \cdot \log p_c$$

Batch ka loss saare pots ke $\ell$ ka sum hai, **unke labels ke weights ke sum se divide kiya hua** (har pot ka $w_y$).

`soft` 0 se upar ho to ye loss kabhi 0 tak nahi pahunchta. Iska **floor** wo sabse chhoti value hai jo in labels ke liye batch loss ki ho sakti hai agar logits kuch bhi ho sakte hon (ya wo value jiske jitna chaaho utna paas ja sako). Iska formula haath se nikaalo.

**`softened_loss(logits, labels, weight, soft)` likho.** `logits` ka shape `(n, k)` hai, `labels` mein 0 se shuru hone wale `n` whole numbers hain, aur `weight` ka shape `(k,)` hai. Loss aur floor return karo. Logits size mein 1000 tak ho sakte hain. `log` natural logarithm hai. Inputs ko mat badalna.
