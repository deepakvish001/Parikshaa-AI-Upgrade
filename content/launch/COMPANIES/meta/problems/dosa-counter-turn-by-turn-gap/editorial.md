## Problem

**Count the shifts whose turn-by-turn gap is D, and find the longest.**

```text
Input       Output
5 6         2 4
5 2 4 1 3
```

With signs + - + - + the running totals are 5, 3, 7, 6, 9. The match at order 4 starts at the first order, and the match at order 5 starts at the third.

## Understand The Problem

- Meena always takes the first order of a shift, so the signs restart with every shift.
- `D` is signed: a gap of `-D` is not a match.
- Both the number of shifts and the longest length are printed.

> **Note:** A plain prefix sum of signed values works only for shifts starting at odd places.

## Coming Up With The Solution

### Example 1: the flipped start

Orders 1, 6, 2 with D = 4. The fixed signs give +1, -6, +2. The shift 6 2 has fixed sum -4, but inside the shift the signs are +6, -2, so its gap is 4.

**Why this example?** It shows that an even start flips the whole sum.

### Brute force

Try every start and extend to the right. With 100000 orders that is about 5 billion steps.

### Optimal

Let `P[r]` be the sum with signs + - + - over the whole list. A shift after `s` orders has gap `P[r] - P[s]` if `s` is even, and `P[s] - P[r]` if `s` is odd. So look up `P[r] - D` among even `s` and `P[r] + D` among odd `s`. Store for each sum its count and its first place. Use 64-bit numbers.

## Writing The Solution

Read the input, call `fairShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dosa-counter-turn-by-turn-gap-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using one map and looking only for `P[r] - D`.

**When the sign depends on the start, keep one map for each kind of start.**
