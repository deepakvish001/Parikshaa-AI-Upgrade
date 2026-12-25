## Problem

**Find the fewest presses that turn `x` into `y`.**

```text
Input   Output
3 23    4
```

Three doubles take 3 to 24, and one press of Minus gives 23. That is 4 presses, and three presses cannot do it.

## Understand The Problem

- Double multiplies the number by 2.
- Minus lowers it by 1.
- When `y` is not above `x`, only Minus is useful.

> **Note:** Looking backwards, the choice is forced: an odd number cannot come from a double, so its last press was Minus.

## Coming Up With The Solution

### Example 1: a press of Minus in the middle

From 5 to 8, go back from 8: it is even, so it becomes 4. Now 4 is below 5, and one Minus covers the gap. So the answer is 2: press Minus to get 4, then Double to get 8.

**Why this example?** Doubling first would give 10 and need 3 presses, so the order matters.

### Brute force

Try every number of Double presses. A Minus pressed before the doubles removes more, so use the biggest removals first. It is fast, but the idea is harder to see than walking back.

### Optimal

Undo the presses from `y`. An odd `y` must have come from Minus, so add 1. An even `y` above `x` should be halved: adding 1 twice and then halving costs 3 presses, while halving and then adding 1 costs 2 for the same result. When `y` is no longer above `x`, the only way left is to add `x - y` ones.

## Writing The Solution

Read the input, call `fewestPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shop-board-double-or-m-run]]

The time complexity is O(log y) and the extra space is O(1).

Common mistake: doubling first until the board passes `y`, and only then pressing Minus. Each press of Minus made early is worth much more after doubling.

**When the forward choice is unclear, try walking back from the target.**
