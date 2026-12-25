## Problem

**For two plates, find the first position where their texts differ, or say they are equal.**

```text
Input   Output
5 3     2
C ab    4
C a     0
G 1 2
G 2 1
G 3 4
3 4
3 5
5 5
```

`aba` and `aab` share only `a`, so they differ at position 2. `aba` is fully inside the start of `abaaab`, so the answer is its length plus 1.

## Understand The Problem

- A glued plate's text is the two earlier texts one after the other.
- Lengths reach `10^18`, so no text can be built.
- Two plates made differently can still have the same text.

> **Note:** Use 64-bit for lengths and answers.

## Coming Up With The Solution

### Example 1: a short glued pair

Let plate 1 be `ca`, plate 2 be `t`, plate 3 be 1 then 2, and plate 4 be 1 then 1. Their texts are `cat` and `caca`. The shorter has 3 letters. The first 2 letters agree and the first 3 do not, so the answer is 3.

**Why this example?** It shows that only hashes of beginnings are needed, never the whole text.

### Brute force

Build both texts and walk along them. One text of `10^18` letters does not fit in any memory.

### Optimal

Keep for each plate its length, its hash and the base raised to its length. For a glued plate all three follow from the two parts. For the hash of the first `k` letters, start at the plate. If `k` fits in the left part, move left. Otherwise add the whole left part, reduce `k`, and move right. At a cast word use its prefix hash. The first `mid` letters of two plates are equal when these hashes are equal. Binary search the largest such `mid`; the answer is one more. Check equal length and equal hash first, and print 0.

## Writing The Solution

Read the input, call `firstDifferences`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glued-printing-plates-first-di-run]]

The time complexity is O(q · m · 60) and the extra space is O(m + total word length).

Common mistake: hashing with overflow at `2^64`. Glued plates can build the exact strings that collide there.

**A hash can be glued like the text itself, so you never need the text.**
