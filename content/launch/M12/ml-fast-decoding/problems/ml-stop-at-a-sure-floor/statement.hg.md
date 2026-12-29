**Early exit** simulate karo: har layer ke baad output matrix se jawab poochho, aur jo token kaafi pakka ho use wahin nikalne do.

`H` ki shape `(L, n, d)` hai: `H[l, i]` layer `l + 1` ke baad token `i` ka hidden state. `W` ki shape `(d, V)` hai. Layer ke baad token $i$ ke scores $z = H_{l,i} \cdot W$ hain, aur word $j$ ki chance

$$p_j = \frac{\exp(z_j)}{\sum_{m} \exp(z_m)}$$

- Token us pehli layer ke baad **nikalta** hai jiski sabse badi chance `line` se **kam nahi**.
- Jo kabhi itna pakka na ho wo aakhri layer ke baad nikalta hai.
- Uska **jawab** nikalne wali layer par sabse bade score wala word hai; tie par sabse chhota word number.

**`leave_early(H, W, line)` likho.** Do floats return karo: `n` tokens ne average kitni layers use ki (pehli layer ke baad nikalna 1 ginta hai), aur un tokens ka hissa (0 se 1) jinka jawab wahi word hai jo aakhri layer deti. Scores hazaaron me ho sakte hain, to raw score ka `exp` overflow ho sakta hai. Inputs ko mat badalna.

Saare hidden states diye hain, isliye asal me kuch nahi bachta: hum sirf naapte hain ki early exit kya karta.
