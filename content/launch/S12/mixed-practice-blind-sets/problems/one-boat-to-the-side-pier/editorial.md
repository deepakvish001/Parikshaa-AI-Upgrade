## Problem

**Find the smallest total loss when one boat may use a slower side crane.**

```text
Input   Output
3 2     27
4 1
2 3
3 3
```

Without the side crane the loss is 30, and moving the third boat saves 3.

## Understand The Problem

- Loss of a boat is `w` times the minute its unloading ends.
- The side crane ends its boat at `t + d`, whatever the main crane does.
- Using the side crane is optional.

> **Note:** The heaviest boat or the longest boat is not always the one to move.

## Coming Up With The Solution

### Example 1: swapping two neighbours

Take boats with `t, w` equal to 2, 1 and 1, 3. Order first then second loses 2 + 9 = 11. The other order loses 3 + 3 = 6. The boat with the smaller `t / w` goes first.

**Why this example?** Every sorting rule of this kind is proved by comparing two neighbours, since the other boats are not affected.

### Brute force

Try every side boat and every order, which is factorial. Even with the right order, recomputing for each side boat takes 10 billion steps.

### Optimal

Swapping neighbours `a` and `b` changes the loss by `t_b·w_a` against `t_a·w_b`, so the smaller `t / w` goes first. This still holds after one boat is removed. So sort once. Walk through the order keeping the clock and the total weight of the boats still to come. Removing a boat saves its own `w · clock` and `t` times that later weight, and costs `w · (t + d)`. Subtract the best saving, or nothing.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-boat-to-the-side-pier-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the second part of the saving, the time won by all boats behind the moved one.

**Sort once, then price the removal of each item in constant time.**
