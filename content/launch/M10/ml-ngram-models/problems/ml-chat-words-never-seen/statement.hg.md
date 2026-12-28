Do teams ek hi chat model ko sudhaar rahi hain. Jo shabd purani chats mein `cut` se kam baar aaye, wo shabdon ki list se nikaal diye jaate hain, aur unmein se har ek ko ek hi token `<unk>` padha jaata hai. Team A `cut` badhati hai aur uski perplexity girti hi jaati hai. Kya model sach mein behtar hua, ya usne koshish karna chhod diya? Tum aam number aur ek fair number saath saath nikaalo.

Poori bhasha mein `W` shabd hain, ids `0` se `W - 1`; unmein se kai purani chats mein kabhi nahi aaye. Maan lo $c_w$ batata hai ki shabd $w$ `train` mein kitni baar aaya, jismein $N$ shabd hain. Ek `cut` ke liye:

- shabd **rakha** jaata hai agar $c_w \ge \text{cut}$; $K$ rakhe gaye shabdon ki ginti hai;
- baaki har shabd list ke **bahar** hai: aise $W - K$ shabd hain, $c_w = 0$ wale bhi;
- $c_{unk}$ `train` ke un shabdon ki ginti hai, repeat ke saath, jo bahar hain.

Model ek baar mein ek shabd dekhta hai aur har count mein 1 jodta hai. Wo $K + 1$ tokens jaanta hai:

$$p(w) = \frac{c_w + 1}{N + K + 1} \qquad p(unk) = \frac{c_{unk} + 1}{N + K + 1}$$

Har score `test` ke $M$ shabdon par $\exp\left(-\frac{1}{M} \sum_{i=1}^{M} \ln p_i\right)$ hai:

- **plain:** rakhe gaye shabd ke liye $p_i$ $p(w)$ hai aur bahar wale shabd ke liye $p(unk)$;
- **fair:** model ko shabd ka naam batana hoga. Rakhe gaye shabd ke liye $p_i$ $p(w)$ hai aur bahar wale shabd ke liye $\frac{p(unk)}{W - K}$, kyunki `<unk>` bahar ke saare shabdon mein barabar bantta hai.

**`unknown_scores(train, test, W, cuts)` likho.** `train`, `test` aur `cuts` 1-D int arrays hain. Do 1-D float arrays return karo jinmein `cuts` ki har value ka plain aur fair score diye gaye kram mein ho.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
