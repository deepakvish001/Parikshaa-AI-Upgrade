## Problem

**Count the sequences of arrivals and calls that stay between 0 and c and visit both 0 and c.**

```text
Input     Output
2 1 2 2   2
```

With 2 places and 1 animal at the start, four orders of 2 arrivals and 2 calls stay valid. Only two of them reach both an empty and a full room.

## Understand The Problem

- The room size is a walk that goes up on `IN` and down on `OUT`, and always ends at `s + a - d`.
- A morning is fixed by its words, so each walk is counted once.
- If the end is outside the room, the answer is 0.

> **Note:** The start counts, so with `s = 0` the walk has already visited the empty room.

## Coming Up With The Solution

### Example 1: a room of two from an empty start

Take c = 2, s = 0, a = 2, d = 2. The valid mornings are IN IN OUT OUT and IN OUT IN OUT. Only the first reaches 2. By the formula: walks in 0..2 are 2, walks in 0..1 are 1, and no walk stays in 1..2 because it starts at 0. So the answer is 2 - 1 = 1.

**Why this example?** The walk starts on one wall, so two of the four strips give nothing and the subtraction is easy to see.

### Brute force

Keep the number of ways for every room size and both flags, event by event. With a million events and a large room this is about 10^12 steps.

### Optimal

Let P(lo, hi) count walks that stay in [lo, hi]. By inclusion-exclusion the answer is P(0,c) - P(1,c) - P(0,c-1) + P(1,c-1). To get P, shift the strip to 0..w and reflect walks at the levels -1 and w+1 again and again. This leaves the sum of C(a+d, u) over all u equal to a modulo w+2, minus the same sum for u equal to d-1-(s-lo) modulo w+2. One strip costs (a+d)/(w+2) terms.

## Writing The Solution

Read the input, call `countMornings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:vet-waiting-room-empty-and-ful-run]]

The time complexity is O(a + d) and the extra space is O(a + d).

Common mistake: reflecting only once at each wall. A walk can hit the top, then the bottom, then the top again.

**Turn "must touch" into "must avoid" first, then reflection counts each strip.**
