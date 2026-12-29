There are `n` kinds of fittings, each with one fixed unknown price from `0` to `10006`. Bills arrive one after another, `m` in all; a bill lists how many pieces of each kind were bought, and the total **modulo 10007**. **After each bill, report how many prices are known. For a rejected bill report `-1` instead.**

- A bill that **contradicts** the bills accepted before it (no prices could satisfy all of them) is rejected and never used. Every other bill is accepted.
- A price is **known** when it has the same value in every price list that satisfies all accepted bills.

Write the function `knownPrices(n, bills)` (in Python and C: `known_prices`). `bills[k]` holds `n` quantities followed by the total.
