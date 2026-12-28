Indore ke ek bank ke sliding darwaze mein `d` sensors hain. Har pal har sensor ek whole number deta hai, uski **reading**. Ek neuron ko in readings se seedha haan ya na banana hai.

Pehle neuron apna score $z$ banata hai. Wo har reading $x_j$ ko weight $w_j$ se multiply karta hai, products jodta hai aur ek tay number $b$, yaani bias, jodta hai:

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

Phir ek nayi cheez aati hai, **step**. Wo sirf ye dekhta hai ki score zero ke kis taraf hai: $z \ge 0$ ho to `1` (khulo) aur $z < 0$ ho to `0` (band raho). Score par lagne wale aise niyam ko neuron ka **activation** kehte hain.

**`door_opens(X, w, b)` likho.** `X` ki shape `(n, d)` hai, har pal ke liye ek row. `w` ki shape `(d,)` hai aur `b` ek number hai. Ye sab whole numbers hain. Do cheezein return karo: shape `(n,)` ka array jisme har pal ke liye `1` ya `0` ho, aur darwaza kitni baar khula.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
