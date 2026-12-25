## Problem

**For each part `l..r`, count the pairs of bobbins inside it that have only strictly shorter bobbins between them.**

```text
Input       Output
5 2         5
4 1 2 4 3   3
1 4
2 5
```

Heights 4 1 2 4 3. In bobbins 1 to 4 the three neighbour pairs count, and also (1,3) and (1,4), because what stands between is shorter than both ends.

## Understand The Problem

- Both ends of a counted pair lie in `l..r`, so everything between them lies there too.
- Whether a pair can be tied does not depend on the question.
- Equal height in between blocks the thread.

> **Note:** So the set of pairs is found once, for the whole row.

## Coming Up With The Solution

### Example 1: a dip between two tall bobbins

Take heights 6 2 3 6. The stack gets 6, then 2. Bobbin 3 pops the 2, so (2,3) is a pair, and it also pairs with the 6 below, (1,3). The last 6 pops the 3, pair (3,4), and pairs with the first 6, (1,4). Together with (1,2) there are 5 pairs.

**Why this example?** It shows pairs from popping and pairs with the bobbin that stays.

### Brute force

For every question try every pair inside the part. Even with a stack for each question it is about 1.5 billion steps.

### Optimal

Walk the row with a stack of falling heights. Every popped bobbin pairs with the new one, and the bobbin left on top pairs with it too. An equal one is then removed. Each step makes at most one pair per pop and one per push, so there are fewer than `2n` pairs. Sort the questions by `l` from large to small. Add to a Fenwick tree the right end of every pair whose left end is at least `l`, and count the ends up to `r`.

## Writing The Solution

Read the input, call `guidePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bobbin-guide-thread-pairs-in-s-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: leaving an equal bobbin below the new one. Later a taller bobbin would be tied through it.

**If only a linear number of pairs can matter, list them first and then count them offline.**
