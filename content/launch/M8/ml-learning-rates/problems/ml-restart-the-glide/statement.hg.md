Training ka rate aadhi cosine wave par neeche aata hai, phir wapas upar uchhalta hai aur dobara neeche aata hai. Aise har glide ko **round** kehte hain. Rounds ke number 0 se shuru hote hain.

- Round 0 mein `first` steps hain. Baad ke har round mein pichhle se `mult` guna steps hain. `mult` poora number hai aur 1 bhi ho sakta hai.
- Poore run ke steps ke number 0 se shuru hote hain. Round 0 mein steps $0$ se `first` $- 1$ tak hain, aur round 1 step `first` par shuru hota hai.
- Round $c$ rate $\text{top}_c$ se shuru hota hai. Har round `low` se pichhle ke mukable kam upar shuru hota hai:

$$\text{top}_c = \text{low} + (\text{high} - \text{low}) \cdot \text{fade}^{\,c}$$

- $L$ steps wale round ki jagah $p$ par ($p = 0, 1, \ldots, L - 1$) rate ye hai

$$\text{low} + (\text{top}_c - \text{low}) \cdot \frac{1 + \cos(\pi p / L)}{2}$$

Isliye koi round `low` tak poora nahi pahunchta: usse pehle agla shuru ho jaata hai.

**`glide_again(high, low, first, mult, fade, asked)` likho.** `asked` step numbers ka 1-D `int64` array hai, kisi bhi kram mein. Utni hi lambai ke do arrays return karo: har pooche gaye step ka round (integers) aur uska rate (floats).

Step number $10^{15}$ tak bada ho sakta hai, aur ek step pehle ya baad ka matlab galat round hai.
