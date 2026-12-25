Ek railway station apne ticket counters ka cash ek grid `cash` mein rakhta hai: har shift ki ek row aur har counter ka ek column, dono `0` se numbered. Cashier rows ki list `shifts` aur columns ki list `counters` deta hai, dono bina repeats ke, kisi bhi order mein.

Wo **har chune hue shift ka, har chune hue counter par** paisa le leta hai, aur wo cells `0` ho jaate hain.

**`collect_cash(cash, shifts, counters)` likho** jo `len(shifts)` rows aur `len(counters)` columns wala two-dimensional array `taken` return kare, aur `cash` ke chune cells ko `0` kare. `taken[i][j]` wo paisa hai jo row `shifts[i]`, column `counters[j]` par tha.

Teeno `int64` arrays hain. `taken` mein purane amounts rahne chahiye, isliye wo `cash` ki memory share na kare. Function ke aas paas ka program `taken` ko ek line mein, row ke baad row, print karta hai aur phir aapka badla hua `cash`.
