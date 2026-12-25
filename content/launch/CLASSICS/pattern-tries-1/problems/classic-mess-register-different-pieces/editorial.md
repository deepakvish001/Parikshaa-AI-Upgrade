## Problem

**Count the different non-empty pieces of the string.**

```text
Input   Output
aaab    7
```

From `aaab` we get `a`, `aa`, `aaa`, `aaab`, then `aab`, `ab` and `b`. That is 7. Every other piece is one of these again.

## Understand The Problem

- A piece is unbroken: you cannot skip letters.
- Equal spelling means the same piece, wherever it starts.
- The answer is at most `n(n + 1) / 2`, which is 500500 here, so a 32-bit integer is enough.

> **Note:** With all letters different the answer is exactly this largest value.

## Coming Up With The Solution

### Example 1: a string with one repeated letter

Take `aba`. The suffixes are `aba`, `ba` and `a`. Insert `aba`: three new nodes, for `a`, `ab` and `aba`. Insert `ba`: two new nodes, for `b` and `ba`. Insert `a`: the path is already there, so no new node. The answer is 5.

**Why this example?** The last suffix adds nothing, and this is how a repeated piece is counted once.

### Brute force

Cut out all pieces and keep them in a set. There are 500500 pieces with about 170 million letters in all, so copying and storing them costs `O(n³)`.

### Optimal

Every piece is the beginning of exactly the suffixes that start where it occurs. So put all suffixes into a trie. A node is one path from the root, that is, one string. Equal pieces walk the same path, so each different piece has one node. Count the nodes made, without the root. Each letter of each suffix costs one step, `O(n²)` in all.

## Writing The Solution

Read the input, call `countPieces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-register-differen-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: keeping the pieces in a list and searching it for every new one. It gives right answers on small inputs and is hopeless for 1000 letters.

**Different substrings are the same as nodes in the trie of all suffixes.**
