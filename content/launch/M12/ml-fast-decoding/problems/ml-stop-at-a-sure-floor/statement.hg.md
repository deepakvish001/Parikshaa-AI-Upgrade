Deep network ek building jaisa hai: har token $L$ layers chadhta hai, aur har layer ke baad uski nayi **hidden state** hoti hai. Aasaan tokens top se bahut pehle hi saaf ho jaate hain. Isliye har layer ke baad hum usi output matrix se jawab poochhte hain, aur jis token ko kaafi yakeen ho wo wahin se nikal jaata hai.

`H` ki shape `(L, n, d)` hai: `H[l, i]` layer `l + 1` ke baad token `i` ki hidden state hai. `W` ki shape `(d, V)` hai. Ek layer ke baad token $i$ ke scores $z = H_{l,i} \cdot W$ hain, aur word $j$ ka chance hai

$$p_j = \frac{\exp(z_j)}{\sum_{m} \exp(z_m)}$$

- Token us pehli layer ke baad **nikalta** hai jiska sabse bada chance **kam se kam** `line` ho.
- Jis token ko kabhi itna yakeen na ho, wo aakhri layer ke baad nikalta hai.
- Uska **answer** us layer par sabse bade score wala word hai jahan se wo nikla; tie ho to sabse chhota word number.

**`leave_early(H, W, line)` likho.** Do floats return karo: `n` tokens ne average kitni layers use ki (pehli layer ke baad nikalna 1 gina jaata hai), aur 0 se 1 tak un tokens ka hissa jinka answer wahi word hai jo aakhri layer deti hai. Scores hazaaron mein ho sakte hain, isliye seedhe score ka `exp` overflow kar sakta hai. Inputs ko mat badalna.

Saari hidden states di hui hain, isliye yahan sach mein kuch bachta nahi: hum bas naapte hain ki early exit kya karta.
