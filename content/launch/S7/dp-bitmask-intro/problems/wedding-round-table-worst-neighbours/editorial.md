## Problem

**Make a circle of all relatives whose worst neighbouring pair is as small as possible.**

```text
Input   Output
3       7
0 4 7
4 0 2
7 2 0
```

With three relatives there is only one circle. It contains all three pairs, so the answer is the largest, 7.

## Understand The Problem

- `q[i][j]` is how bad it is to seat `i` next to `j`.
- The table is round, so the last and the first person are neighbours too.
- Only the largest level on the circle counts, not the sum.

> **Note:** Every turn of a circle is the same seating, so person 1 can be fixed as the start.

## Coming Up With The Solution

### Example 1: two close pairs

Take 4 people where pairs 1-2 and 3-4 have level 0, pairs 1-3 and 2-4 level 6, and the rest level 8. The circle 1, 2, 4, 3 uses levels 0, 6, 0, 6, so its worst is 6. The other circles contain a pair of level 8.

**Why this example?** The answer is not the cheapest pair and not the dearest one, so the whole circle must be looked at.

### Brute force

Fix person 1 and try every order of the rest. For 15 people that is about 87 billion circles.

### Optimal

Let `dp[mask][last]` be the smallest possible worst level of a row that starts at person 1, seats exactly `mask` and ends at `last`. Adding person `j` gives `max(dp[mask][last], q[last][j])`; keep the minimum. At the end, take in the pair of `last` with person 1.

## Writing The Solution

Read the input, call `calmestTable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:wedding-round-table-worst-neig-run]]

The time complexity is O(2^n · n^2) and the extra space is O(2^n · n).

Common mistake: adding levels, as in a shortest round trip. Here a long mild circle beats a short one with one bad pair.

**The same state works when the cost of a route is its largest step: replace plus with max.**
