## Problem

**Find the first entry of Asha's list after which no tree can match both lists.**

```text
Input         Output
6             5
5 3 2 1 6 4
1 2 3 4 5 6
```

Bilal's list is 1 to 6, so 4 must be left of 5. After Asha writes 6, she has moved to the right of 5 and can never go back to 4.

## Understand The Problem

- Asha writes head, left, right.
- Bilal writes left, head, right.
- The lists may disagree, and you need the first moment when this is certain.

> **Note:** A clash can be certain before the wrong well itself appears. It is enough that a well is shut out.

## Coming Up With The Solution

### Example 1: three wells that do fit

Take Asha 3 1 2 and Bilal 2 1 3. Head 3 is last in Bilal's list, so 1 and 2 are on its left. Well 1 comes next as the left child. Well 2 is before 1 in Bilal's list, so it hangs on the left of 1. A tree fits, and the answer is 0.

**Why this example?** It looks odd at first because the numbers go down and up, but only the positions in Bilal's list matter.

### Brute force

For every k, test by recursion whether the first k entries can be placed. Each test costs up to k steps, about n squared in all, which is too slow for 100000 wells.

### Optimal

Write positions in Bilal's list instead of names. A stack holds the wells that still can get a right branch. When a new position is larger than the top, pop; the last popped well is now finished on its left, so every earlier position must already be used. Track the smallest unused position and compare it with this wall.

## Writing The Solution

Read the input, call `firstClash`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-name-that-breaks-two-lis-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: only checking that the new position is after the wall. A skipped well is then noticed too late.

**Going right in a tree closes everything on the left for ever.**
