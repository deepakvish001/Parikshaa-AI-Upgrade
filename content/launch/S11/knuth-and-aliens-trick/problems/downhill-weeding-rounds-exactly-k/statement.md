A dam feeds a canal that keeps splitting. There are `n` fields. Field `1` is at the dam, and every other field `i` gets its water from field `p[i]`, which is one step **uphill** of it.

A tractor weeds in **rounds**. A round starts at any field and only moves **downhill**: from a field to one of the fields that gets water directly from it. It may stop at any field, also at the one where it started. Every field on the way is weeded. No field may be in two rounds.

Weeding field `i` changes the season's profit by `a[i]` (it can be negative). The tractor owner insists on **exactly `k` rounds**. **Find the largest total profit.**

Write the function `bestRounds(n, k, p, a)` (in Python and C: `best_rounds`) that returns it.
