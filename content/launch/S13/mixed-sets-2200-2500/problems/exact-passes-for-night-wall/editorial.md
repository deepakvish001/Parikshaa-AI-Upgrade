## Problem

**Choose exactly k sentries so that every hour is watched and the total pay is the least.**

```text
Input   Output
6 4 2   4
1 4 2
4 6 2
1 6 5
2 5 1
```

Exactly 2 passes must be used. Sentries 1 and 2 cover all hours for 4. Every other pair that covers has sentry 3 and costs at least 6.

## Understand The Problem

- Shifts may overlap, and useless sentries are allowed.
- A shift that starts right after another one ends leaves no gap.
- The answer is `-1` when some hour can not be watched, or when even the best cover needs more than `k`.

> **Note:** For each number of sentries let `f` be the least pay. Shifts are intervals, so `f` is convex: each next sentry saves less or costs more.

## Coming Up With The Solution

### Example 1: the cheapest cover is not part of the best choice

Take 6 hours, one shift 1-6 for 4, and shifts 1-2, 3-4, 5-6 for 2 each. With one sentry the pay is 4. With three, the short shifts cost 6, and the long one with two short ones costs 8.

**Why this example?** Adding cheap sentries to the cheapest cover gives 8, but 6 is right.

### Brute force

Try all choices of `k` out of `m` sentries. Already 40 sentries give billions of choices.

### Optimal

Add the same fee to every pay and forget `k`. A larger fee never leads to more sentries. Binary search the smallest fee at which the cheapest choice, with the fewest sentries on ties, uses at most `k`. The answer is its cost minus `k` times the fee. For one fee, first take every sentry with a negative price: he helps even when he is useless. His price is then 0 in the cover. Go through the shifts by first hour. A heap gives the cheapest chain that reaches the hour before, and chains that end too early leave the heap.

## Writing The Solution

Read the input, call `leastPay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exact-passes-for-night-wall-run]]

The time complexity is O(m log m · log(m · P)), P is the largest pay and the extra space is O(m).

Common mistake: allowing only fees of 0 or more. That solves "at most k", not "exactly k".

**When the best cost is convex in the number of items, a fee per item replaces the count.**
