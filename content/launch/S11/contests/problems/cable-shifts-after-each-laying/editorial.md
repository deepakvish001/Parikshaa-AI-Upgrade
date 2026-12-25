## Problem

**After each new cable, give the smallest total difference between day and night cables over all boxes.**

```text
Input   Output
6 7     2 2 2 4 4 4 2
1 2
2 3
3 1
4 5
5 6
6 4
3 4
```

A single triangle cannot be shared fairly: with three cables one box gets two of the same shift. Two separate triangles cost 4, and joining them by one cable makes boxes 3 and 4 odd and lets the rest balance.

## Understand The Problem

- A box with an odd number of cables differs by at least 1.
- Only the current cables matter; old choices can be changed.
- Boxes with no cable cost nothing.

> **Note:** In a connected group, add imaginary cables that pair up the odd boxes, walk a closed tour that uses every cable once, and give the shifts in turn.

## Coming Up With The Solution

### Example 1: a square with a diagonal

Take 4 boxes, a square and one diagonal. Two boxes have 3 cables, so the answer is at least 2. Start the tour at one of them with an imaginary cable and alternate: every box ends with a difference of at most 1, so 2 is reached.

**Why this example?** It shows that only the odd boxes pay when there is at least one of them.

### Brute force

Try all 2^k ways after k cables. With 60000 cables this is impossible.

### Optimal

In a group with odd boxes, the tour can start with an imaginary cable, so the only clash of a tour of odd length falls on that cable and every odd box differs by exactly 1. In a group with all boxes even and an even number of cables everything is 0. With an odd number of cables the day degrees would add to the number of cables, which is impossible, so the group pays 2. Keep, with a DSU, the odd boxes and the cable parity of each group, and update the two totals.

## Writing The Solution

Read the input, call `shiftGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cable-shifts-after-each-laying-run]]

The time complexity is O((n + m) α(n)) and the extra space is O(n).

Common mistake: forgetting the group of even boxes with odd cables, or testing the parity of the whole pad at once.

**Count the odd boxes, then add 2 for every closed group of odd size.**
