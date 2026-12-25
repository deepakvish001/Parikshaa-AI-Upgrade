## Problem

**Find which passenger of which line is the k-th to pass the gate.**

```text
Input       Output
5 3 2 1 4   B 1
3 6 7 8     B 2
            A 5
            B 3
```

The order is A1, A2, B1, A3, A4, B2, A5, B3, so places 3, 6, 7 and 8 are B1, B2, A5 and B3.

## Understand The Problem

- Turns are `a` from line A, then `b` from line B.
- A short turn lets only the passengers who are left.
- After one line ends, the other keeps going until it is empty.

> **Note:** The lines can hold a million million people, so nobody can be walked through one by one.

## Coming Up With The Solution

### Example 1: turns of 2 and 3

Take turns `a = 2`, `b = 3` with long lines. Each round has 5 places. Before place 12 there are 2 full rounds, which is 4 passengers of A and 6 of B, then 2 more of A, so place 12 is A6.

**Why this example?** Whole rounds plus a remainder give the answer without any loop.

### Brute force

Build the whole order turn by turn. With lines of a million million people that never finishes.

### Optimal

Let `f(m)` be the number of line A passengers among the first `m`. With endless lines `f(m) = (m / (a + b)) · a + min(m mod (a + b), a)`. Line A cannot give more than `p`, and line B cannot give more than `q`, so `f(m)` is at least `m - q` and at most `p`. Clip to that range. The `k`-th passenger is from A exactly when `f(k) > f(k - 1)`, and then the number is `f(k)`. Otherwise it is from B with number `k - f(k)`.

## Writing The Solution

Read the input, call `whoIsKth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:boarding-two-lines-who-is-kth-run]]

The time complexity is O(1) a question and the extra space is O(1).

Common mistake: handling line A running out and forgetting line B.

**Count how many of one kind are in the first k, then compare k with k - 1.**
