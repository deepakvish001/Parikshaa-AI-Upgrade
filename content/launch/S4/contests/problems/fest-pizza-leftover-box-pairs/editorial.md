## Problem

**Count the pairs of boxes whose leftover fractions add up to exactly one pizza.**

```text
Input   Output
5       4
1 4
3 4
2 8
1 2
3 4
```

Reduced, the boxes are 1/4, 3/4, 1/4, 1/2, 3/4. Each of the two 1/4 boxes pairs with each of the two 3/4 boxes, which gives 4.

## Understand The Problem

- Box `i` is the fraction `p_i / q_i`.
- The number of slices does not matter, only the amount.
- The answer can reach about 2.45 · 10^9, more than a 32-bit int holds.

> **Note:** Decimal numbers look easy here but are not exact: 1 - 0.9 is not stored as 0.1.

## Coming Up With The Solution

### Example 1: same amount, different cuts

Boxes 2/6, 4/6, 1/3. They reduce to 1/3, 2/3, 1/3. The box 2/3 pairs with both others, so there are 2 pairs. The two 1/3 boxes do not pair.

**Why this example?** Without reducing, 2/6 and 1/3 would look like different boxes.

### Brute force

Test all pairs with p1·q2 + p2·q1 = q1·q2. For 70000 boxes that is over two billion pairs.

### Optimal

Divide `p` and `q` by their gcd, so equal amounts get equal keys. A box `a/b` needs `(b-a)/b`, and that is reduced too. Walk through the boxes: add the number of earlier boxes with the needed key, then record your own key.

## Writing The Solution

Read the input, call `wholePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-pizza-leftover-box-pairs-run]]

The time complexity is O(n log q) and the extra space is O(n).

Common mistake: adding your own key before looking up, which pairs a half box with itself.

**To match fractions, reduce them to whole-number keys.**
