## Problem

**Choose a whole number for every rod so that each pan changes by exactly `d[i]`, with the smallest total of absolute values.**

```text
Input           Output
6               17 5 4 4 0 2 -2
5 11 8 2 2 -2
1 2
2 3
3 4
4 1
2 5
4 6
```

The two hanging pans fix their rods. The four cycle rods then have one free value, and the printed choice has the least work.

## Understand The Problem

- A rod changes both of its pans by the same amount.
- There are `n` pans and `n` rods, all connected, so there is exactly one cycle.
- `-1` means no whole numbers satisfy every pan.

> **Note:** The work can reach about `8·10^12`, so use a 64-bit number.

## Coming Up With The Solution

### Example 1: a square with one tail

Take a square of pans 1 to 4 with `d = 3 5 4 2` and no tail. Set `x` of rod 1-2 to `t`. Pan 2 makes rod 2-3 equal to `5 - t`. Pan 3 makes rod 3-4 equal to `t - 1`. Pan 4 makes rod 4-1 equal to `3 - t`. Pan 1 holds `t + 3 - t = 3`, so it balances. The work is `|t| + |5 - t| + |t - 1| + |3 - t|`, smallest for any `t` between 1 and 3, where it is 7.

**Why this example?** It shows that an even cycle leaves a free choice and the middle values are best.

### Brute force

Add or remove 1 kg on one rod at a time and search states breadth first. The number of states grows without control for large values.

### Optimal

A pan with one rod forces that rod. Subtract it from the other pan and repeat. Only the cycle remains. Walking around it, each value is a fixed number plus or minus `t`. On an odd cycle the first pan gives `2t`, which must be even. On an even cycle `t` cancels, so the pans must balance, and the work is the sum of distances from `t` to `n` numbers. The median gives the smallest sum.

## Writing The Solution

Read the input, call `fixPans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pans-and-rods-stone-correction-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: leaving the first cycle rod at zero on an even cycle.

**Peel the trees, then the cycle has one unknown.**
