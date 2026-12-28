## Problem

**Say for each list of weights whether it has the smallest possible miss, and how much one changed weight could save if not.**

```text
Input   Output
1       yes 0.000000
3 2 3   no 0.800000
1 0 1   no 20.000000
1 1 0
1 2 5
0 2
1 1
0 0
```

Claim 1 leaves (1, -2, 1). Its sum is 0 and its sum with (0, 1, 2) is 0 too, so neither weight can save anything.

## Understand The Problem

- Each column gives one sum: the column times what is left over.
- The saving is that sum squared, divided by the column's own square.
- When columns depend on each other, many lists make the same guesses and are all right.

> **Note:** The leftovers of a good fit add up to zero only when there is a column of ones. That is one of the `n` checks, not all of them.

## Coming Up With The Solution

### Example 1: one measure, two prints

The column is (1, 2), y is (4, 3) and the claim is 1. It leaves (3, 1). The sum is 3 + 2 = 5 and the column's square is 5, so the saving is 25 / 5 = 5: the miss falls from 10 to 5. The weight should be 1 + 5 / 5 = 2, which leaves (2, -1), and 2 - 2 = 0.

**Why this example?** After the one change the sum is zero, and that is the sign of a right claim.

### Brute force

Find the smallest miss with a full solve, then try the changes of every weight with a new miss each time. That can pass, but it is far more work than needed, and a solver that expects one answer breaks when columns depend on each other.

### Optimal

Let r be what is left over. If r is at a right angle to every column, it is at a right angle to every mix of them. Other weights add such a mix to r, and by Pythagoras the miss can only grow. So no saving by one weight means no saving at all. One product `A.T @ left` does all claims together.

## Writing The Solution

Read the input, call `check_claims`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · k) and the extra space is O(m · k).

Common mistake: Calling the best of the claims right. All of them may be wrong.

**A fit is finished when its leftovers have nothing in common with any column.**
