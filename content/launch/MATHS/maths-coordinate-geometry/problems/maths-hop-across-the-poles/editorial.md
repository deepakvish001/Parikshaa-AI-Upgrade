## Problem

**Find where Kabir stands after k rounds of hops over all the poles.**

```text
Input     Output
4 3 1 1   13 13
2 0
3 1
0 2
1 3
```

One round moves (1, 1) to (5, 5). With four poles the same shift (4, 4) repeats, so three rounds end at (13, 13).

## Understand The Problem

- A hop over `(a, b)` sends `(x, y)` to `(2a - x, 2b - y)`, because `(a, b)` is the midpoint.
- The poles are used in the same order in every round.
- The answer can be near 2·10^11, so use 64-bit integers.

> **Note:** k is up to 10^9, so hopping round by round is hopeless.

## Coming Up With The Solution

### Example 1: two poles, then one more

Poles (1, 0) and (4, 0), start (0, 0). The first hop gives (2, 0), the second (6, 0): a shift of 6 = 2·(4 - 1). Start from (10, 0) instead: (-8, 0), then (16, 0), again +6.

**Why this example?** It shows that the shift does not depend on where you start.

### Brute force

Do all n·k hops. That can be 5·10^13 hops.

### Optimal

Hop over P and then over Q: `z` becomes `2P - z`, then `2Q - (2P - z) = z + 2(Q - P)`, a pure shift. So with even `n` a round is a sum of shifts, the same from every start: do one round, get `(u, v)`, and answer `x + k(u - x)`, `y + k(v - y)`. With odd `n` there is one reflection left over, so a round is `z → S - z` for a fixed `S`. Doing it twice gives `S - (S - z) = z`: answer `(u, v)` for odd `k`, the start for even `k`.

## Writing The Solution

Read the input, call `finalSpot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-hop-across-the-poles-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: assuming every round undoes the one before, which holds only for odd n.

**Two reflections make a shift; look at the parity.**
