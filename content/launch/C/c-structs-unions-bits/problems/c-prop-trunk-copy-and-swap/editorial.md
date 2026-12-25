## Problem

**How do you copy a struct that holds a pointer so that the two stay independent?**

```text
Input            Output
2 4              hats 1 2 3 4
hats 1 2 3 4     hats 1 2 3 4
swords 9 9 9 9   capes 7 2 3 4
C 1 2
R 2 capes
W 2 1 7
P 1
```

After the copy, trunk 2 has its own buffer with the letters of `hats`. Writing `capes` there cannot touch trunk 1.

## Understand The Problem

- `label` is a pointer, so the name lives outside the struct.
- `w` is an array inside the struct, so it travels with a struct assignment.
- Renaming writes into the buffer that `label` points at.

> **Note:** `dst` and `src` can be the same trunk, and `strcpy` must not copy a buffer onto itself.

## Coming Up With The Solution

### Example 1: a shared name tag

Trunk A has the label buffer at one place, trunk B at another. If you write `B = A`, B's `label` now holds A's address. Rename B to `masks`, then print A: it also says `masks`. With `strcpy(B.label, A.label)` B keeps its own buffer, and the rename stays inside B.

**Why this example?** the wrong copy looks right until someone changes one of the two.

### Brute force

In a language with lists you would simply make a new list for each copy. In C you must say which bytes are copied.

### Optimal

In `copyKit` stop if both pointers are the same trunk, copy the characters with `strcpy` into `dst->label`, then copy the four weights. In `swapKits` a plain exchange through a temporary `Kit` is safe: each buffer still has exactly one owner, it only changed hands. The functions take pointers because a struct passed by value would be a copy, and changes to it would be lost.

## Writing The Solution

Read the input, call `copyKit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: writing `*dst = *src`, which leaves two trunks sharing one label.

**A struct copy is shallow: follow every pointer member yourself.**
