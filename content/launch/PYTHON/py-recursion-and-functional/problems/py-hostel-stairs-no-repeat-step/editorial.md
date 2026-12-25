## Problem

**How many jump lists add up to n when no two jumps next to each other are equal?**

```text
Input   Output
2 2     2
1 2     1
3 1
```

With sizes 1 and 2, three steps can be made as 1 + 2 or 2 + 1. The list 1 + 1 + 1 repeats a size, so it is not allowed.

## Understand The Problem

- Order matters, so `2 3` and `3 2` are two ways.
- The same dict stays alive between questions, so later questions are almost free.

> **Note:** the previous jump changes which jumps are allowed next.

## Coming Up With The Solution

### Example 1: the same height with a different last jump

Take sizes 1 and 2 and height 2. With `last = 0` both jumps are free: jumping 2 finishes, and jumping 1 leaves one step, where 1 is now forbidden and 2 is too big. So there is 1 way. With `last = 2` only the jump of 1 is left, then nothing fits: 0 ways. With `last = 1` the jump of 2 works: 1 way.

**Why this example?** one height has different answers, so the height alone cannot be the key.

### Brute force

Plain recursion without memory tries every jump list again. The number of calls grows about three times with every few steps, and at height 300 it would never finish.

### Optimal

A question is fully described by `(n, last)`. There are at most 301 heights and 5 values of `last`, so only about 1500 different questions exist. Look up the pair in `memo`; if it is missing, add the answers for every allowed jump, take the remainder and store it. The recursion is at most 300 calls deep, well inside Python's limit.

## Writing The Solution

Read the input, call `ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(300 * k * k + q) and the extra space is O(300 * k).

Common mistake: using `n` alone as the key; the answers get mixed between different last jumps and only some inputs show it.

**Make the key from everything the answer depends on.**
