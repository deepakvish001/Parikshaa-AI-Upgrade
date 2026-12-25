## Problem

**For each question, count the late flights and add up their late minutes.**

```text
Input       Output
5 4         4 65
10 0 5 20   3 25
1 25        1 3
2 10        1 7
4 3
5 7
```

In question one, flight 1 is 25 late, flight 2 is 15, flight 3 is 15, flight 4 is 10, and flight 5 gets 0 because the gap before it is 20. That is 4 flights and 65 minutes.

## Understand The Problem

- Spare time only reduces a delay; it never goes below 0.
- Questions are independent, so nothing is updated.
- Totals reach about 10^14, so use 64-bit numbers.

> **Note:** A flight with delay exactly 0 is not late. This decides which binary search you need.

## Coming Up With The Solution

### Example 1: three flights and two spare gaps

Take spare times 3 and 4, and flight 1 late by 6. Flight 1 is 6 late, flight 2 is 3 late, and flight 3 is 0. So 2 flights and 9 minutes.

**Why this example?** The delay dies exactly on a flight, which shows the edge of the search.

### Brute force

Walk forward from flight i until the delay is 0. One walk can touch all 100000 flights, so 100000 questions cost about 10^10 steps.

### Optimal

Let `P[j]` be the spare time before flight j. Flight j is late by `d - (P[j] - P[i])` when that is positive. `P` never decreases, so the late flights form one block. A binary search finds its end. For the total, `k` flights give `k·(d + P[i])` minus the sum of `P` over the block, and a second prefix array gives that sum.

## Writing The Solution

Read the input, call `knockOn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-late-flight-knock-on-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: searching with upper bound, which counts a flight that is exactly on time.

**When a value only shrinks along a line, the answer is a block that binary search can find.**
