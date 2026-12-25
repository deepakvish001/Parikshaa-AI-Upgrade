## Problem

**Count the left/right choices that keep the tilt within B at every step and within T at the end.**

```text
Input   Output
3 5 3   2
3 5 2
```

With weights 3, 5, 2 the only good ways are left, right, left and its mirror image.

## Understand The Problem

- The order of the parcels is fixed, and only the hold is chosen.
- `B` limits every moment, `T` only the end.
- The answer can reach 2^36, so use 64 bits.

> **Note:** Weights are up to 10^12, so a table indexed by the tilt is impossible.

## Coming Up With The Solution

### Example 1: a shifted range

Let the first half end at an unknown tilt d, and let B = 10 and T = 2. The second half is +6, then -9. Its points are 6 and -3, so its highest point is 6, its lowest is -3 and its end is -3. We need d + 6 ≤ 10 and d - 3 ≥ -10, so d lies from -7 to 4. The end rule needs d - 3 from -2 to 2, so d from 1 to 5. Together d lies from 1 to 4.

**Why this example?** It shows that all conditions on the second half become one range for d.

### Brute force

Walk through all 2^36 ways, about 69 billion, which is far too slow even with early stops.

### Optimal

Split the parcels in two halves. List the final tilt of every safe way of the first half and sort the list. For every way of the second half, track its lowest point, highest point and end, starting from 0. The first tilt d must satisfy -B - low ≤ d ≤ B - high and -T - end ≤ d ≤ T - end. Count the list entries in that range by two binary searches.

## Writing The Solution

Read the input, call `safeLoadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mail-ship-holds-within-tilt-run]]

The time complexity is O(2^(n/2) · n) and the extra space is O(2^(n/2)).

Common mistake: checking the second half as if it started at tilt 0.

**A running limit on the second half is just a range for where it may start.**
