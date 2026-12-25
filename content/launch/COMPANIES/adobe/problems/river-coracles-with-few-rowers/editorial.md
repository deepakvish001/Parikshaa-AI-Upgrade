## Problem

**Carry everyone in the fewest boats of two, when each boat needs someone who can row.**

```text
Input                 Output
10 10                 5
6 5 4 1 1 1 2 3 4 5
0 0 0 1 1 1 1 1 1 1
```

Weights 6, 5 and 4 cannot row and take rowers of weight 4, 5 and 3, each pair within 10. The rowers 1, 1, 1 and 2 are light and share two coracles, so the answer is 5.

## Understand The Problem

- `rows[i]` tells who can row.
- A coracle has one or two people and at least one rower.
- Each coracle is used once, so the count of coracles is n minus the shared ones.

> **Note:** Every person who cannot row must share. The only freedom is which rowers they use, and how the rowers left pair up.

## Coming Up With The Solution

### Example 1: one light rower, one heavy rower

Take limit 10, two non-rowers of 6 and 2, and rowers of 3 and 7. The 6 can only use the rower 3. The 2 then takes the rower 7. Two coracles are enough. Had the 2 taken the rower 3 first, the 6 would be stuck.

**Why this example?** It shows that the order of serving matters and that a light rower must be saved for a heavy partner.

### Brute force

Try every split into coracles and remember the best for each set of people left. It is exact but grows as 2 to the power n.

### Optimal

Sort the rowers, and take the non-rowers from heaviest to lightest. As they get lighter more rowers fit, so push those onto a stack and give each the top one, the heaviest that fits. This leaves the lightest possible rowers free. Then pair the free rowers with two pointers: if the lightest and heaviest fit, share a coracle, otherwise the heaviest goes alone.

## Writing The Solution

Read the input, call `fewestCoracles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:river-coracles-with-few-rowers-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the usual two pointer boat solution on everybody, or giving each non-rower the lightest rower.

**Spend your heaviest usable helper first, so that the helpers left are easy to pair.**
