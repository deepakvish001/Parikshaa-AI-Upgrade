## Problem

**For each stretch, find the fewest zones in which the voltages differ by at most D.**

```text
Input             Output
7 4 3             3
5 7 8 12 11 4 6   2
1 7               1
2 5               2
3 3
4 7
```

Stretch 1 to 7 becomes 5 7 8, 12 11 and 4 6, three zones.

## Understand The Problem

- A zone is allowed when its maximum minus its minimum is at most `D`.
- Zones start fresh at pole `l` and stop at pole `r`.

> **Note:** The zones of a stretch are not the zones of the whole feeder cut to that stretch.

## Coming Up With The Solution

### Example 1: the same poles cut from two different starts

Take D = 2 and voltages 0, 2, 3, 5. From pole 1 the zones are 0 2 and 3 5. From pole 2 the zone 2 3 holds both middle poles, so stretch 2 to 3 needs one zone.

**Why this example?** It shows that the start of the stretch changes every cut.

### Brute force

Walk through each stretch and open a new zone when needed. This is 900 million steps for long stretches.

### Optimal

Making the first zone as long as possible is never worse, because a shorter one leaves more poles for the rest. So from pole `i` the next zone always starts at the same pole. Find it with sparse tables of max and min, descending through the powers of two. Then store where `2^k` jumps lead from each pole. For a query, try jumps from large to small and take one if it lands at or before `r`. Add one for the last zone.

## Writing The Solution

Read the input, call `fewestZones`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-tap-zones-on-a-feeder-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: cutting the feeder once and counting the zones that the stretch touches.

**When every position has one next step, powers of two skip the walk.**
