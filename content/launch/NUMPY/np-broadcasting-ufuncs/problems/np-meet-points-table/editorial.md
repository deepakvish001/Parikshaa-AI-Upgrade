## Problem

**Score every result against the best of its event, where best means smallest in races, and pick the champion.**

```text
Input       Output
1           833 1000
3 2         1000 800
1 0         0 500
12000 500   1833 1800 500
10000 400   0
0 250
```

The race column has times `12000 10000 0`, so its best is `10000`. The jump column has best `500`. Totals are `1833`, `1800` and `500`.

## Understand The Problem

- `0` is no result: it must be left out of a race minimum and scores `0`.
- Points are whole numbers, rounded down.

> **Note:** `initial` is needed because a `minimum` over no values has no answer of its own.

## Coming Up With The Solution

### Example 1: one event each way

A race with times `0 40 50` has best `40`: the points are `0`, `1000` and `800`. A throw with marks `20 0 10` has best `20`: the points are `1000`, `0` and `500`. The totals are `1000`, `1000` and `1300`, so athlete 2 wins.

**Why this example?** the same formula upside down serves both kinds of event.

### Brute force

Loop over the events to find each best, loop over the cells to score them, then compare athletes by (total, wins). Correct, with one Python step for every cell.

### Optimal

`np.maximum.reduce` and `np.minimum.reduce` with `axis=0` give one value per event; `where` drops the zeros from the minimum. `np.where(is_race, ...)` broadcasts the `(e,)` flags over the `(a, e)` table to choose the top and the bottom of each fraction. `np.floor_divide` writes into an array of zeros only where the mark is above `0`, so it never divides by zero. For the champion, `total * (e + 1) + wins` orders by total first and wins second, and `argmax` keeps the smallest number.

## Writing The Solution

Read the input, call `meet_points`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a * e) and the extra space is O(a * e).

Common mistake: taking the race minimum over all marks, so a `0` becomes the best time.

**Reduce along the axis you want to remove, then let broadcasting spread the result back.**
