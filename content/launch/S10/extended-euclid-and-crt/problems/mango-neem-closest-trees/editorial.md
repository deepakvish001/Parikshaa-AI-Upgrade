## Problem

**Find the smallest mango-to-neem distance and the first mango that achieves it.**

```text
Input       Output
1           2 22
10 2 15 9
```

The gcd of 10 and 15 is 5, and `9 - 2 = 7` leaves 2, so differences are 2, 7, -3 and so on. The closest is 2, first at mango 22.

## Understand The Problem

- `p`, `q` are the gaps between trees of one kind.
- `r1`, `r2` are the first trees.
- The neem may be ahead of or behind the mango.

> **Note:** Positions can be near 10^18.

## Coming Up With The Solution

### Example 1: a tie on both sides

Take mangoes at 5, 13, 21 and neems at 1, 9, 17. Both gaps are 8, and the difference leaves 4 by 8. So `d = 4`, with a neem 4 behind or 4 ahead. The mango at 5 has neems at 1 and 9, so `x = 5`.

**Why this example?** When the remainder is exactly half the gcd, both signs work and both must be tried.

### Brute force

Walk the mango row and measure the nearest neem, up to about 10^9 trees per case.

### Optimal

Any difference `neem - mango` is `r2 - r1 + j·q - k·p`, so it is `r2 - r1` modulo `g = gcd(p, q)`, and every such number appears. With `e = (r2 - r1) mod g`, the smallest distance is `d = min(e, g - e)`. For each `δ` among `d` and `-d` with `δ ≡ e (mod g)`, solve `x ≡ r1 (mod p)` and `x ≡ r2 - δ (mod q)`. Take the smallest such `x`; if `x + δ` is negative, add `lcm(p, q)`. The answer is the smaller of the candidates.

## Writing The Solution

Read the input, call `closestTrees`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mango-neem-closest-trees-run]]

The time complexity is O(log) per case and the extra space is O(1).

Common mistake: allowing a neem at a negative position.

**The gcd tells which differences exist; the joined congruence tells where.**
