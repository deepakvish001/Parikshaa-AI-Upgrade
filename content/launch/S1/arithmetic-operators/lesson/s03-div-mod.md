**Integer division cuts, it does not round.** `9 / 4` is `2`, not `2.25` and not `3`. `199 / 100` is `1`. The part after the point is thrown away.

Four uses of `%` you will meet again and again:

| Question | Code | For 4729 |
|---|---|---|
| last digit | `n % 10` | 9 |
| everything but the last digit | `n / 10` | 472 |
| is it even? | `n % 2` is 0 | 4729 % 2 = 1, so odd |
| is `n` a multiple of `k`? | `n % k` is 0 | 4729 % 7 = 4, so no |

**Negative numbers.** In both C++ and Java, `/` cuts toward zero and `%` keeps the sign of the left number: `-7 / 2` is `-3` and `-7 % 3` is `-1`. (Java also has `Math.floorMod(-7, 3)`, which gives `2`.) In S1 most values are positive, but remember this when a problem allows negatives.

**Never divide or take `%` by zero**: it is the runtime error from S0.
