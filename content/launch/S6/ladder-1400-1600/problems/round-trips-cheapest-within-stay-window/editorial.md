## Problem

**List the prices of the K cheapest round trips whose stay is between lo and hi days.**

```text
Input     Output
4 4 1 2   3 6 8 13
5 2 9 4
7 8 1 6
```

There are five allowed trips, with prices 13, 6, 3, 8 and 15. In order the first four are 3, 6, 8 and 13.

## Understand The Problem

- The return must be `lo` to `hi` days after the outbound day.
- Trips with the same price count separately.
- Print all trips when fewer than `K` exist.

> **Note:** The number of allowed pairs can be over a billion, so they cannot all be listed.

## Coming Up With The Solution

### Example 1: one outbound day

Take outbound price 10 and return prices 7, 2, 9, 4 in its block. The best trip is 12, using the second return. The block splits into the part with 7 and the part with 9 and 4. Their bests give 17 and 14, so 14 comes next.

**Why this example?** It shows how splitting keeps all other returns available without repeats.

### Brute force

Write the price of every allowed pair and sort. With 50000 days and a wide stay range there are more than a billion pairs, too slow.

### Optimal

For each outbound day `i`, the allowed returns are one block. A sparse table gives the position of the cheapest `b` in any block at once. Push the best trip of every day into a min-heap. Each pop is the next cheapest trip. Then the same day still has the returns left of `j` and right of `j`, so push the best of each part. Every pop adds at most two items, so `K` pops are cheap.

## Writing The Solution

Read the input, call `cheapestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-trips-cheapest-within-st-run]]

The time complexity is O((n + K) log n) and the extra space is O(n log n).

Common mistake: pushing only one half, or only the best trip of each day.

**To list the K best from many ranges, pop the best and split its range.**
