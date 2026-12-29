Quadratic form ka aakaar chhe words me se ek me batao.

Push `x` me `n` numbers $x_i$ hain, jo negative bhi ho sakte hain. Usme lagne wala work hai

$$\text{work}(x) = \sum_{i=0}^{n-1} \sum_{j=0}^{n-1} x_i \cdot M_{ij} \cdot x_j$$

`M` `n × n` table hai jisme $M_{ij}$ aur $M_{ji}$ **hamesha barabar nahi** hote.

Lambai 1 wale saare pushes me sabse bada work `high` aur sabse chhota `low` hai:

- `bowl`: `low` positive hai;
- `valley`: `low` 0 aur `high` positive;
- `flat`: dono 0;
- `ridge`: `high` 0 aur `low` negative;
- `peak`: `high` negative;
- `saddle`: `low` negative aur `high` positive.

**`shape_of(M)` likho.** `M` `n × n` float array hai.

**Chhe words me se ek return karo.**

`low` ya `high` ka size `0.000001` tak ho to use 0 maano. Har test me dono ya to theek 0 hain ya size me kam se kam `0.001`.

Aas paas ka program cases padhta hai aur words print karta hai.
