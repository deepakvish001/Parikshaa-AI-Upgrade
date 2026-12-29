Har layer ke gradient norms ki table se batao ki har run mein kya gadbad hai.

`norms` ki har row ek run hai; uske `L` columns layers 1 se `L` hain, **layer 1 input ke paas**. Gradient layer `L` se peeche layer 1 tak jaata hai. 0 se upar norm wali layer zinda hai.

**Growth.** Zinda layers par, $x$ layer number aur $y = \log_{10}(\text{norm})$ lekar, least squares line ka slope hai

$$b = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$$

jahan $\bar{x}$, $\bar{y}$ zinda layers par mean hain. Growth $g = -b$ hai: **peeche** jaate hue har layer par log norm kitna badhta hai. 2 se kam zinda layers hon to 0.

**Faisla.** Pehla fit hone wala rule lo:

1. `silent`: 2 se kam layers zinda hain.
2. `dead`: kisi layer ka norm 0 hai jabki usse **chhote** number wali layer zinda hai. Sabse chhoti aisi dead layer batao.
3. `vanishing`: layer 1 ka norm 0 hai, ya $g \cdot (L - 1) \le -3$.
4. `exploding`: $g \cdot (L - 1) \ge 3$.
5. `healthy`: baaki sab.

**`read_run(norms)` likho.** `norms` `(runs, L)` shape ka 2-D float array hai. Har run ki ek entry wali teen lists ya arrays return karo: growth, faisle ka word, aur dead layer number (faisla `dead` na ho to 0).
