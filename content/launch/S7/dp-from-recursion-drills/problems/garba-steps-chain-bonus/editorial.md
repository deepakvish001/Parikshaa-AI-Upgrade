## Problem

**Choose matching step pairs for two dancers to get the highest score with the flow bonus.**

```text
Input   Output
abxcd   8
acdab
5
```

The pairs in order keep the same letters in both routines, and pairs that are side by side in both earn k more.

## Understand The Problem

- A pair needs equal letters.
- The order is kept in both routines.
- The bonus needs the two previous positions, in both strings, to be the previous pair.

> **Note:** State: how far we are in each routine, and whether the last letters are a chosen pair. Transition: skip a step or take a pair. Base case: an empty routine scores 0.

## Coming Up With The Solution

### Example 1: a block against scattered letters

Take a = xyab and b = abxy with k = 4. Matching x and y scores 1 + 1 + 4 = 6. Matching a and b also scores 6. Both blocks cannot be taken, because their order is different in the two strings. So the answer is 6.

**Why this example?** It shows that the order matters and that only one of two good blocks can be kept.

### Brute force

Recurse over both positions and try skipping or pairing. The number of paths grows exponentially.

### Optimal

A plain table of the best score cannot know whether the last pair was at the previous positions, so keep a second table. end[i][j] is the best score when a[i] and b[j] form a pair. It is one more than the best of the prefixes before, or one plus k more than end[i−1][j−1] if that pair exists. best[i][j] is the largest of dropping a letter from either side and end[i][j]. One row of each is enough.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:garba-steps-chain-bonus-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: first finding the longest common subsequence and then adding the bonus to it.

**When a score depends on the previous choice, remember that choice.**
