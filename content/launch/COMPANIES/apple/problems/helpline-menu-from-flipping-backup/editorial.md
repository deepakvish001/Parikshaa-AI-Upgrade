## Problem

**Rebuild the menu from the two lists and print it level by level.**

```text
Input         Output
6             1 2 3 4 5 6
1 2 5 4 3 6
4 2 5 1 3 6
```

The save list starts with 1, which sits fourth in the sideways list, so 4 2 5 are on its left and 3 6 on its right. Level 0 goes left first. Screen 2 is on level 1, so its right side would be saved first.

## Understand The Problem

- Both lists hold the same screens.
- The sideways list never changes its order.
- Only the save list depends on the level.

> **Note:** A usual preorder solution gives a wrong tree here, because half of the levels are written mirrored.

## Coming Up With The Solution

### Example 1: a root with one busy child

Take save list 1 2 4 3 and sideways list 3 2 4 1. Root 1 is last sideways, so everything else is on its left. Screen 2 is on level 1, so its right screen, 4, was saved first and its left screen, 3, after it. The levels are 1, then 2, then 3 4.

**Why this example?** It shows that the same menu has another save list than an ordinary preorder.

### Brute force

Cut both lists recursively and search each root by scanning. A long chain makes this quadratic, billions of steps.

### Optimal

Note every screen's place in the sideways list. A part of the sideways list is a subtree; the next screen of the save list is its top. Its place cuts the part into left and right. On even levels build left first, on odd levels right first, by pushing the other one on a stack before it. Then walk the built tree level by level.

## Writing The Solution

Read the input, call `restoreMenu`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helpline-menu-from-flipping-ba-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the two sides in the usual order on odd levels.

**The inorder gives sizes; the level only decides which part is read first.**
