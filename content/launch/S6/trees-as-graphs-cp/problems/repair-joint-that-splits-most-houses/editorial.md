## Problem

**Find the joint whose removal separates the most pairs of homes.**

```text
Input         Output
6             2 7
1 0 1 1 1 1
1 2
2 3
2 4
4 5
4 6
```

Removing joint 2 leaves pieces with 1, 1 and 3 homes out of 5. All pairs are 10, pairs kept are 3, so 7 are separated.

## Understand The Problem

- Only pairs of homes count, and never pairs that include the switched-off joint.
- Removing a joint gives one piece for each neighbour.
- If nothing is ever separated, the answer is `1 0`.

> **Note:** The piece above a joint is everything outside its subtree.

## Coming Up With The Solution

### Example 1: a junction with three arms

Take a junction with three arms, each ending in one home. Removing the junction leaves three single homes. There are 3 pairs and none is kept, so 3 pairs separate. Removing a home separates nothing.

**Why this example?** It shows that the best joint need not be a home.

### Brute force

Remove each joint in turn, flood each remaining piece and count. That is about n squared steps, over a billion for 40000 joints.

### Optimal

Count homes in every subtree with a reverse breadth-first pass. For joint `x`, let `left` be the homes other than `x`, and `upper` the homes outside its subtree. Separated pairs are `C(left,2) - C(upper,2)` minus the sum of `C(h,2)` over children. Carry that sum up as you go.

## Writing The Solution

Read the input, call `worstJoint`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-joint-that-splits-most-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using 32-bit numbers, or including pairs with the removed home.

**Count all pairs, then take away the pairs that survive.**
