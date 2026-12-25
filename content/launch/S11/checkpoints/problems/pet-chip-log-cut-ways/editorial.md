## Problem

**Count the ways to cut t into pieces that are each a beginning or an ending of p.**

```text
Input   Output
aba     3
abaa
```

The word aba allows the pieces a, ab, aba and ba. The log abaa can be cut as a|ba|a, ab|a|a and aba|a, so there are 3 readings.

## Understand The Problem

- A reading is a set of cut places, so a piece such as `a` counts once even if it is both kinds.
- No piece is longer than `p`.
- If some letter can never be covered, the answer is 0.

> **Note:** The two kinds of pieces overlap, so their two counts cannot simply be added.

## Coming Up With The Solution

### Example 1: a word with two letters

Take p = ab and t = abb. The pieces are a, ab and b. Length 1 has 1 reading. Length 2 is a|b or ab, so 2. Length 3 ends with b, so it has the 2 readings of length 2, while abb and bb are not pieces. The answer is 2.

**Why this example?** The last letter can only be a piece of its own, which shows that the lengths allowed at an end form a short range.

### Brute force

Try every start for every end and compare the piece with p. On a log of one repeated letter this is far more than 10^9 steps.

### Optimal

Let ways[b] count the readings of the first b letters. The Z-function on p + # + t gives, for each start a, the longest beginning z there. The same on the reversed strings gives, for each end b, the longest ending y. The piece [a, b) is allowed if a ≥ b - y, or if a + z ≥ b. All starts in the window a ≥ b - y are added with prefix sums. From the starts left of the window, only those that still reach b are added: they sit in a Fenwick tree and leave it when their reach ends.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pet-chip-log-cut-ways-run]]

The time complexity is O((|p| + |t|) log |t|) and the extra space is O(|p| + |t|).

Common mistake: adding the beginning count and the ending count, which counts shared pieces twice.

**For an "or" of two ranges, take one range whole and only the rest of the other.**
