## Problem

**Count the pairs of poles whose two heights together reach the tallest pole between them.**

```text
Input       Output
5           9
4 1 3 7 5
```

There are 10 pairs, and only the pair of poles 2 and 5 fails, so 9.

## Understand The Problem

- The tallest pole is taken over the whole stretch, ends included.
- A pair with an end at the tallest pole always works, since heights are not negative.

> **Note:** The condition depends on the maximum, so group the pairs by where the maximum is.

## Coming Up With The Solution

### Example 1: one tall pole in the middle

Take 2, 6, 4, 1 and the tallest 6. Left part is 2, right part is 4, 1. For the 2 we need 4 or more, so only the 4 counts.

**Why this example?** It shows the search for a needed height on the other side.

### Brute force

Check every pair. With 50000 poles that is about 1.25 billion pairs.

### Optimal

Let `m` be the leftmost tallest pole of a part. Its part reaches left to the previous pole at least as tall and right to the next strictly taller one. Pairs that use `m` all work. For the others, walk the shorter side only, and for each pole `x` count on the longer side the heights of at least `M - h[x]`. Sorted blocks of length `2^k` answer that count. A pole on the shorter side is walked at most about 16 times, because its part at least doubles each time.

## Writing The Solution

Read the input, call `wirePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pole-pairs-that-can-carry-a-wi-run]]

The time complexity is O(n log^3 n) and the extra space is O(n log n).

Common mistake: letting two equal tallest poles both own a pair, which counts it twice.

**Split at the maximum and pay only for the smaller side.**
