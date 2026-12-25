## Problem

**Find the least time in which the couriers can reach positions with gaps of at least `gap`, keeping their order.**

```text
Input   Output
3 4     1.000000000
0 2 9
1 1 1
```

After 1 second the places -1, 3 and 9 are reachable and have gaps of 4 and 6.

## Understand The Problem

- `pos` is given from left to right; equal positions are allowed.
- Courier `i` can end anywhere within `speed[i] · T` of its start.
- The answer is a time, and may be a fraction.

> **Note:** The lane has no ends, so negative places are fine.

## Coming Up With The Solution

### Example 1: three couriers at one spot

Three couriers stand at 0 with speed 1 and gap 2. At T = 2 the first goes to -2, the second to 0 and the third to 2. All are within reach. At T = 1 the first is at -1, the second at 1, and the third needs 3, which is beyond 1. So the answer is 2.

**Why this example?** Neighbours alone would ask only for T = 1. The whole group needs 2.

### Brute force

For every pair, the couriers between them need their gaps too, giving a time for each pair. The largest one is right, but there are over 10^9 pairs.

### Optimal

If time T works, any longer time works, so bisect on T. For a fixed T, courier i can reach the interval from pos − vT to pos + vT. Put the first at its left end. Put each next one at the larger of its own left end and previous plus gap. Standing further left only helps those on the right. If the place is past the right end, T is too small. Seventy rounds are enough.

## Writing The Solution

Read the input, call `spreadTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:couriers-spread-along-narrow-l-run]]

The time complexity is O(n · 70) and the extra space is O(1).

Common mistake: checking only neighbouring pairs, which misses a long chain pushing together.

**A minimised time with an easy left-to-right check means bisection plus greedy.**
