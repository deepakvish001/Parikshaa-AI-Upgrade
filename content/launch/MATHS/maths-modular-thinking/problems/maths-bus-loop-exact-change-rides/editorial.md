## Problem

**Count the circular rides whose total change is divisible by `k`.**

```text
Input      Output
4 5        2
3 2 -1 4
```

In sample 1 with `k = 5`, the running totals over two rounds are compared start by start. Only the pairs (start 0, length 2) and (start 1, length 3) match, and the full round of total 8 is not one of them.

## Understand The Problem

- A ride is a start and a length, so the same stretches counted from two starts are two rides.
- Length is at most `n`: a ride never goes round twice.
- `-10` is divisible by 5, and so is 0.

> **Note:** The remainder here is always taken from `0` to `k - 1`, also for negative totals. In C++, Java, C and JavaScript `-2 % 5` is `-2`, so add `k` and take the remainder again.

## Coming Up With The Solution

### Example 1: a loop of three

Take `k = 4` and changes 1, 3, -4. Start 0 gives totals 1, 4, 0, so lengths 2 and 3 count. Start 1 gives 3, -1, 0, so only length 3. Start 2 gives -4, -3, 0, so lengths 1 and 3. There are 5 rides.

**Why this example?** The loop total is 0, so the full round counts for every start.

### Brute force

Walk from each start for up to `n` stretches. With 100000 stretches this is 10^10 steps.

### Optimal

Write the loop twice and let `P[j]` be the sum of the first `j` entries, mod `k`. The ride from `s` of length `L` has total `P[s+L] - P[s]`, and this is divisible by `k` exactly when the two remainders are equal. So for each `s` count the positions `s+1..s+n` with remainder `P[s]`. Keep a map of counts for this window: moving `s` removes one position and adds one.

## Writing The Solution

Read the input, call `countRides`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bus-loop-exact-change-ri-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting that a negative remainder and its positive partner are the same class.

**A circle of length n is a line of length 2n with a window of n.**
