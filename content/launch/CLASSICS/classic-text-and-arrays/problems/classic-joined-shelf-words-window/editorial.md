## Problem

**Find all starts from which the next k pieces of length L are exactly the codes, in some order.**

```text
Input        Output
inkredinkx   2
2 3          1 4
ink red
```

Position 1 reads ink and red, and position 4 reads red and ink. Both use each code once.

## Understand The Problem

- Every code has the same length L, so the pieces are cut at fixed places.
- A code that appears twice in the list must appear twice in the joined text.
- Good starts may overlap.

> **Note:** Trying all orders of the codes is hopeless; only the counts matter, not the order.

## Coming Up With The Solution

### Example 1: a window that has to shrink

Codes are ab, ab and cd. The strip abababcd is cut into ab, ab, ab, cd. The third ab is one too many, so the first one leaves. Then cd makes three pieces that match, and the start is position 3.

**Why this example?** It shows that a full restart is not needed, only the oldest copy has to go.

### Brute force

At every start cut k pieces, sort them and compare with the sorted codes. This costs about k log k at each of 100000 starts, far too slow when k is large.

### Optimal

Two starts that differ by a multiple of L see the same pieces, so there are only L different cuttings. In each one, slide a window over the pieces and keep a count of every code inside it. If a piece is not a code, the window becomes empty. If a code now appears more often than in the list, remove pieces from the left until it fits. When the window holds exactly k pieces, its left end is a good start. Each piece enters and leaves once, so one cutting is linear. Finally sort the starts. An interviewer may ask next how to compare pieces faster, using hashing or one trie.

## Writing The Solution

Read the input, call `joinedStarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-joined-shelf-words-win-run]]

The time complexity is O(n · L) and the extra space is O(k · L).

Common mistake: treating the codes as a set, or keeping the window after an unknown piece.

**Fixed word length turns the problem into L sliding windows over words.**
