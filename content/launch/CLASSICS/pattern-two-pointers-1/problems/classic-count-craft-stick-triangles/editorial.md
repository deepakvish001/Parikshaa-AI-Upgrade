## Problem

**Count the sets of three sticks that form a triangle with some area.**

```text
Input        Output
5            5
13 3 7 5 9
```

Sorted, the lengths are 3 5 7 9 13. With 13 as longest, (5,9) and (7,9) work. With 9, (3,7) and (5,7) work. With 7, only (3,5) works. That gives 5.

## Understand The Problem

- Each stick is used at most once in a triple.
- Two equal sticks are still two choices.
- Three lengths where two add up to the third give a flat shape, which does not count.

> **Note:** After sorting, only one of the three conditions can fail: the two shorter sticks against the longest.

## Coming Up With The Solution

### Example 1: one longest stick, several partners

Take 2 4 5 6 and fix 6. The pair 2 and 5 sums to 7, more than 6. So 4 with 5 works too: two pairs at once. Move the right pointer to 4: 2 plus 4 is 6, not more, so drop 2.

**Why this example?** It shows both moves: adding a block of pairs, and discarding the smallest stick when it cannot help.

### Brute force

Try all triples. With 3000 sticks there are about 4.5 billion of them, too slow.

### Optimal

Sort the lengths. For each `k` as the longest, set `i = 0` and `j = k - 1`. If `a[i] + a[j] > a[k]`, then every stick from `i` to `j - 1` also works with `j`, so add `j - i` and lower `j`. If not, `a[i]` is too short even with the biggest partner left, so raise `i`. Each `k` costs one pass.

## Writing The Solution

Read the input, call `countTriangles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-count-craft-stick-tria-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: using `>=` in the test, which counts flat triangles, or keeping the total in 32 bits.

**Fix the biggest side, then count whole blocks of pairs.**
