## Problem

**Move sacks between neighbouring shops as cheaply as possible, so that every shop ends inside its limits.**

```text
Input       Output
5           4
6 0 1 4 2
1 2 1 1 2
3 3 2 3 3
1 2 1 1
2 1 2 3
```

Shop 1 must lose 3 sacks: 3 rupees. Shop 4 must lose one: 1 rupee to the right. The total is 4.

## Understand The Problem

- `P[i]` is the number of sacks in the first `i` shops in the evening.
- Road `i` is crossed by exactly the difference between the sacks on its left now and `P[i]`.
- If the total lies outside the sum of the limits, print `-1`.

> **Note:** The order of the porters does not matter. Only the net flow over each road costs money.

## Coming Up With The Solution

### Example 1: three shops

Stock 4, 0, 0, every shop must end with 1 or 2, all roads cost 1. So `P[1]` is at most 2 and road 1 costs 2 or more. `P[2]` must be 2 or 3, because shop 3 needs 1 or 2. With `P[2] = 3` road 2 costs 1. The total is 3.

**Why this example?** The end value `P[3] = 4` is known. It pushes one sack over the last road, although nothing before asks for it.

### Brute force

A table over all possible values of `P[i]`. With 50 million sacks it is far too large.

### Optimal

The best cost as a function of `P[i]` is convex. Keep its bend points in two heaps, left and right of the minimum. A new shop shifts the left heap by `low` and the right heap by `high`. A road adds a falling part and a rising part, and pieces of slope move between the heaps. The start is one point, so both heaps begin with an endless piece at 0. At the end add up the pieces between the minimum and the total.

## Writing The Solution

Read the input, call `cheapestMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chilli-sacks-bazaar-street-run]]

The time complexity is O(n log n), each road moves at most 20 pieces and the extra space is O(n).

Common mistake: printing the minimum of the function. The street still has to hold all its sacks.

**When things flow along a line, the prefix sums are the variables.**
