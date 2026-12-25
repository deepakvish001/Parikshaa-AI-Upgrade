## Problem

**For each window of days, count the groups of different tickets whose neighbours differ by at most `g`.**

```text
Input        Output
5 3 2        3
4 9 6 11 1   2
1 5          2
1 2
2 4
```

In days 1 to 5 the sorted tickets 1 4 6 9 11 have gaps 3, 2, 3, 2. With `g = 2` the gaps of 3 cut the list into 3 batches.

## Understand The Problem

- A repeated ticket is written once.
- `g` is fixed, but the window changes with every report.
- Up to 40000 reports, so no report may read its whole window.

> **Note:** Each batch has exactly one largest ticket, so count those.

## Coming Up With The Solution

### Example 1: one ticket between two others

With `g = 3` and days 2, 8, 5: for days 1 to 2 the tickets are 2 and 8, two batches. Day 3 brings 5, which is within 3 of both, so days 1 to 3 form one batch, while days 2 to 3 (8 and 5) also form one.

**Why this example?** It shows that a new ticket can end the status of older ones for every left end.

### Brute force

Sort the tickets of each window and count the big gaps. It costs `q · n log n`, about `10^10` steps.

### Optimal

Fix `r`. Ticket `v` is the largest of its batch when `l` is at most the last day of `v` and more than the last day of every ticket in `(v, v+g]`. That is one interval of `l`; add it to a Fenwick tree. When day `r` brings `u`, every ticket in `[u-g, u)` gets the limit `r`, so its interval disappears. Keep the tickets that still have an interval in an ordered set: each leaves at most once per day it came. The limit for `u` itself comes from a max segment tree of last days.

## Writing The Solution

Read the input, call `countBatches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-batches-in-a-day-window-run]]

The time complexity is O((n + q) log V) and the extra space is O(V + n + q).

Common mistake: adding the new interval of a ticket without removing its old one.

**Count one representative per group, and see which left ends keep it.**
