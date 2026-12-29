Har class size ke liye, jab din barabar likely na hon, kam se kam do bachchon ke same birth day ka chance nikaalo.

Bachcha `d` me se din $j$ par is chance se paida hota hai:

$$p_j = \frac{\text{births}_j}{\text{births}_1 + \dots + \text{births}_d}$$

`s` bachchon ke din in chances ke saath independent hain.

**`shared_day(births, sizes)` likho.** `births` lambai `d` ka 1-D poore numbers ka array (kuch 0 ho sakte hain, sab nahi). `sizes` class sizes ka 1-D poore numbers ka array, kisi order me, repeats bhi.

**`sizes` jitna lamba float array return karo:** har `s` ke liye same din ka chance.

- Ek bachcha: chance 0.
- `s` births wale dino se zyada ho: chance 1.

Ye chhote slots aur bade groups ke saath bhi use hota hai: 40,000 slots aur 3,000 bachchon par bhi tez hona chahiye. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
