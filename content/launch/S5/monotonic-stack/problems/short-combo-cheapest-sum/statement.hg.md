Tumhe counter order me dishes ke daam `a[1], ..., a[n]` diye hain. **Combo** lagaatar dishes `l..r` (`l ≤ r`) ka block hai jisme **zyada se zyada `W` dishes** hon, yaani `r − l + 1 ≤ W`. Uska **deal price** uski sabse sasti dish ka daam hai. Akeli dish bhi combo hai.

**Saare combos ke deal prices ka sum print karo.** Combo ki kai dishes ka daam sabse sasta ho to bhi wo us combo ke liye ek hi baar judta hai.

`shortComboTotal(a, W)` function likho (Python aur C me: `short_combo_total`). Har combo par chalne me lagbhag `n · W` steps lagte hain, jo `W`, `n = 10^5` ke paas ho to bahut slow hai: stack use karo. Sum lagbhag `5 · 10^15` tak ja sakta hai, isliye 64-bit integers use karo.
