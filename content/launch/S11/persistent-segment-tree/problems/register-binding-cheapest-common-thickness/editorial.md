## Problem

**For each range and price pair, find the cheapest common page count and its cost.**

```text
Input       Output
5 4         4 12
4 1 7 3 9   3 17
1 5 1 1     7 10
1 5 3 1     1 6
2 4 1 4
1 2 2 2
```

In the second question adding is dear, so the target drops to 3: adding 2 pages to the 1 costs 6 and cutting from 4, 7 and 9 costs 11.

## Understand The Problem

- Each question stands alone.
- `u` is paid per added page and `d` per cut page.
- Among equally cheap targets the smallest one is wanted.

> **Note:** The average is not the answer, and the median is right only when the two prices are equal.

## Coming Up With The Solution

### Example 1: one dear price

Take pages 2, 6, 10 with u = 1 and d = 3. The rank is ceil(3 · 3 / 4) = 3, so T = 10. Adding costs 8 + 4 = 12. With T = 6 the cost would be 4 + 12 = 16.

**Why this example?** A high cutting price pushes the target up to the largest value.

### Brute force

Try every thickness of the set as T and add up the cost. One question on 40000 registers can need 1.6 billion steps.

### Optimal

Raise T by 1. Every register with at most T pages costs u more, and every other one costs d less. With c such registers the change is `u·c - d·(len - c)`. It is not negative exactly when `c >= d·len/(u+d)`. So the smallest best T is the k-th smallest value with `k = ceil(d·len/(u+d))`. Keep one version of a segment tree over page counts for every prefix, storing count and sum. The difference of versions r and l-1 describes the range. Descend to rank k, adding up the count and sum of the left parts you skip. The cost follows from them.

## Writing The Solution

Read the input, call `bestThickness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:register-binding-cheapest-comm-run]]

The time complexity is O((n + q) log V), V = 10^6 and the extra space is O(n log V).

Common mistake: using the median for every question.

**Two prices move the answer from the median to another quantile.**
