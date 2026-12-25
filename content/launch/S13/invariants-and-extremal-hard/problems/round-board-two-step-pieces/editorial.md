## Problem

**Find the fewest slides of two squares that turn board `s` into board `t`.**

```text
Input      Output
1          4
10010100
01100100
```

The pieces on 1, 4, 6 must end on 2, 3, 6. By parity, 1 goes to 3, 4 goes to 6 and 6 goes round to 2. That is 1 + 1 + 2 = 4 slides.

## Understand The Problem

- The board is a circle, and pieces look the same.
- A piece needs two empty squares beside it to move.
- With odd `n`, a piece that goes from square `n` to square `1` changes its parity.

> **Note:** Every slide can be undone, so a board from which nothing can move cannot be reached from another board.

## Coming Up With The Solution

### Example 1: an odd circle

Take n = 7 with one piece on square 1 and the goal square 2. One step forward is odd, so it cannot be done directly. The other way round it is 6 steps: 3 slides through 6 and 4 to 2.

**Why this example?** The parity rule changes at the border between n and 1.

### Brute force

Search all boards level by level. There are up to 2^n boards, hopeless beyond 20 squares.

### Optimal

The pieces keep their order, so piece k ends on goal k + r for one shift r, where going past the last goal means one more round. Every distance must be even: match the parity pattern of the pieces in the goals over three rounds with a string search. Now the price. The border after square x is crossed by |D(x) + r| pieces, where D(x) is the number of pieces of s minus those of t up to x. The sum over x is convex in r and is smallest at minus the median of D. So try the nearest allowed shift from there in both directions. Half the sum of the distances is enough: some piece that still has to go can always slide, unless the board is stuck from the start.

## Writing The Solution

Read the input, call `fewestSlides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-board-two-step-pieces-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the stuck boards, where all gaps are 1 or 2.

**On a circle, price the borders and not the pieces.**
