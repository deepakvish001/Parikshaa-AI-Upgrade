A cricket camp has `n` players, and `bowlers` of them can bowl. Rain has stopped the trials, so the coach puts all the names in a bag and draws a squad of `k` names in one go. Every group of `k` players is equally likely.

The coach wants the chance that the squad has **at least** `least` bowlers.

The starter already holds a program for this, but **it is broken**. This is what people saw:

- for a squad of one player it is always right;
- when the squad is the whole camp (`k` = `n`), the answer has to be exactly 0 or 1, but it often prints something in between;
- for a big camp it can stop with an error.

**Repair `enough_bowlers(n, bowlers, k, least)`.** All four are whole numbers. Return the chance as one float. If the squad can never have `least` bowlers, the chance is `0.0`; if `least` is 0, it is `1.0`. You may rewrite the whole function.

The program around your function reads the cases and prints the results.
