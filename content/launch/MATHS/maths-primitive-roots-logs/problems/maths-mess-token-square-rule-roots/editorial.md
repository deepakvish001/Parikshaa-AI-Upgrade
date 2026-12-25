## Problem

**Find every `x` below a prime `p` with `a·x² + b·x + c` divisible by `p`.**

```text
Input     Output
5         2 2 5
1 0 3 7   0
1 0 1 7   1 3
1 1 2 7   1 2
0 2 1 5   -1
0 0 0 3
```

In the first case `x² + 3` must be a multiple of 7. Then `x²` leaves 4, so `x` is 2 or 5.

## Understand The Problem

- A number `D` is a quadratic residue modulo `p` when some `y²` leaves remainder `D`.
- A quadratic has at most two roots modulo a prime, unless every coefficient is 0.
- `-1` stands for all tokens.

> **Note:** `p` reaches 10^9 and there are 500 cases, so trying every token is too slow.

## Coming Up With The Solution

### Example 1: completing the square

Take `2x² + 3x + 1` modulo 11. The discriminant is `9 - 8 = 1`, with roots `y = 1` and `y = 10`. Then `4x + 3 = y`. The inverse of 4 modulo 11 is 3, so `x = (1 - 3)·3 = 5` or `x = (10 - 3)·3 = 10`. The answer is `2 5 10`.

**Why this example?** It shows the school formula working with remainders, where dividing means multiplying by an inverse.

### Brute force

Put every `x` from 0 to `p - 1` in the rule. That is up to 5·10^11 tries over all cases.

### Optimal

Treat `p = 2` by trying both tokens, and `a = 0` as a linear rule. Otherwise let `y = 2ax + b`, so that `y² = D = b² - 4ac`. `D = 0` gives one root. Euler's test `D^((p-1)/2) = 1` says `D` is a residue. Its root comes from Tonelli-Shanks: write `p - 1 = q·2^s`, start with `r = D^((q+1)/2)` and `t = D^q`, so `r² = D·t`. While `t` is not 1, multiply by a suitable power of a non-residue, which lowers the order of `t`.

## Writing The Solution

Read the input, call `freeTokens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-token-square-rule-r-run]]

The time complexity is O(t · log^2 p) and the extra space is O(1).

Common mistake: using `D^((p+1)/4)` for every prime. It is a root only when `p` is 3 modulo 4.

**Reduce the quadratic to one square root, then take care of the small cases.**
