## Problem

**Give every step of every robot a praise that blends the surprises of its own trip, and handle deliveries and shift bells rightly.**

```text
Input         Output
1             0.5000000
4 1 0.5 0.5   -2.0000000
1             4.5000000
2             2.0000000
3             3.2500000
1
2
4
0
2
8
2
1 0 1 0
3 0 2 6
```

Row 1 delivers, so nothing follows it and its praise is -2. Row 3 ends by the bell, so the place's value 6 counts and the tail does not.

## Understand The Problem

- One column holds several trips, one after the other.
- `boot` matters only where the bell rang without a delivery.
- `tail` matters only for a trip still going on after the last row.

> **Note:** With `lam` 0 the praise is the surprise alone, calm but as wrong as the critic. With `lam` 1 it is all that was earned minus the value: right on average, but jumpy.

## Coming Up With The Solution

### Example 1: the bell after two steps

gamma 1, lam 0.5, all values 0. Rewards 2 and 4, then the bell at a place worth 6, then a new trip with 100. The surprises are 2 and 4 + 6 = 10. The praise is 10, then 2 + 0.5 · 10 = 7. The 100 touches neither.

**Why this example?** It needs both rules at once: the value counts, the next row does not.

### Brute force

Walk from each cell to the end of its trip. A trip of 1,000 steps costs half a million steps for each robot, too slow in plain Python.

### Optimal

Keep two questions apart. A table `follows` holds the next row's value, `tail` under the last row, `boot` at bells and at last 0 at deliveries. A second table holds `gamma · lam`, or 0 where any trip ends. The surprises are one array line. One loop over the rows, from the last up, carries the praise of all robots together.

## Writing The Solution

Read the input, call `blend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T N) and the extra space is O(T N).

Common mistake: Treating both ends with one flag. Then either the bell looks like a delivery and good places seem poor, or praise leaks from the next trip.

**Ask twice at every end: what follows, and does praise flow back?**
