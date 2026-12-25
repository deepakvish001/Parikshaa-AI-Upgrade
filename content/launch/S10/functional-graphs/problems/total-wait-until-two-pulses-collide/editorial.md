## Problem

**Over all pairs of starts, count those whose pulses ever meet and add up the first meeting minutes.**

```text
Input         Output
6             7 11
2 1 1 3 3 2
```

Transformers 1 and 2 form the loop. After a long even time, the pulses from 1, 4, 5 and 6 share a place, and those from 2 and 3 share the other. The pair 4, 5 joins early, at transformer 3.

## Understand The Problem

- Pairs are unordered and use two different starts.
- Once two pulses are together they stay together.
- Only pairs that meet add to either number.

> **Note:** The sum can pass 32 bits.

## Coming Up With The Solution

### Example 1: two branches of equal length

Take to = 1, 1, 1, 2, 3. Transformer 1 loops on itself, so all 10 pairs meet. Depths are 0, 1, 1, 2, 2. Pairs with 4 or 5 and a shallower start cost 2 each. Pair 2, 3 costs 1. Pair 4, 5 joins only at transformer 1, so it costs 2.

**Why this example?** The pair 4, 5 has equal depth but separate branches, so it gets no saving.

### Brute force

Simulate every pair. There are about 5 billion pairs.

### Optimal

A pulse from depth d whose root sits at loop position p is, far in the future, fixed by (p - d) mod L. Pairs meet only inside one such group. If the depths differ, the deeper pulse is still in its tree while the other is on the loop, so they cannot meet before the larger depth, and they do meet then. If the depths are equal, both have the same root and they meet where their tree paths join. Add the larger depth for every pair of each group. Then subtract, for every tree node, the number of equal-depth pairs below it: a pair is subtracted once per step its meeting node is from the loop. Count these by depth arrays, reusing the array of the tallest child, so each merge costs only the shorter height.

## Writing The Solution

Read the input, call `collisionSums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:total-wait-until-two-pulses-co-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting that equal-depth starts in one tree meet before they reach the loop.

**First find which walks ever coincide, then fix when.**
