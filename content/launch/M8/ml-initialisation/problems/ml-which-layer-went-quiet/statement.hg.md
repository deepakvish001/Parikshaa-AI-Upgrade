Kai deep networks shuru kiye gaye, har ek sirf ek step ke liye, aur har layer ke weight gradient ki lambai (norm) likh li gayi. In networks mein skip wires hain, isliye ek layer dead ho sakti hai jabki usse pehle wali layers abhi bhi seekh rahi hon. Tumhara kaam hai is table ko padhna aur batana ki har run mein kya kharabi hai.

`norms` ki har row ek run hai. Uske `L` columns layers hain, 1 se `L` tak; **layer 1 input ke paas hai**. Gradient layer `L` se wapas layer 1 tak chalta hai. Jis layer ka norm 0 se upar hai, use alive kehte hain.

**Growth.** Ek run ki sirf alive layers lo. $x$ layer ka number hai aur $y = \log_{10}(\text{norm})$. In points se guzarne wali sabse achhi seedhi line (least squares) ka slope ye hai

$$b = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$$

jahan $\bar{x}$ aur $\bar{y}$ alive layers ke mean hain. Growth hai $g = -b$: **wapas** aate waqt har layer par norm ka logarithm kitna badhta hai. 2 se kam layers alive hon to growth 0 hai.

**Verdict.** Jo rule pehle fit ho, wahi lo:

1. `silent`: 2 se kam layers alive hain.
2. `dead`: kisi layer ka norm 0 hai jabki **chhote** number wali koi layer alive hai. Aisi sabse chhoti dead layer ka number do.
3. `vanishing`: layer 1 ka norm 0 hai, ya $g \cdot (L - 1) \le -3$.
4. `exploding`: $g \cdot (L - 1) \ge 3$.
5. `healthy`: baaki sab.

**`read_run(norms)` likho.** `norms` 2-D float array hai, shape `(runs, L)`. Teen lists ya arrays return karo, har run ke liye ek entry: growth, verdict ka word, aur dead layer ka number (verdict `dead` na ho to 0).

Function ke aas paas ka program cases padhta hai aur result print karta hai.
