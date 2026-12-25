## Problem

**Count the ways to cut the line so that each flight has its largest value at the front or at the back.**

```text
Input   Output
3       4
2 1 3
```

For 2, 1, 3 there are four cut sets and all flights are allowed in each, so the answer is 4.

## Understand The Problem

- Equal hours are fine: an end only needs to be at least as large as the rest.
- A flight of one cadet counts from both ends but is one flight.
- The count is taken modulo `10^9 + 7`.

> **Note:** Think about the last flight only; everything before it is a smaller problem of the same kind.

## Coming Up With The Solution

### Example 1: a middle that is too tall

Take 2, 4, 3. Call ways(r) the answer for the first r cadets, with ways(0) = 1. ways(1) = 1. For two cadets both starts work, so ways(2) = 2. For three, the flight 2, 4, 3 fails because 4 is in the middle. The flight 4, 3 works from the front, and 3 alone works. So ways(3) = ways(1) + ways(2) = 3.

**Why this example?** It shows that one start can be refused while a later start is fine.

### Brute force

Try all 2^(n-1) cut sets and check each flight. Even the simple DP that tries every start needs about 3 billion steps.

### Optimal

ways(r) adds ways(l - 1) over the allowed starts l. Front leaders are the starts with no larger value up to r: a stack that only loses smaller values, with a running sum. Back leaders are all starts after the last value larger than a[r]: a prefix sum, found by a binary search in the same stack. A start can be both only when its value equals a[r]; those sit on top of the stack, so store their running sum and subtract it once.

## Writing The Solution

Read the input, call `countSplits`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flights-led-from-front-or-back-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting flights with both ends largest twice, or popping equal values from the stack.

**Split an either-or condition into two sets you can keep, and subtract the overlap.**
