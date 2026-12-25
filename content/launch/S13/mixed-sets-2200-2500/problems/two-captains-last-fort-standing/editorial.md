## Problem

**Find the store of the last fort when A plays for a large one and B for a small one.**

```text
Input   Output
5 3     7
4 1
9 1
2 1
7 1
5 1
A 1
B 2
A 1
```

The forts are 4, 9, 2, 7, 5. Read from the last turn, the lists of results are 9 9 7 7, then 9 7 7, then 7 7, then 7.

## Understand The Problem

- Only the leftmost or the rightmost fort can be given up.
- Whose turn it is depends only on how many forts are left.
- Both captains know all orders from the start.

> **Note:** The numbers in the input are lengths of blocks. There may be billions of forts, so they can not be written out.

## Coming Up With The Solution

### Example 1: the last turn is worth most

Take forts 1, 5, 9. If A plays first and B last, B chooses from the two left forts. A can leave (1, 5) or (5, 9), and B takes 1 or 5, so the result is 5. If B is first and A last, A gets 5 or 9, and B makes it 5.

**Why this example?** Reading from the last turn gives (max or min) of neighbours, then of those results. This is the whole game.

### Brute force

Solve every segment. With `F` forts there are about `F²/2` segments, and `F` can be 30 billion.

### Optimal

Fix a value `x` and write 1 for forts with at least `x` sacks. Read the turns backwards. A turn of A replaces each pair of neighbours by its maximum: groups of ones grow by one and groups of zeros shrink by one. A turn of B does the opposite. So a group of zeros of size `s` vanishes when A leads by `s` turns. Then its two neighbours join, and the size of the new group is the sum of all three, measured with the same shift. Heaps give the vanishing groups. At the end look which group covers the first place. Binary search finds the largest good `x`.

## Writing The Solution

Read the input, call `lastStore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-captains-last-fort-standin-run]]

The time complexity is O((m + k) log m · log m) and the extra space is O(m + k).

Common mistake: reading the turns from the first to the last. The shortest segments belong to the last turns.

**When the turn depends only on the length, solve all segments of one length at once.**
