## Problem

**Find the cheapest release plan for the dam over n days.**

```text
Input     Output
4 0       8
5 0 9 0
1 4 2 3
9 9 3 9
1 1 2 1
2 5 1 6
```

The dam starts empty. Day 3 brings more water than the dam may keep, so some flood cost cannot be avoided. The best plan pays 8.

## Understand The Problem

- The release can be any whole number from 0 up to the water present.
- After the release the dam holds at most `c_i`.
- Both penalties are paid per unit of difference from `d_i`.

> **Note:** A plan always exists, since any extra water can be released at a price.

## Coming Up With The Solution

### Example 1: saving for tomorrow

Start with 0, 3 units arrive on day 1 and demand is 0, then demand 3 on day 2 with q = 9 while p = 1. Keeping all 3 costs nothing on both days.

**Why this example?** Meeting only today's need can be far from best; the future matters.

### Brute force

Keep a table of the cost for every amount of water. The amount can be 10^9, so this is impossible.

### Optimal

Let f(x) be the cheapest cost when x units remain. It is convex, with domain 0 to R. Store it as pieces with a slope and a length. Releasing can turn a day's water into extra flood cost at rate p, so no slope falls below -p: pieces with slope at most -p are replaced. Keeping less than planned costs q for the first d units, so a piece (q, d) is added. The total length must equal R = old R + r, so fill with slope -p or cut the lowest slopes. Then cut the highest slopes until R is at most c, fixing the value at the right end. At the end subtract the rising pieces to reach the minimum.

## Writing The Solution

Read the input, call `damCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dam-gate-release-schedule-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: releasing just the demand each day, or forgetting that the capacity cut changes the value at the end point.

**A convex function can be kept as sorted slope pieces when both ends of its range move.**
