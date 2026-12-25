## Problem

**Count runs of days that start at a strict lowest value and finish at a strict highest one.**

```text
Input     Output
4         3
2 5 3 6
```

In 2 5 3 6 the pairs 2 5 and 3 6 work, and so does the whole run, since 2 is below all others and 6 is above all. The other runs break one rule.

## Understand The Problem

- A stretch has at least two days.
- Both comparisons are strict, so ties spoil a stretch.
- The answer can be about 5 billion, so use a 64-bit type.

> **Note:** The two rules look at different things, so they can be handled by two separate stacks.

## Coming Up With The Solution

### Example 1: a peak that blocks old starts

Take 1 7 2 3. For the last value 3, the nearest earlier value that is at least 3 is the 7. So only starts after it count, which is the 2. For the last value 7 the start 1 counts.

**Why this example?** The early 1 is small enough but the 7 in between blocks it for the later days.

### Brute force

Start at each day and walk forward until a day is not above the start, counting new maximums. On rising data this is about 5 billion steps.

### Optimal

Go through the days as the last day j. The high stack keeps decreasing values; after popping smaller ones its top is the nearest day that is not smaller, and starts must be later. The low stack keeps increasing values, and its members are exactly the days smaller than everything after them. Binary search this stack for the limit and count what lies beyond, leaving out j itself.

## Writing The Solution

Read the input, call `cleanRises`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-clean-rise-stretches-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: popping equal values from the high stack, which accepts a tie at the top.

**Two monotonic stacks can each enforce one end of a stretch.**
