Ek choir mein `p` singers aur `q` gaane hain. Table `A` mein `p` rows aur `q` columns hain: $A_{ij}$ wo ghante hain jo singer $i$ ne gaane $j$ par lagaye. Table `B` mein `q` rows aur `p` columns hain: $B_{ji}$ wo rupaye per hour hain jo singer $i$ ko gaane $j$ ke milte hain. Zero se kam number ek correction hai.

Product $AB$ `p` rows aur `p` columns ka table hai, aur usmein jagah $(i, i)$ singer $i$ ki poori pay hai. Baaki jagah ek singer ke ghante doosre singer ke rate se milate hain, aur unki kisi ko zaroorat nahi. Office ko sirf total pay chahiye, yaani middle line ka sum, jise **trace** kehte hain:

$$\text{total} = \sum_{i=1}^{p} (AB)_{ii}$$

Pehle kaagaz par nikaalo ki is sum mein `A` aur `B` ke kaunse numbers milte hain. Phir multiplications gino:

- poora $AB$ banane mein $p \cdot p \cdot q$ lagte hain
- sirf total ke liye bahut kam chahiye: sirf wo jo kisi singer ki pay ka hissa dete hain

**`total_pay(A, B)` likho.** `A` ek `(p, q)` aur `B` ek `(q, p)` float array hai. Total return karo aur ye bhi ki kitne multiplications **bache** (pehli ginti minus doosri), poore number mein. 60000 singers par poora product lagbhag 29 GB lega, isliye use mat banao.
