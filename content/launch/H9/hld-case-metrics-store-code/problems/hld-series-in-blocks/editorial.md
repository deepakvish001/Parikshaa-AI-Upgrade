## Problem

**Keep fresh points exact and old ones small, and let sums and alarms read both in the same way.**

```text
Input                    Output
12                       stored
100 2                    stored
add scan.hub1 10 5       stored
add scan.hub1 90 7       2 16
add scan.hub1 130 9      2
total scan.hub1 50 131   1 9
shrink 199               2 12
total scan.hub1 50 131   refused
total scan.hub1 0 50     stored
add scan.hub1 60 4       refused
add scan.hub2 150 8      3
add scan.p8812 160 3
shrink 200
```

`shrink 199` turns the points at 10 and 90 into the row (2, 12). `total` from 50 to 131 then sees only the point at 130, because the row stands at second 0.

## Understand The Problem

- A whole block inside the range gives its count and sum at once; only a block that is cut needs its points.
- The row keeps count and sum, never the average. Averages of different sizes cannot be put together again.
- The limit on series is checked for a new name only. The names already known go on working.

> **Note:** A series with 5 points costs an entry just as one with 5 million does. That is why the store counts names and not points.

## Coming Up With The Solution

### Example 1: a late point of a new name

Blocks of 50 seconds, room for 1 series, shrunk up to 100. `a` sends a point for 99: refused, too late. If `a` were written down as a series now, the good point of `b` at 100 would find no room.

**Why this example?** So `add` asks about the block first, then about the room, and only then makes the series.

### Brute force

One flat list of all points. Every question reads all of it, so the oldest data makes each alarm slower.

### Optimal

Give each series a map from block number to count, sum and points. For the whole store keep one number, the first block that is not shrunk; it only grows. `shrink` moves it and drops the lists of points before it. The alarm asks `total` for each minute and stops at the first minute that is silent or not above the limit.

## Writing The Solution

Make one `Store`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(blocks) per question, plus the points of 2 cut blocks and the extra space is O(points not shrunk + rows).

Common mistake: One average over all the minutes. A single terrible minute lifts it, and people are woken for trouble that is long over. After a few such nights they stop reading alarms.

**Size follows the number of series, detail follows age, and an alarm asks every minute by itself.**
