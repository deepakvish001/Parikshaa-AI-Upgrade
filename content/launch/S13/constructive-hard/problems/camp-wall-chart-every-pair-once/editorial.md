## Problem

**Seat the players on the same chart every day so that every junior meets every senior exactly once.**

```text
Input   Output
3       1 1 2 2
1 2     2 3 3 1
2 3     3 2 1 3
3 4
```

Day 1 has the pairs (1, 1), (2, 1) and (2, 2). Each next day adds 1 to the juniors and takes 1 from the seniors, around a circle of 3. The nine pairs are all different.

## Understand The Problem

- Each day gives `m` games, and there are `m * m` pairs, so no pair may repeat.
- Seat `1` holds a junior, and every line changes the group, so the group of each seat is fixed.

> **Note:** Only the shape of the chart matters. Which seats form the row is easy to find: they are the seats with two or more lines.

## Coming Up With The Solution

### Example 1: a small chart on day 1

Take `m` = 2 and lines 1-3 and 3-2. Seat 3 is a senior and gets 0. Its outside seats 1 and 2 get junior numbers 0 and 1. The sums are 0 and 1. Day 1 is 1, 2, 1 and day 2 is 2, 1, 2.

**Why this example?** Two lines with different sums are enough to see the shift at work.

### Brute force

Backtracking over all days works for three or four players a side, but the last days are almost always stuck for larger camps.

### Optimal

Number players from 0. Each day add 1 to every junior and take 1 from every senior, modulo `m`. A line keeps its sum, and in `m` days it meets every pair with that sum once. So day 1 only needs `m` different sums. Walk along the row, and take the outside seats of a seat before the next row seat. Give each seat the next free number of its group. Every new line then raises exactly one of its two numbers by 1, so the sums are 0, 1, ..., `m - 1`.

## Writing The Solution

Read the input, call `campSheets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camp-wall-chart-every-pair-onc-run]]

The time complexity is O(m²) and the extra space is O(m²).

Common mistake: numbering the next row seat before the outside seats, which repeats a sum.

**Make one day whose lines have different sums, and the shift does the rest.**
