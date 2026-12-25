## Problem

**Sort the panels by exchanging two sections at a time, using as few exchanges as possible.**

```text
Input         Output
1             2
6             1 2 3 5
3 4 1 2 6 5   3 3 4 6
```

Panel 1 stands at place 3, and the largest panel before it is 4, whose partner 5 is at the end. Exchanging `3 4` with `1 2 6` fixes both joins; one more exchange finishes.

## Understand The Problem

- The two sections are chosen freely but must not overlap.
- The order inside a section never changes.
- Every move is free in length, only the number of moves counts.

> **Note:** Swapping two single panels is also a move, but usually a weak one.

## Coming Up With The Solution

### Example 1: one move repairs two places at once

Take `2 4 1 3`. The smallest misplaced panel is 1. Before it stand 2 and 4, the larger is 4, and there is no 5, so the second section runs to the end. Exchange `2 4` with `1 3`: `1 3 2 4`. Now x is 2, y is 3, and y+1 is 4. Exchange `3` with `2`: sorted in 2 moves.

**Why this example?** The first move looks small but sets up the second.

### Brute force

Search all orders breadth first over all exchanges. It works only up to about 8 panels.

### Optimal

A join is good when panel `v+1` follows `v`; also imagine 0 before the wall and `n+1` after it. Let `x` be the smallest misplaced panel and `y` the largest panel between the finished part and `x`. Then `y+1` stands after `x`. Exchanging the section that ends at `y` with the section from `x` to just before `y+1` creates the joins `x−1, x` and `y, y+1` together. A counting argument on the cycles formed by wanted and actual neighbours shows no move can do better, so repeating this is optimal.

## Writing The Solution

Read the input, call `swapSections`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-exchanges-two-wall-secti-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: bringing only x forward and ignoring the second join.

**One well chosen exchange should repair two joins at once.**
