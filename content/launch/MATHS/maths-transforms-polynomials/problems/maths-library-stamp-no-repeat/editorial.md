## Problem

**Count, for every XOR stamp, the lists of `k` books with no book twice in a row.**

```text
Input   Output
2 3 2   0 2 2 2
0 1 3
```

The 6 ordered pairs of different books give the stamps 1, 2 and 3 twice each, and never 0.

## Understand The Problem

- `code` has one entry a book, so equal codes still mean different books.
- The answer has one count for each of the `2^m` stamps.
- Only neighbouring days must differ; a book may return later.

> **Note:** A XOR transform of an array gives, for each index s, the sum of its values with sign -1 when s AND position has an odd number of ones. It turns XOR of picks into a product.

## Coming Up With The Solution

### Example 1: two books and three days

Take codes 2 and 3 and three days. The lists alternate, so the stamps are 2 XOR 3 XOR 2 = 3 and 3 XOR 2 XOR 3 = 2. Stamps 2 and 3 get one list each.

**Why this example?** It shows that the rule removes most lists, so a plain power of the transform would be wrong.

### Brute force

Keep the number of lists for each last book and stamp, day by day. With 100000 books and 10^9 days this can never finish.

### Optimal

Fix a transform index; each book is +1 or -1 and f is the sum. Put any book after a list and remove the case where it repeats the last one, which has sign squared 1. This gives T(j) = f·T(j-1) - (n-1)·T(j-2) with T(1) = f and T(2) = f² - n. Find term k by doubling, once for each different f, then transform back and divide by `2^m`.

## Writing The Solution

Read the input, call `stampCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-library-stamp-no-repeat-run]]

The time complexity is O(n + m · 2^m + 2^m · log k) and the extra space is O(2^m).

Common mistake: raising f to the power k, or multiplying by f - 1 for each later day. The sign of the excluded book depends on which book was last.

**A rule about neighbours turns the power in the transform into a short recurrence.**
