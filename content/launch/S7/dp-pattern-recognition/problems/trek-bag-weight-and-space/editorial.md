## Problem

**Pick gear within both the weight and the space limit with the largest comfort.**

```text
Input   Output
4 5 5   11
3 2 6
2 3 5
4 1 7
1 1 2
```

Pieces of 3 kg, 2 L and 2 kg, 3 L fill the bag exactly and give 11 points.

## Understand The Problem

- Each piece exists once.
- The weight sum must be at most `W`.
- The litre sum must be at most `V`.

> **Note:** A piece can be light and large, or heavy and small. One number cannot describe the bag.

## Coming Up With The Solution

### Example 1: two limits that bite differently

With limits 6 and 6, pieces (5, 1, 7), (1, 5, 7) and (3, 3, 9) are offered. The first two together give 6 and 6 and earn 14, which beats 9.

**Why this example?** No single ratio finds the pair that fits together so well.

### Brute force

Try take or leave for every piece. That is 2^100 choices.

### Optimal

Let `best[w][v]` be the most comfort within `w` kilograms and `v` litres. For each piece, the new value is the old one, or `best[w − kg][v − litres] + comfort`. Loop `w` and `v` from high to low, so the old value still belongs to the earlier pieces. The answer is `best[W][V]`.

## Writing The Solution

Read the input, call `bestComfort`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-bag-weight-and-space-run]]

The time complexity is O(n · W · V) and the extra space is O(W · V).

Common mistake: looping upwards, which packs one piece many times.

**Two limits mean a table with two sizes, nothing more.**
