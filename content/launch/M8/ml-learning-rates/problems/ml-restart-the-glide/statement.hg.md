Diye step numbers ke liye warm restarts wale cosine schedule ka round aur learning rate nikaalo.

Rate aadhi cosine wave par neeche aata hai, wapas upar uchhalta hai aur phir aata hai. Har glide ek **round** hai, 0 se numbered.

- Round 0 mein `first` steps hain. Har baad wale round mein pichhle se `mult` guna steps. `mult` whole number hai aur 1 bhi ho sakta hai.
- Poore run ke steps 0 se numbered hain. Round 0 mein steps $0$ se `first` $- 1$; round 1 step `first` se shuru.
- Round $c$ is rate se shuru hota hai

$$\text{top}_c = \text{low} + (\text{high} - \text{low}) \cdot \text{fade}^{\,c}$$

- $L$ steps wale round ki jagah $p$ ($p = 0, 1, \ldots, L - 1$) par rate hai

$$\text{low} + (\text{top}_c - \text{low}) \cdot \frac{1 + \cos(\pi p / L)}{2}$$

To round kabhi poora `low` tak nahi pahunchta.

**`glide_again(high, low, first, mult, fade, asked)` likho.** `asked` step numbers ka 1-D `int64` array hai, kisi bhi order mein. Same length ke do arrays return karo: har step ka round (integers) aur uska rate (floats).

Step number $10^{15}$ tak bada ho sakta hai, aur ek step pehle ya baad galat round mein daal deta hai.
