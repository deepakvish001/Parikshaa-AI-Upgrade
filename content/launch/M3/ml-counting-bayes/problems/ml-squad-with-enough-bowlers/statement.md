Repair `enough_bowlers(n, bowlers, k, least)`, the chance that a random squad has at least `least` bowlers.

A camp has `n` players, `bowlers` of whom can bowl. A squad of `k` names is drawn in one go; every group of `k` is equally likely.

The starter is **broken**:

- for a squad of one player it is always right;
- when the squad is the whole camp (`k` = `n`), the answer must be exactly 0 or 1, but it often prints something in between;
- for a big camp it can stop with an error.

**Repair `enough_bowlers(n, bowlers, k, least)`.** All four are whole numbers.

**Return the chance as one float.** If the squad can never have `least` bowlers, it is `0.0`; if `least` is 0, it is `1.0`. You may rewrite the whole function. The surrounding program reads the cases and prints the results.
