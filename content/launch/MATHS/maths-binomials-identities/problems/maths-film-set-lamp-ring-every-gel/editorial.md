## Problem

**Count ring colourings that use all k colours, where turns and flips give the same design.**

```text
Input   Output
2       6
4 3     2
3 2
```

With 4 lamps and 3 colours, one colour is on two lamps, neighbours or opposite, and the other two fit in one way: 3 choices times 2 gives 6. For 3 lamps and 2 colours the answer is 2.

## Understand The Problem

- A design is a whole orbit under turns and flips.
- All k colours must appear.
- `k > n` gives 0.

> **Note:** Listing colourings works only for tiny n.

## Coming Up With The Solution

### Example 1: two colours on five lamps

Take n = 5 and k = 2. S(c) = 2^c - 2. The turn by 0 has 5 cycles: S = 30. The other 4 turns have 1 cycle: S = 0. The 5 flips have 3 cycles: 5 · 6 = 30. Total 60, divided by 10, gives 6 designs.

**Why this example?** It shows that moves with one cycle can never use two colours.

### Brute force

Build all k^n colourings and keep one per orbit. This dies far before n reaches 20.

### Optimal

By Burnside the answer is the mean of the fixed colourings over the 2n moves. A move with c cycles fixes the colourings that are constant on each cycle and use every colour, which is Σ (-1)^j C(k,j) (k-j)^c by inclusion-exclusion. Turns group by d | n: φ(d) turns have n/d cycles. Flips have (n+1)/2 cycles for odd n; for even n, n/2 of them have n/2+1 and n/2 have n/2.

## Writing The Solution

Read the input, call `lampRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-film-set-lamp-ring-every-run]]

The time complexity is O(t · (√n + τ(n)·k·log n)) and the extra space is O(k).

Common mistake: using one mirror shape for even n, or dividing by n when flips count too.

**Count cycles, then ask how many ways fill those cycles.**
