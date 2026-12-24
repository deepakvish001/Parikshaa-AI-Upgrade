## Problem

**Build the reporting chart and print everyone's boss.**

```text
Input         Output
6             3 1 0 5 3 5
9 4 9 2 9 1
```

Places 1, 3 and 5 have 9 years, so place 3 heads the row. The left group is places 1 and 2, headed by place 1, and place 2 reports to it.

## Understand The Problem

- A group is always a block of neighbours.
- The head is the most senior, and among equals the middle one, rounded to the left.
- The two sides of the head become separate groups.

> **Note:** The usual rule of taking the first maximum gives another chart, so the tie rule matters.

## Coming Up With The Solution

### Example 1: an even number of equals

Take 6 2 6. The seniors are places 1 and 3, so k is 2 and number 1 is taken, place 1. The group to its right is 2 6, headed by place 3, which reports to 1. Place 2 reports to 3. The answer is 0 3 1.

**Why this example?** With two equals the rounding decides the whole shape.

### Brute force

Scan each group for its largest value. When years rise along the row every group is almost the whole row, about n squared steps in all.

### Optimal

Each group needs its maximum and the middle place of that value. A sparse table answers the maximum at once. The places of every value are stored in order, so two binary searches give the block of places inside the group, and its middle is known. Keep the groups on a stack.

## Writing The Solution

Read the input, call `bossSeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:depot-senior-driver-stands-in-run]]

The time complexity is O(n log n) and the extra space is O(n log n).

Common mistake: using a stack that pops smaller values and keeps the first maximum on top. It cannot choose the middle one.

**When the choice of root is unusual, answer it directly with a range query.**
