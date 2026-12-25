## Problem

**Count the stretches of racks on which the second player wins the deleting game.**

```text
Input       Output
5           2
5 3 7 2 6
3 3 5 4 4
```

The rack values are 1, 3, 1, 2, 1. The prefix xors are 0, 1, 2, 3, 1, 0, so two pairs are equal.

## Understand The Problem

- A move touches one rack.
- Each rack has its own limit.
- Bilal wins when Asha has no winning move.

> **Note:** The game on a stretch is a sum of small independent games.

## Coming Up With The Solution

### Example 1: one rack

With k = 2, the numbers 0, 3, 6 lose for the player to move: any move of 1 or 2 is answered to make 3 together. So 7 files behave like 7 mod 3 = 1.

**Why this example?** It shows why the limit plus one appears.

### Brute force

Work out each rack from the definition and try all stretches. It is quadratic and the file counts reach `10^9`.

### Optimal

One rack has game value `f mod (k+1)`. The value of several racks together is the xor of their values, and the second player wins exactly when it is 0. A stretch `l..r` has xor 0 when the prefix xor before `l` equals the prefix xor at `r`. Walk once along the row, keep a count of every prefix value, and add the earlier count each time. The answer can reach about `5·10^9`.

## Writing The Solution

Read the input, call `patientWins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rack-stretches-where-second-cl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using 32 bits for the answer.

**Game value per pile, then xor, then count equal prefixes.**
