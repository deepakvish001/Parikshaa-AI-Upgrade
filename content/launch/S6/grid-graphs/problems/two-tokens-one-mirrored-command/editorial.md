## Problem

**Find the fewest commands that put both tokens on one square.**

```text
Input   Output
2 4     2
..A.
.B##
```

`L` moves only the white token, because the black one is blocked. Then `D` brings the white token down onto the black one.

## Understand The Problem

- One command moves two tokens at once.
- Left and right are swapped for the black token.
- A blocked token stays, and the other one still moves.

> **Note:** Blocked squares are what allow the two tokens to change their distance.

## Coming Up With The Solution

### Example 1: a row with no walls

In a row of 4 squares with tokens at the two ends, `R` moves white right and black left, so they are at columns 2 and 3. One more `R` swaps them to columns 3 and 2. They never share a square.

**Why this example?** It shows that passing through each other is not meeting.

### Brute force

Improve every known pair from the others again and again. The number of rounds grows with the answer and each round visits every pair.

### Optimal

The situation is described by both positions, so search over pairs. There are at most 625 squares, hence 390625 pairs. Precompute where each square goes in each direction, with staying put when blocked. From a pair, apply the four commands, with left and right tables swapped for black. The first equal pair found by the queue gives the answer.

## Writing The Solution

Read the input, call `meetMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-tokens-one-mirrored-comman-run]]

The time complexity is O((n · m)^2) and the extra space is O((n · m)^2).

Common mistake: searching the two tokens separately, which ignores that they move together.

**Several moving things become one state.**
