## Problem

**Choose K different links, each at most D km long, with the largest total worth.**

```text
Input       Output
5 2 1 3     23
4 1 6 1 5
```

The three best worths are 9, 8 and 6, so the total is 23.

## Understand The Problem

- The worth is `(a[i] + c×i) + (a[j] - c×j)`.
- Partners of `i` are the positions `i+1` to `i+D`.

> **Note:** One sub-station can appear in several of the best links.

## Coming Up With The Solution

### Example 1: one strong station with two good partners

Take station 1 with partners whose second parts are 3, 9, 5. First take 9. Then the range splits into the left part with 3 and the right part with 5, so 5 is next.

**Why this example?** It shows why a range must be split and not thrown away.

### Brute force

List every link and sort. With n = 50000 and large D there are over a billion links.

### Optimal

For a fixed `i` the first part is fixed, so the best partner is the largest `a[j] - c×j` in its range. A sparse table that stores positions finds it in O(1). Put one entry per `i` in a max heap. Pop the best entry, add it, and replace its range `[lo, hi]` with chosen `m` by `[lo, m-1]` and `[m+1, hi]`. Every link is in exactly one entry, so none is lost or repeated. Do this `K` times.

## Writing The Solution

Read the input, call `bestLinks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-backup-links-between-subs-run]]

The time complexity is O((n + K) log n) and the extra space is O(n log n).

Common mistake: keeping only one best partner per sub-station.

**For the K best pairs, hold ranges in a heap and split them around the winner.**
