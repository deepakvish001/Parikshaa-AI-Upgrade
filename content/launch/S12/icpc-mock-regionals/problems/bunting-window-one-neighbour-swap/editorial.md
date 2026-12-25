## Problem

**Count the pieces of s that are p, or become p with one swap of neighbouring letters.**

```text
Input    Output
rbgbrg   2
brg
```

In the first sample only the pieces at the start and at the end work, so the answer is 2.

## Understand The Problem

- A piece has exactly as many flags as p.
- The two swapped flags must be neighbours.
- A start is counted once.

> **Note:** The swap is inside the piece. Flags outside it cannot help.

## Coming Up With The Solution

### Example 1: a swap in the middle and a far swap

Take p = "lamp". The piece "lmap" differs first at its second flag. The next two letters are m and a, which are a and m of p turned round, and the last letter agrees, so it works. The piece "paml" differs at both ends, which are not neighbours, so it fails.

**Why this example?** It shows that only the first difference decides where the swap can be.

### Brute force

For every start, compare with p and with each word made by one swap. The cost grows with |s| times |p| squared.

### Optimal

Let a be the number of equal letters from the left and b from the right. If a is the whole length, the piece is equal. Otherwise the swap must start at position a, because an earlier swap would break equal letters unless they are the same, and then it changes nothing. So check that the two letters are crossed and that b covers the remaining m-a-2 places. The Z-function on p, a separator and s gives every a at once. The same on the reversed words gives every b.

## Writing The Solution

Read the input, call `countPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bunting-window-one-neighbour-s-run]]

The time complexity is O(|s| + |p|) and the extra space is O(|s| + |p|).

Common mistake: Allowing a swap of any two places, or not checking the letters after the swapped pair.

**When one small change is allowed, match from both ends and look only at the gap.**
