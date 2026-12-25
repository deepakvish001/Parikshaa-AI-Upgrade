A joiner buys `n` kinds of fittings. Each kind has one fixed price, a number from `0` to `10006`, which he does not know. His supplier sends `m` bills one after another. A bill lists how many pieces of each kind were bought, and the total **modulo 10007** (the supplier's old meter shows only that).

A bill that **contradicts** the bills accepted before it (no prices could satisfy all of them) is a mistake: it is rejected and never used. Every other bill is accepted.

A price is **known** when it has the same value in every price list that satisfies all accepted bills.

**After each bill, report how many prices are known. For a rejected bill report `-1` instead.**

Write the function `knownPrices(n, bills)` (in Python and C: `known_prices`). `bills[k]` holds `n` quantities followed by the total.
