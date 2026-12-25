## Problem

**For each k, count the transformers that hold a surge after k minutes.**

```text
Input                 Output
7 3                   7
2 3 4 3 3 6 1         4
0                     3
2
1000000000000000000
```

The longest chains ending outside the loops have lengths 0 (at 7 and at 5), 1 (at 1) and 2 (at 2). Loops hold 3 transformers. So k = 0 gives 7, k = 2 gives 3 + 1 = 4, and a huge k gives 3.

## Understand The Problem

- `to[i]` is the only place a surge on `i` can go.
- Two surges that meet stay together, so we count places, not surges.
- `k` may be 0, and then all `n` transformers hold a surge.

> **Note:** After at most n minutes the set of places stops changing, so any larger k behaves like n.

## Coming Up With The Solution

### Example 1: a chain with a short side branch

Take to = 1, 1, 2, 3, 1. Transformer 1 loops on itself. The chains ending at 4, 3, 2 and 5 have lengths 0, 1, 2 and 0. At k = 1 the answer is 1 plus the two chains of length at least 1, so 3. At k = 2 it is 2.

**Why this example?** A side branch with a short chain disappears first, which shows that each transformer has its own expiry time.

### Brute force

Move the whole set of surges one minute at a time. This needs up to n steps of size n for every question, far too slow for 25000 questions.

### Optimal

A surge is on transformer v at minute k exactly when some path of k lines ends at v. A loop transformer can go round as long as needed, so it always qualifies. Any other transformer has no path back to itself, so its longest incoming chain is finite. Remove transformers with no remaining incoming line one by one, giving each parent the longest chain seen so far plus one. Loop transformers are never removed. Count the removed ones by chain length and take suffix sums. Each question is then one lookup.

## Writing The Solution

Read the input, call `liveTransformers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:transformers-still-holding-a-s-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: fixing the length from the first chain that arrives instead of the longest one.

**A node outside every cycle has an expiry time: its longest incoming chain.**
