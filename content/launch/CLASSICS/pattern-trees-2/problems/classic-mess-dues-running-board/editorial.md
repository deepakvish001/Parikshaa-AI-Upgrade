## Problem

**Give every record the sum of all keys that are not smaller than its own.**

```text
Input     Output
4         21 23 9 16
5 2 9 7
2 3
0 0
4 0
0 0
```

From large to small the keys are 9, 7, 5 and 2, and the sums so far are 9, 16, 21 and 23. Each record takes the sum at its own key.

## Understand The Problem

- `left[i]` holds smaller keys and `right[i]` holds larger ones, at every depth.
- Its own key is part of the sum.
- Keys can be negative, so the sums can go down as well as up.

> **Note:** The sum can reach about 4 · 10^10, which does not fit in 32 bits.

## Coming Up With The Solution

### Example 1: a small tree of three records

Take 12 at the top, 8 on the left and 15 on the right. Go right first: 15 is added, total 15. Come to the top: total 27. Go left: total 35. The new values are 27, 35, 15.

**Why this example?** The top record got 15 only because the right part was done before it.

### Brute force

For every record, scan all keys and add those that are not smaller. With 40000 records this is 1.6 billion comparisons, too slow.

### Optimal

In a search tree, the walk "right part, record, left part" meets keys from the largest down. Keep one total, add the key of each record you meet, and write the total into it. The tree may be a long chain, so keep the waiting records in your own stack: push while going right, pop one, add it, then move to its left.

## Writing The Solution

Read the input, call `greaterSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-dues-running-boar-run]]

The time complexity is O(n) and the extra space is O(h), h is the height of the tree.

Common mistake: adding only the right part of each record. A left child also needs the keys of its parent and of what is above.

**Right first in a search tree means largest first.**
