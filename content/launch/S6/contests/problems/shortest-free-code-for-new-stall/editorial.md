## Problem

**Find the shortest code, first in dictionary order, that clashes with no code in use.**

```text
Input   Output
5 3     bab
a
baa
c
bb
bcc
```

`a` and `c` are whole codes, so nothing may start with them. No string of length 2 under `b` is free, and the first free one of length 3 is `bab`.

## Understand The Problem

- A clash works both ways: the new code may not extend a used code, and may not be a beginning of one.
- Used codes may clash among themselves.
- When every branch is closed, the answer is `-`.

> **Note:** The shortest code wins first. Dictionary order is used only between codes of the same length.

## Coming Up With The Solution

### Example 1: an uneven set of codes

Take letters `a`, `b` and codes `a`, `baa`, `bb`. Length 1: `a` is used and `b` leads on. Length 2: `ba` leads on to `baa`, and `bb` is used. Length 3: `baa` is used, and `bab` is free.

**Why this example?** The free place is found only after two levels are fully closed or partly used.

### Brute force

Make all strings by length and compare each with every code. The number of strings grows very fast, and each needs up to 100000 comparisons.

### Optimal

Build a trie of the used codes and mark the nodes where a code ends. A string is free exactly when its path leaves the trie at the last letter and passes no marked node before. So search the trie breadth first, trying letters in order. Skip marked children. The first child that does not exist gives the answer, because lengths are visited in order, and inside one length in dictionary order. If the queue becomes empty, every path is closed.

## Writing The Solution

Read the input, call `freeCode`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-free-code-for-new-sta-run]]

The time complexity is O(S · k), S is the total length and the extra space is O(S · k).

Common mistake: searching depth first. It finds the first gap in dictionary order, which can be much longer than a gap elsewhere.

**A free code is a missing child in the trie, and level order finds the nearest one.**
