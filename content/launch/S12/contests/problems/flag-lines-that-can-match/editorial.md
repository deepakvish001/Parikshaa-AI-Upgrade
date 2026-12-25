## Problem

**Count the substrings of s that the three moves can turn into t.**

```text
Input   Output
abcab   2
c
```

In the second sample the pattern is one pair, which can be removed. So the pieces that can be emptied are counted, and there are 4.

## Understand The Problem

- A piece is changed on its own; flags outside it are not used.
- Inserting pairs is allowed, so t may be longer than the piece.
- Pieces are counted by position.

> **Note:** Turning three flags only swaps the first and the third, so no flag ever changes between odd and even places.

## Coming Up With The Solution

### Example 1: find the invariant of a short line

In `abca` the places hold a, b, c, a. Colour a has one odd place and one even place, so 0. Colour b is -1 and colour c is +1. The line `cb` gives the same three numbers, so the two lines match.

**Why this example?** It shows that equal letters on different parities cancel.

### Brute force

Try the moves from t and test every piece. This works only for lines of a few flags.

### Optimal

For each colour take (odd places) minus (even places). No move changes it. Also, lines with equal numbers are connected: with swaps inside odd places and inside even places, bring equal colours of both kinds together and remove them, until one fixed line is left. So count pieces with the signature of t. With prefix sums, a piece from l to r has signature P(r) - P(l-1), negated when l is even. Keep, for every start, the prefix value an end must have.

## Writing The Solution

Read the input, call `countMatching`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flag-lines-that-can-match-run]]

The time complexity is O(n + m) and the extra space is O(n).

Common mistake: comparing only colour counts, or ignoring the sign flip at even starts. The answer also needs 64 bits.

**Find what no move changes, then check that it is enough.**
