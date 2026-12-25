## Problem

**Accept or refuse each rule, tell a coin's code when it is forced, and count all valid choices of codes.**

```text
Input       Output
4 7 7       1
1 1 2 2 1   1
1 2 3 3 0   -1
2 3         1
1 1 3 1 0   5
2 3         0
1 3 1 1 1   -1
2 4         7
```

With `x` for coin 1, coin 3 is `3(2x + 1) = 6x + 3`. The rule that coin 3 equals coin 1 gives `5x + 3 = 0` modulo 7, so `x = 5`.

## Understand The Problem

- Every rule can be turned around, because `r` is not zero and `p` is prime.
- A loop does not always mean a clash: it can fix the codes.
- Each group that is not fixed multiplies the count by `p`.

> **Note:** A refused rule changes neither the links nor any fixed value.

## Coming Up With The Solution

### Example 1: one coin and itself

Take `p = 11`. The rule from a coin to itself with `r = 3` and `s = 1` says `x = 3x + 1`, so `2x = 10` and `x = 5`. With `r = 1` and `s = 1` it would say `0 = 1` and be refused.

**Why this example?** A single rule can already fix a value or be impossible.

### Brute force

Try all `p^n` choices of codes. With `p` near a billion even two coins are too many.

### Optimal

For each coin store the map to it from its parent, `x = A · x_parent + B`. Walking up, compose them: the new pair is `(A · mul, A · add + B)`. For a rule, both ends become `A · X + B` of their roots. In one group the rule is `k · X = c`: with `k = 0` it holds only if `c = 0`, else `X = c · k^(-1)`, which must agree with any value fixed before. For two groups, solve the rule for one root as a map of the other, check the two fixed values, hang the smaller tree, inverting the map if needed, and move the fixed value up.

## Writing The Solution

Read the input, call `coinCodes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:secret-codes-under-changer-rul-run]]

The time complexity is O(q (log n + log p)) and the extra space is O(n).

Common mistake: Composing the maps in the wrong order. Unlike sums, `x -> rx + s` maps do not commute.

**With values modulo a prime, a cycle is an equation: solve it instead of only testing it.**
