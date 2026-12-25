## Problem

**Count the event orders whose queue first becomes empty after event `n`, modulo any `M`.**

```text
Input   Output
1 100   2
5 2 2
```

With `s = 2, k = 2, n = 5` there is one batch. It must come before the second close, so it is in position 1 or 2.

## Understand The Problem

- `b` closes and `a` batches satisfy `a + b = n` and `b = s + k·a`.
- So `a = (n - s) / (k + 1)`; if this is not a whole number, the answer is 0.
- The last event is always a close.

> **Note:** The formula must not divide modulo `M`.

## Coming Up With The Solution

### Example 1: a small shift

Take `s = 1, k = 1, n = 5`: 2 batches, 3 closes. `C(4,2) - 1·C(4,1) = 6 - 4 = 2`: the logs `BBCCC` and `BCBCC`.

**Why this example?** The subtraction removes exactly the logs that emptied early.

### Brute force

A table over events and queue lengths takes about `n^2` steps, far too slow for a million events.

### Optimal

Read the log backwards from 0: steps go up 1 or down `k`, end at `s`, and must stay above 0. Among all `n` rotations of any arrangement, exactly `s` satisfy this (cycle lemma). So the count is `(s/n)·C(n,a)`. Since `s = n - (k+1)·a`, it equals `C(n-1,a) - k·C(n-1,a-1)`, with no division. For any `M`, the power of each prime `p` in a binomial is a difference of Legendre sums; multiply these prime powers modulo `M`. Sieve once up to the largest `n`.

## Writing The Solution

Read the input, call `countLogs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ticket-queue-empties-exactly-a-run]]

The time complexity is O(N log log N + q · π(N)) and the extra space is O(N).

Common mistake: inverting factorials modulo a number that is not prime.

**Turn the division by `n` into a difference of binomials, then work prime by prime.**
