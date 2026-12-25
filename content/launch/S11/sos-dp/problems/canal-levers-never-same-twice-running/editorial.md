## Problem

**Count the sequences of k lever pulls, never the same lever twice running, that leave exactly the gates of t open.**

```text
Input     Output
3 4 2 2   0 2 2 2
1 2 3
0 1 2 3
```

The three levers flip 1, 2 and 3. Two different levers never cancel, so target 0 gets nothing. Each other target is made by the two other levers in both orders.

## Understand The Problem

- The open gates are the XOR of all pulled numbers.
- Levers are told apart by position, not by their number.
- Every count is taken modulo 998244353.

> **Note:** With one lever and k of 2 or more there is no allowed sequence at all.

## Coming Up With The Solution

### Example 1: one gate and three levers

Levers 1, 1 and 0 and two pulls. In the transform index 1 the value is c = -1 - 1 + 1 = -1, and in index 0 it is 3. Then W2 is c·c - 3, so 6 and -2. Back transform: target 0 gets (6 - 2) / 2 = 2 and target 1 gets (6 + 2) / 2 = 4.

**Why this example?** Two levers have the same number, yet they may follow each other.

### Brute force

Keep the state of the gates and the last lever, and move pull by pull. With k up to a billion this can never finish.

### Optimal

The XOR transform turns XOR into multiplication, so each transform index can be solved alone, with c equal to the sum of +1 or -1 over the levers. One pull gives c. For two pulls take c·c and remove the n repeated pairs. For longer sequences add a lever in front: c·W(t-1), and remove those that repeat the first lever, which are (n-1)·W(t-2). Jump to k by doubling, reuse equal c, transform back and divide by 2^m.

## Writing The Solution

Read the input, call `leverWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canal-levers-never-same-twice-run]]

The time complexity is O(n + 2^m · (m + log k) + q) and the extra space is O(2^m).

Common mistake: using n instead of n - 1 for every step, or using c to the power k as if repeats were allowed.

**A rule against undoing the last move changes a power into a two term recurrence.**
