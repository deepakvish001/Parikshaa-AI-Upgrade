Ek goods train coach numbers ki list ke roop mein rakhi hai, engine wali side pehle. Yard master ek **block** par commands deta hai: positions `l` se `r` tak ke coaches (ginti 1 se).

- `F l r`: block nikalo aur aage jod do.
- `B l r`: block nikalo aur peeche jod do.
- `D l r`: block alag karo; wo train se chala jaata hai.

Hataye gaye block ke andar coaches ka order wahi rehta hai.

**Method `shunt(train, kind, l, r)` likho.** Use `train` list ko hi badalna hai. Aas paas ka program likha hua hai: har command ke baad wo coaches ki ginti print karta hai, aur train khaali na ho to pehla aur aakhri coach bhi. Ant mein poori train print hoti hai.
