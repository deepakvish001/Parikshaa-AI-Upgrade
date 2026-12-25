## Problem

**Take boxes from both ends so that the totals differ by at most `d`, and take as many boxes as possible.**

```text
Input         Output
6 1           4
4 2 3 9 1 5
```

Two boxes on each side give 6 grams and 6 grams. That makes 4 boxes.

## Understand The Problem

- Meena always takes a block at the start, Ravi a block at the end.
- The blocks must not overlap.
- Taking nothing is always allowed, so an answer exists.

> **Note:** All weights are positive, so a longer block is always heavier.

## Coming Up With The Solution

### Example 1: unequal block sizes

Take `d` = 1 and weights 2, 2, 2, 9, 7. Meena takes 2, 2, 2, total 6. Ravi takes 7, total 7. The difference is 1, so 4 boxes work. All 5 boxes do not split with such a small difference.

**Why this example?** One side takes three boxes and the other one, so the counts need not match.

### Brute force

Try each pair of counts and add both blocks. There are about `n^2` pairs and each needs up to `n` additions.

### Optimal

Keep the totals from the left and from the right. For Meena with `i` boxes, Ravi's total must lie between `left[i] - d` and `left[i] + d`. The largest count with total at most `left[i] + d` only moves forward as `i` grows. Cut it at `n - i` so the blocks do not overlap. This gives the largest total Ravi may have; if it is at least `left[i] - d`, the pair counts.

## Writing The Solution

Read the input, call `mostBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-friends-sweet-boxes-ends-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the cap at `n - i`, which counts a box twice.

**With positive numbers, block totals grow with length, so one pointer never needs to go back.**
