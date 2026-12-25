## Problem

**Count the other filming orders that build the same rack, modulo `1000000007`.**

```text
Input       Output
5           5
3 1 5 2 4
```

Scene 3 is first in every such order. Behind it, the left pair 1, 2 keeps its order and so does the right pair 5, 4. We choose 2 of 4 places for the left pair, which gives 6 orders, so 5 others.

## Understand The Problem

- Smaller numbers go left, larger go right.
- A clip must be filed before every clip under it.
- The given order itself is not counted.

> **Note:** Clips on different sides never compare with each other after the top, so their relative order is free.

## Coming Up With The Solution

### Example 1: one clip with a small branch on each side

Take the order 4, 2, 6, 1, 3. Under clip 2 sit 1 and 3, which can swap, so that side has 2 orders and 3 clips. The right side is just 6. Mixing 3 and 1 clips gives C(4, 3) = 4 ways. Total 2 × 1 × 4 = 8, so the answer is 7.

**Why this example?** The left side has its own choices, so you see that inner counts must be multiplied in too.

### Brute force

Try all orders, build each rack and compare. This works only for about 8 clips, because 100000 clips have far more orders than anyone can list.

### Optimal

For each clip, multiply the counts of its two sides by C(a+b, a). Building the rack by walking down can cost n squared, so find parents backwards. Keep a linked list of all numbers, and remove clips from latest to earliest. The parent of the removed clip is the neighbour in the list that was filmed later. All its children were removed before it, so its count is complete and can be joined into the parent. Precompute factorials and their inverses with Fermat's theorem.

## Writing The Solution

Read the input, call `otherOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-film-set-same-rack-ord-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: multiplying three large values before taking the remainder.

**Parents first, sides mixed freely: count the mixes with binomials.**
