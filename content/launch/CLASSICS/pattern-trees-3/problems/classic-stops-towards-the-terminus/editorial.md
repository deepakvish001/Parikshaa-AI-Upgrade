## Problem

**For each query, find the station reached after exactly `k` stops towards the terminus, or `-1`.**

```text
Input         Output
6 4           1
3 1 0 2 1 5   3
4 2           -1
6 3           5
2 3
5 0
```

Station 3 is the terminus. From 4 the train visits 2 and then 1. From 6 it visits 5, 1 and 3. From 2 only two stops exist, so `2 3` gives `-1`. Zero stops keep the train at 5.

## Understand The Problem

- `up[i]` is one stop from station `i`, and `0` marks the terminus.
- Station numbers give no hint about who is nearer to the terminus.
- `k` can be far larger than the number of stations.

> **Note:** No line can have `n` stops or more, so every such `k` is answered with `-1` at once.

## Coming Up With The Solution

### Example 1: a line of five stations

Take the line 1, 2, 3, 4, 5 with the terminus at 5. From 1, three stops means one jump of 1 (to 2) and one jump of 2 (to 4). Five stops is as large as n, so the answer is -1.

**Why this example?** It shows both parts: the jumps that add up to k, and the early answer for a large k.

### Brute force

Move to the next station k times for every query. With a line of 50000 stations and 50000 queries this is more than a billion steps.

### Optimal

Keep station `0` for "past the terminus"; its next station is `0` too. Row 0 of the table is `up`. Row `j` applies row `j-1` twice, so it gives the station `2^j` stops away. Fill a whole row before the next one, because station numbers have no order. For a query with `k < n`, take the jump of row `j` for every bit `j` that is set in `k`.

## Writing The Solution

Read the input, call `kthStop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-stops-towards-the-term-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: letting the terminus point to itself. Then a train that ran out of line seems to stand at the terminus, and `-1` is never printed.

**Prepare jumps of 1, 2, 4, 8 stops once, and any distance is a few jumps.**
