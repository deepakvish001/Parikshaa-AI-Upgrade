## Problem

**Among the longest rising displays in bench order, find the cheapest.**

```text
Input         Output
6             4 18
2 5 3 6 4 7
9 4 6 5 1 2
```

Both 2, 3, 4, 7 and 2, 5, 6, 7 have four pots. The first costs 18 and the second 20, so print 4 18.

## Understand The Problem

- Bench order cannot change.
- Sizes must rise strictly.
- Length is decided first; cost only breaks ties among the longest.

> **Note:** The cost can pass 32 bits.

## Coming Up With The Solution

### Example 1: a cheap short display against a longer one

Sizes 1, 4, 2, 3 with costs 1, 1, 9, 9. The display 1, 4 costs 2 but has two pots. The display 1, 2, 3 costs 19 and has three, so it wins.

**Why this example?** It shows that cost never beats length.

### Brute force

Try every set of pots and compare count, then cost. It doubles with every pot.

### Optimal

For each pot the best display ending there is the best display of smaller sizes before it, plus this pot. "Best" means longer, or equally long and cheaper. Store pairs in a Fenwick tree indexed by size. A prefix query gives the best smaller pair, then an update stores the new one.

## Writing The Solution

Read the input, call `bestDisplay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-shelf-of-pots-with-lea-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: tracking only lengths, then adding the costs of one chain found by chance.

**With two goals in order, keep them as one pair and compare pairs.**
