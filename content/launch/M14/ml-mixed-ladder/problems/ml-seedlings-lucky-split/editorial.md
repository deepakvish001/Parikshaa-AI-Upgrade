## Problem

**Among all ways to put the same plants into the two beds, count those with a gap as large as the real one.**

```text
Input   Output
2       1 0.100000
2 3     6 1.000000
7 8
3 4 5
2 2
1 4
4 1
```

The gap is 3.5 and none of the other 9 pairs reaches it, so the share is 1 in 10.

## Understand The Problem

- Beds keep their sizes; only the plants change places.
- Both directions count, and so does the real split.
- Plants of equal height are counted separately.

> **Note:** A small share says luck seldom does this. It is not the chance that the compost is useless.

## Coming Up With The Solution

### Example 1: beds of 1 and 3 plants

Bed 1 holds 6, bed 2 holds 1, 2, 3. The total is 12, so with sum s in bed 1 the gap times 3 is the distance between 4s and 12. The real one is 12. For 1, 2 and 3 we get 8, 4 and 0. The count is 1 of 4, the share 0.25.

**Why this example?** One sum decides the gap, and whole numbers are enough.

### Brute force

Form every split. With 30 plants in each bed there are more than 10^17 of them.

### Optimal

The gap depends only on the sum of one bed, and that is a whole number up to 12000. Keep a table of ways: plants chosen against sum. Each new plant of height h adds the row above, moved by h places. At the end add the ways of all sums whose gap is large enough. Multiplying the gap by both sizes keeps the comparison exact.

## Writing The Solution

Read the input, call `lucky_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N * k * S) and the extra space is O(k * S).

Common mistake: Comparing averages with decimals. A gap that should be equal comes out a hair smaller and a whole block of splits disappears.

**When many cases give the same sum, count sums and not cases.**
