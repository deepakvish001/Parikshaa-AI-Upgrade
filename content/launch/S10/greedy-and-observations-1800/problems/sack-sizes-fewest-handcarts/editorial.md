## Problem

**For each trip limit, find the fewest carts that can move all the sacks, or -1.**

```text
Input   Output
3 3 2   3 2
5 7 6
1 2 3
1 2
```

With 1 trip, three 4 kg sacks need three different carts. With 2 trips the two biggest carts give four trips, and that is enough.

## Understand The Problem

- `cnt[j]` counts sacks of `2^j` kg.
- A hired cart may make fewer trips than the limit.
- Every plan is separate: all sacks are waiting again.

> **Note:** A larger cart can do anything a smaller one can, so always hire the biggest ones.

## Coming Up With The Solution

### Example 1: two carts and five sacks

Take carts of 6 and 5 kg, sacks of 1, 1, 2, 4 and 4 kg, and 1 trip. Spaces of 4 kg are 1 + 1 = 2 and need 2. Spaces of 2 kg are 3 + 2 = 5, and the need in 2 kg units for sacks of 2 kg or more is 5. Spaces of 1 kg are 11 and the need is 12. So it fails by one kilo.

**Why this example?** It shows that the big sizes can fit while the total weight does not.

### Brute force

Try every group of carts and place the sacks one by one. This is exponential, and even placing sacks one at a time is too slow with millions of sacks.

### Optimal

Load the biggest sacks first, into any trip with room. Because every size divides the bigger ones, it does not matter which trip you use. So all sacks fit if, for every `j`, the sacks of `2^j` kg or more, counted in units of `2^j`, are at most the spaces: `floor(cap / 2^j)` summed over all trips. With `R` trips, one trip of the chosen carts needs the demand divided by `R`, rounded up. Sort carts from big to small, store prefix sums for every `j`, binary search each need, and take the largest count.

## Writing The Solution

Read the input, call `fewestCarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sack-sizes-fewest-handcarts-run]]

The time complexity is O(n·k + q·k·log n) and the extra space is O(n·k).

Common mistake: comparing only total weight with total capacity.

**With sizes that divide each other, count spaces per size; no packing search is needed.**
