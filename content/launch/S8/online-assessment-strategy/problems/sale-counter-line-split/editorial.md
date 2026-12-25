## Problem

**Cut the line into at most k blocks of at most m customers and make the slowest counter as fast as possible.**

```text
Input       Output
5 3 2       8
4 2 7 3 5
```

With a limit of 8 the blocks are (4 2), (7), (3 5), which needs 3 counters. With 7 a fourth counter would be needed, so the answer is 8.

## Understand The Problem

- A counter takes neighbours only.
- Both limits count: time and number of people.
- The answer is `-1` only when `k · m < n`.

> **Note:** Fewer than `k` counters are allowed, which is why the check is `used <= k`.

## Coming Up With The Solution

### Example 1: a heavy middle customer

Times `2 2 9 2 2`, `k = 3`, `m = 2`. Limit 9 gives (2 2), (9), (2 2): three counters. Limit 8 is below 9, so the answer is 9.

**Why this example?** One customer alone sets a floor for the answer, which is why the search starts at the largest time.

### Brute force

A table over customers and counters that tries every last block gives the right answer but costs far too much for 100000 customers. Use it to get the small tests first.

### Optimal

If a limit `X` works, every larger one works. Binary search `X`. For each, walk the line once: open a new counter when the next customer would push the time over `X` or the counter already has `m` people.

## Writing The Solution

Read the input, call `finishTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sale-counter-line-split-run]]

The time complexity is O(n log S), S is the sum of all t and the extra space is O(1) extra.

Common mistake: checking the time limit and forgetting the cap `m`, or keeping the sum in `int`.

**When the question is "smallest largest value", search the value and test it greedily.**
