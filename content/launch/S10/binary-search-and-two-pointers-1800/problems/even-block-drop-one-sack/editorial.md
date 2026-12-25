## Problem

**Find the longest block that becomes nearly equal after leaving out at most one sack.**

```text
Input          Output
6 2            4 1
5 6 12 7 4 9
```

Leaving the 12 out of 5, 6, 12, 7 gives 5, 6, 7, whose spread 2 equals `d`.

## Understand The Problem

- The left-out sack still counts in the length.
- `d` limits the difference between the heaviest and lightest kept sacks.
- Only one sack may be left out, even if two have the same weight.

> **Note:** Leaving out a middle weight does not change the maximum or the minimum, so it never helps.

## Coming Up With The Solution

### Example 1: one light and one heavy stranger

Take `d = 1` and weights 6, 6, 2, 7, 6. In the whole row, dropping 2 leaves 6, 6, 7, 6 with spread 1, so all 5 sacks form an even block. If the row also had a 15, one removal would not be enough.

**Why this example?** It shows that the dropped sack can be the light one.

### Brute force

Sort every block and check the two choices. There are about 5 billion blocks at the largest size.

### Optimal

In a block, dropping the maximum gives the spread `max2 - min1`, and dropping the minimum gives `max1 - min2`, where the number is the rank from that end. The block is even if one of these is at most `d`. If a block is even, every block inside it is even too, because the same sack can be left out. So move the right end one step, and move the left end while the window is not even. Keep the window's weights in a multiset, which shows its two smallest and two largest values in `O(log n)`.

## Writing The Solution

Read the input, call `longestEven`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:even-block-drop-one-sack-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the next different weight as the second largest. Two equal heavy sacks are two sacks.

**With one allowed removal, track the two extremes on each side.**
