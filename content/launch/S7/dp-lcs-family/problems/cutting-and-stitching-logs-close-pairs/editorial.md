## Problem

**Find the most same-letter pairs between two logs, without crossing and with places at most d apart.**

```text
Input   Output
abcab   4
bcaba
1
```

The logs are abcab and bcaba with d = 1. Entries 2 to 5 of the first log read bcab, and entries 1 to 4 of the second read bcab. Each pair is one place apart, so there are 4 pairs.

## Understand The Problem

- The pairs keep the order of both logs.
- The distance is between the positions of the two entries.
- With `d = 0` you only compare equal positions.

> **Note:** The logs have 50000 entries, so a full table is impossible, but d is tiny.

## Coming Up With The Solution

### Example 1: why the first partner is risky

Take logs `gk` and `kg` with d = 1. If g takes its partner at place 2 of the second log, k has nothing left after it. If g is skipped, k at place 2 pairs with k at place 1. Both ways give 1 pair. With longer logs a bad early choice can lose several pairs, so the table must compare both.

**Why this example?** It shows that each match is a choice and not a duty.

### Brute force

Fill the usual table with the distance rule. It has 2.5 billion cells.

### Optimal

A cell far to the right of the diagonal cannot use any new match, so it equals the edge of the strip. So keep for row `i` only columns `i-d` to `i+d`. In the strip, the diagonal neighbour has the same offset in the previous row, the cell above has offset plus 1, and the cell on the left is the previous cell of this row. At each row start, the left value comes from `prev[0]`. The answer is at offset `d` of the last row.

## Writing The Solution

Read the input, call `closePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cutting-and-stitching-logs-clo-run]]

The time complexity is O(n · d) and the extra space is O(d).

Common mistake: forgetting that the strip shifts by one column each row, and reading the wrong neighbour.

**If only cells near the diagonal matter, keep only a strip.**
