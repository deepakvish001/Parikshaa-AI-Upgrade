## Problem

**Cut one wire so that the two house counts are as close as possible.**

```text
Input       Output
5           2 2
2 3 4 3 2
1 1 2 3
```

The 14 houses are split by the wire above pole 2 into 6 below and 8 above, a difference of 2. No other wire does better.

## Understand The Problem

- `h[i]` is the number of houses on pole `i`, and it can be zero.
- A wire is named by its lower pole, so poles 2 to n stand for the n - 1 wires.
- The part below wire `i` is pole `i` with everything fed through it.

> **Note:** Parents always have smaller numbers. So going backwards through the poles visits every child before its parent.

## Coming Up With The Solution

### Example 1: a short line with a heavy end

Take 4 poles in a line with houses 1, 2, 3, 6. Going backwards, the totals become 12, 11, 9 and 6. The total is 12. Cutting above pole 2 gives a difference of 10, above pole 3 gives 6, and above pole 4 gives 0. The answer is pole 4.

**Why this example?** The best wire is at the far end, so only checking wires near the transformer would miss it.

### Brute force

For every wire, walk up from every pole to see if it lies below that wire. That is about n squared steps or worse, far too slow for 100000 poles.

### Optimal

Keep `below[i]`, the houses on pole `i` and under it. Add `below[i]` into `below[parent[i]]` from n down to 2. Now cutting above `i` leaves `below[i]` on one side and `total - below[i]` on the other, so the difference is `|total - 2 * below[i]|`. Keep the smallest, and replace it only when strictly smaller.

## Writing The Solution

Read the input, call `bestCut`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grid-wire-cut-balance-houses-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: recounting a subtree again for every wire, or using `<=` which keeps the last of equal wires instead of the smallest pole.

**One backward pass gives all subtree sums when parents come first.**
