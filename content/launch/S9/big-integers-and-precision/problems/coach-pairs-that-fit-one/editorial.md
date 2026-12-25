## Problem

**Count the pairs of fractions whose sum is at most 1.**

```text
Input   Output
5       6
1 2
1 3
2 3
3 4
1 5
```

Sorted, the fractions are 1/5, 1/3, 1/2, 2/3, 3/4. The first gives 4 pairs and the second gives 2, so the answer is 6.

## Understand The Problem

- Coach `i` is the fraction `a[i] / b[i]`, between 0 and 1.
- A sum of exactly 1 counts.
- A pair uses two different coaches, even if their fractions look the same.

> **Note:** Two fractions with bottoms near `10^18` can differ by about `10^-36`. No floating type can see that.

## Coming Up With The Solution

### Example 1: four simple coaches

Take 1/4, 1/2, 3/4, 7/8. The ends 1/4 and 7/8 add to more than 1, so 7/8 is dropped. Then 1/4 and 3/4 make exactly 1, so 1/4 fits with both coaches after it up to that end: 2 pairs. Then 1/2 and 3/4 are too much. The answer is 2.

**Why this example?** One walk shows both moves: dropping the fullest coach, and counting many pairs at once.

### Brute force

Test every pair with whole numbers. It is correct, but 20000 coaches make 200 million pairs.

### Optimal

Sort by fraction, comparing `p × s` with `r × q`. Keep a pointer at each end. The test `p/q + r/s ≤ 1` becomes `p × s ≤ (s − r) × q`, with both sides at most `10^36`, which fits in `__int128`. If it holds, the low coach fits with every coach up to the high one, so add `high − low` and move up. If not, the high coach fits with nobody left, so move down. In Java compare with `Math.multiplyHigh`; Python and JavaScript have big integers.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coach-pairs-that-fit-one-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dividing and adding as `double` or `long double`, so sums just above 1 pass.

**Compare fractions by multiplying across, in a type wide enough for the product.**
