$AB$ banaye bina uska trace lautao, aur isse kitne multiplications bachte hain.

`A` me `p` rows (singers) aur `q` columns (songs) hain: $A_{ij}$ singer $i$ ke song $j$ par ghante. `B` me `q` rows aur `p` columns: $B_{ji}$ singer $i$ ka song $j$ ke liye ek ghante ka rate. Negative number correction hai.

$AB$ ki jagah $(i, i)$ singer $i$ ki poori pay hai. Kul pay **trace** hai, yaani beech wali line ka jod:

$$\text{total} = \sum_{i=1}^{p} (AB)_{ii}$$

Multiplications gino:

- poora $AB$ banane me $p \cdot p \cdot q$ lagte hain;
- sirf total ke liye wahi chahiye jo kisi singer ki pay ka hissa dete hain.

**`total_pay(A, B)` likho.** `A` `(p, q)` aur `B` `(q, p)` float array hai.

**Total aur bache hue multiplications (pehli ginti minus doosri) poore number me return karo.**

60000 singers par poora product lagbhag 29 GB leta hai, to use mat banana.
