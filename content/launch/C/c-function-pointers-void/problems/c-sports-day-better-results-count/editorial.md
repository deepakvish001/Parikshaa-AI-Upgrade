## Problem

**How many sorted results are better than a given one, and how many equal it, for any order given as a comparator?**

```text
Input         Output
3 3 2         1 1
12 0          1 1
10 1
15 0
300 450 410
1 12 0
2 410
```

In the race the order is (10, 1), (12, 0), (15, 0): one result is before (12, 0) and one equals it.

## Understand The Problem

- `edge` knows neither the type nor the order; it gets the element size and a comparator.
- Better results are a block at the start, equal ones follow them.
- Both numbers come from two counts.

> **Note:** the answer of `edge` can be `n` itself.

## Coming Up With The Solution

### Example 1: a block of equal results

Jumps sorted longer first are 500, 400, 400, 400, 300 and the key is 400. With `past = 0` only 500 counts, so the answer is 1. With `past = 1` the three 400s count too, so the answer is 4. Better is 1, equal is 4 - 1 = 3.

**Why this example?** two searches give both numbers without touching the elements between.

### Brute force

Count by reading every result for every query, about 900 million comparisons. Finding one equal element with `bsearch` and walking outwards is no better when thousands of results are equal.

### Optimal

Keep `lo = 0` and `hi = n`. At the middle, compute the element address by bytes and call `cmp(element, key)`. If it is negative, or zero with `past`, move `lo` to `mid + 1`, otherwise `hi` to `mid`. When they meet, `lo` is the count. Each query needs about 30 comparisons.

## Writing The Solution

Read the input, call `edge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m + q) log n) and the extra space is O(n + m).

Common mistake: walking from a bsearch hit, which is slow on ties, or starting `hi` at `n - 1`.

**For a block of equals, search for its two edges.**
