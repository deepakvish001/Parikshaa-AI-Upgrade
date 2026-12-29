**`collect_cash(cash, shifts, counters)` likho** jo `len(shifts)` rows aur `len(counters)` columns wala two-dimensional array `taken` return kare, aur `cash` ke chune cells ko `0` kare.

- `cash` me har shift ki ek row aur har counter ka ek column hai, `0` se numbered.
- `shifts` aur `counters` rows aur columns ki lists hain, bina repeats, kisi bhi order me.
- Har chune shift ka har chune counter par paisa liya jaata hai: `taken[i][j]` wo paisa hai jo row `shifts[i]`, column `counters[j]` par tha.

Teeno `int64` arrays hain. `taken` me purane amounts rahen, isliye wo `cash` ki memory share na kare. Function ke aas paas ka program `taken` ko ek line me, row ke baad row, print karta hai aur phir tumhara badla `cash`.
