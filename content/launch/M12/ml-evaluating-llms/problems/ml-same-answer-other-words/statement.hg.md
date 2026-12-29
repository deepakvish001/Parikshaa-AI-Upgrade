Text **saaf** karke chat reply ko sahi answers se grade karo: ek sakht mark aur ek naram (F1) mark. `The cab is at Gate-4!` aur `gate 4` ek hi baat kehte hain.

Text saaf karne se words ki list milti hai:

- har letter chhota karo;
- jo character `a` se `z` ya `0` se `9` me nahi use **space** banao;
- spaces par todo;
- `fillers` wale words hata do.

Ek sawaal ke kai sahi answers ho sakte hain. Saaf karne ke baad,

- **strict mark** 1 hai jab reply me wahi words **usi order me** hon jaise kam se kam ek sahi answer me, warna 0;
- **kind mark** sirf dekhta hai kaunse words common hain, order nahi. Ek sahi answer ke liye $c$ common words ki ginti ho. Ek text me 2 baar aur doosre me 3 baar aaya word 2 baar share hota hai. Reply me $a$ words aur sahi answer me $b$ hon to

$$P = \frac{c}{a} \qquad R = \frac{c}{b} \qquad F = \frac{2 \cdot P \cdot R}{P + R}$$

Dono texts me koi word na bache to $F = 1$. Kisi aur case me koi word common na ho to $F = 0$. Kind mark saare sahi answers par **sabse bada** $F$ hai.

**`grade(reply, rights, fillers)` likho.** `reply` string hai, `rights` strings ki list aur `fillers` chhote letters wale words ka set. Strict mark aur kind mark return karo.

Function ke aas paas ka program sawaal padhta hai, har ek ke dono marks aur phir dono averages print karta hai.
