## Problem

**Change one row of placards into another with the fewest double turns, or report -1.**

```text
Input   Output
5       4
GWWWW
WWWWG
```

Only the first placard is green at the start, and only the last one at the end. Four steps move that difference across the four gaps.

## Understand The Problem

- A seat shows `G` or `W`.
- A step needs two neighbours of the same colour, and both change.
- The answer can be as large as 2.5 billion, so it needs 64 bits.

> **Note:** Every step touches one odd seat and one even seat, and that is the thing to use.

## Coming Up With The Solution

### Example 1: two marks walking

Take `now = GGG` and `want = GWW`. Read the middle seat the other way round: `now` is 1 0 1 and `want` is 1 1 0. The marks sit in seats 1, 3 and seats 1, 2. One mark walks one seat, so the answer is 1: turn the last two placards.

**Why this example?** It shows that a pair that looks like a double change is one small move in the new reading.

### Brute force

Search all rows that can be reached, one step at a time. There can be a huge number of rows, so this works only for about 20 seats.

### Optimal

Flip the meaning of the seats at even places (2, 4, ...). A pair `GG` now reads as two different marks, and turning it swaps them. So a step moves one mark by one seat into an empty seat. The number of marks never changes: if it differs, print -1. Marks never need to pass each other, so the cheapest way matches them in order. The cost is the number of marks that must cross each gap, which is the absolute value of the running balance.

## Writing The Solution

Read the input, call `minSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:placards-turn-two-at-a-time-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing the plain number of green placards. A step changes that number by 2, so it tells you nothing useful.

**When a move changes two neighbours together, try reading every second place the other way.**
