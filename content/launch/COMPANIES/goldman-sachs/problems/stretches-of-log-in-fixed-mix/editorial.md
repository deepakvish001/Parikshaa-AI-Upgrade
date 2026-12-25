## Problem

**Count the blocks of the log whose numbers of B, S and R are in the ratio `x : y : z`.**

```text
Input   Output
1 1 1   2
BSRB
```

With one of each needed, `BSR` and `SRB` work. The whole log `BSRB` has two buys, so it does not.

## Understand The Problem

- A stretch is a block of neighbouring letters.
- Any multiple of the ratio is allowed, also one smaller than `x, y, z` when they share a factor.
- The answer can pass 2^31.

> **Note:** The two conditions `y·B = x·S` and `z·S = y·R` say the whole ratio with whole numbers only.

## Coming Up With The Solution

### Example 1: a ratio with a longer match

Take `x : y : z = 2 : 1 : 1` and the log `BBSRBBSR`. The state before the log, after 4 letters and after 8 letters is (0, 0). These three equal states give 3 stretches among themselves. Other equal states, such as after letters 1 and 5, give more, one for each pair.

**Why this example?** It shows that one state can repeat many times, and each earlier copy counts.

### Brute force

Try every start and end and keep running counts. It is about 2 · 10^10 steps for 2 · 10^5 letters.

### Optimal

For each prefix compute the pair `(y·B − x·S, z·S − y·R)`. The counts inside a stretch are differences of the prefix counts, so both equations hold exactly when the pair at the end equals the pair just before the start. Walk left to right with a map from pair to how often it appeared. Add that number to the answer, then add one to the map. Put (0, 0) in first for the empty prefix.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stretches-of-log-in-fixed-mix-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using the differences `B − S` and `S − R`, which fits only 1 : 1 : 1.

**Turn a ratio rule into quantities that are zero, then look for repeated prefix states.**
