## Problem

**Find the largest h such that at least h trees gave at least h baskets each.**

```text
Input           Output
7               4
0 1 2 4 5 7 9
```

The trees with 4, 5, 7 and 9 baskets are four trees with at least 4 each. For 5 we would need five trees with 5 or more, but only 5, 7 and 9 qualify.

## Understand The Problem

- The list is already sorted from small to large.
- From index `i` to the end there are `n - i` trees, and each gave at least `baskets[i]`.
- The answer is between 0 and `n`.

> **Note:** Do not sort again and do not read the whole list in your search; the point of the sorted order is to jump.

## Coming Up With The Solution

### Example 1: six trees in a row

Take 0, 2, 2, 3, 8, 8. At index 2 the value is 2 and 4 trees are left: 2 is too small. At index 3 the value is 3 and 3 trees are left: that is enough. The first such index is 3, so the answer is 3.

**Why this example?** The value 3 equals the trees left, which is the exact point where a wrong comparison slips.

### Brute force

Try every h from n downwards and count the good trees for each. With n = 100000 and a small answer this is about 10 billion checks.

### Optimal

While we move right, the values never fall and the count `n - i` always falls. So the test `baskets[i] >= n - i` is false at first and then true for ever. Binary search the first true index `i`. The answer is `n - i`; if no index is true, `i` becomes `n` and the answer is 0. In an interview the follow-up is an unsorted list, where you count values up to n instead.

## Writing The Solution

Read the input, call `hIndex`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-orchard-honour-number-run]]

The time complexity is O(log n) and the extra space is O(1).

Common mistake: using `>` in place of `>=`, or returning the value at the index in place of the count of trees.

**In a sorted list, the h-index is the first place where the value is big enough for the trees left.**
