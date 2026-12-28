## Problem

**Find every true share that fits the duels, say whether one half is among them, and count the duels still missing for a narrow range.**

```text
Input          Output
1              0.531295 0.888140 1 10
3 1.96 0.300   0.438494 1.000000 0 6
14 3 0         0.000000 1.000000 0 39
2 0 0
4 0 0
```

With 14 wins, 2 ties and 4 losses the share is 0.75, and the smallest share that fits is above 0.5, so it is a real win.

## Understand The Problem

- A tie adds half a win and one full duel.
- `extra` counts more duels, not all duels.
- A range that is narrow enough already needs 0 more.

> **Note:** A tie moves the total less than a win or a loss does, so with many ties the range is a little wider than it must be. It errs on the safe side.

## Coming Up With The Solution

### Example 1: two wins, no loss

Take $p = 1$, $n = 2$ and `z` = 1. The end solves $2(1 - q)^2 = q(1 - q)$, so $2(1 - q) = q$ and $q = 2/3$. The range is 0.667 to 1.

**Why this example?** Here the simple rule with $p$ inside the root would say 1 to 1.

### Brute force

Search each end by halving, then add duels one by one. A width of 0.01 can need 160,000 duels, for each of 40,000 rivals.

### Optimal

Squaring gives $(n + z^2) q^2 - (2np + z^2) q + np^2 = 0$. The centre is $(np + z^2/2)/(n + z^2)$ and the half-length is $z\sqrt{np(1-p) + z^2/4}/(n + z^2)$. Set twice the half-length equal to the width $w$ and square: $w^2 n^2 - 2z^2(2p(1-p) - w^2) n - z^4(1 - w^2) = 0$. The last term is negative, so exactly one root is positive. Round it up and take away the duels already played.

## Writing The Solution

Read the input, call `luck_or_win`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Planning with a share of one half. It is safe but costly: a helper that wins 95 percent needs far fewer duels.

**Ask which truths fit the data, and both answers come from a quadratic.**
