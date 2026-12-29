Har vocabulary cutoff ke liye chat model ki plain perplexity aur ek fair perplexity nikaalo. Jo shabd training me `cut` se kam baar aaye, unhe ek hi token `<unk>` padha jaata hai, jisse plain score asli se achha dikhta hai.

Bhasha me `W` shabd hain, ids `0` se `W - 1`; kai `train` me kabhi nahi aate. $c_w$ batata hai ki shabd $w$ `train` me kitni baar aaya, jisme $N$ shabd hain. Ek `cut` ke liye:

- shabd **rakha** jaata hai agar $c_w \ge \text{cut}$; $K$ rakhe gaye shabdon ki ginti hai;
- baaki har shabd list ke **bahar** hai: aise $W - K$ shabd hain, $c_w = 0$ wale bhi;
- $c_{unk}$ `train` ke un shabdon ki ginti hai, repeat ke saath, jo bahar hain.

Model ek baar me ek shabd dekhta hai aur har count me 1 jodta hai. Wo $K + 1$ tokens jaanta hai:

$$p(w) = \frac{c_w + 1}{N + K + 1} \qquad p(unk) = \frac{c_{unk} + 1}{N + K + 1}$$

Har score `test` ke $M$ shabdon par $\exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$ hai:

- **plain:** rakhe gaye shabd ke liye $p_i$ $p(w)$ hai aur bahar wale ke liye $p(unk)$;
- **fair:** model ko shabd ka naam batana hoga. Rakhe gaye shabd ke liye $p_i$ $p(w)$ hai aur bahar wale ke liye $\frac{p(unk)}{W - K}$, kyunki `<unk>` bahar ke saare shabdon me barabar bantta hai.

**`unknown_scores(train, test, W, cuts)` likho.** `train`, `test` aur `cuts` 1-D int arrays hain. Do 1-D float arrays return karo jinme `cuts` ki har value ka plain aur fair score diye gaye order me ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
