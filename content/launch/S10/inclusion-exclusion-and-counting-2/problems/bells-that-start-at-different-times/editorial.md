## Problem

**Count the seconds up to T at which at least one bell rings.**

```text
Input   Output
3 20    9
1 4
3 6
2 10
```

The bells ring 5, 3 and 2 times, 10 in all. Only bells 1 and 2 ever meet before second 20, once, at second 9. So there are 9 seconds.

## Understand The Problem

- A bell is silent before its start.
- A set of bells meets at a first common second and then every LCM seconds, or never.
- Periods are at most 1000.

> **Note:** Two bells with periods of the same parity can still never meet.

## Coming Up With The Solution

### Example 1: two bells that meet late

Take T = 30, bells (2, 3) and (5, 4). The first rings 10 times and the second 7 times. Stepping from 5 by 4: at 5 the first bell also rings, so they meet at 5 and every 12 seconds: 5, 17, 29. The answer is 10 + 7 - 3 = 14.

**Why this example?** The meeting seconds do not start at 0, so T / LCM would be wrong.

### Brute force

Check all T seconds. With T = 10^12 that is impossible.

### Optimal

Start with the empty set: every second from 0 with step 1. To add a bell (s, p), move the first common second up to at least s in jumps of the old step, then jump until (first - s) is divisible by p. After p jumps the remainders repeat, so give up: the set never meets. The new step is the LCM, cut at T + 1. Each kept set adds or removes (T - first) / step + 1 seconds.

## Writing The Solution

Read the input, call `ringingSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bells-that-start-at-different-run]]

The time complexity is O(2^k · p), p is the largest period and the extra space is O(2^k).

Common mistake: assuming that two bells meet at the later start. They may meet much later, or never.

**Before adding an overlap, ask whether it exists and where it begins.**
