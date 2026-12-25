## Problem

**For each order, count the bicycles in its part whose tag is not close to any other tag there.**

```text
Input     Output
4 3 1     2 2 3
5 9 6 2
1 4
1 2
2 4
```

In the first order, positions 1 to 4, the tags 5 and 6 confuse each other, and the others are clear.

## Understand The Problem

- Confusable means a difference of at most `d`, including equal tags.
- Only bicycles inside the part count.

> **Note:** Orders can be answered in any order, since nothing changes.

## Coming Up With The Solution

### Example 1: two equal tags around a different one

Tags 4, 9, 4 with d = 0. Bicycle 1 has its nearest twin at position 3, so it is clear when r is below 3. Bicycle 3 is clear when l is above 1. Bicycle 2 is clear in every part that holds it.

**Why this example?** It shows that each bicycle has its own set of good (l, r) pairs.

### Brute force

Compare all pairs in every part. Even one pass over each part is about 10^9 steps for 40000 orders.

### Optimal

Keep, over tag values, the last position of each value in a max tree; asking the values from a_i - d to a_i + d gives the nearest confusable position L on the left. Do the same from the right for R. Bicycle i is clear exactly for L < l <= i and i <= r < R. That is a rectangle. Go through l from left to right: at l = L + 1 add 1 to all r in [i, R - 1], at l = i + 1 take it away. An order with this l reads the value at its r from a Fenwick tree.

## Writing The Solution

Read the input, call `clearTags`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:rack-tags-easy-to-tell-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: checking only the neighbour in sorted tag order, when the nearest position is what matters.

**Count the queries a single element serves, not the elements a query holds.**
