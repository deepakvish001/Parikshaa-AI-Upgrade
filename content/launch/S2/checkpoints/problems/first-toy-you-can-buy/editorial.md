## Problem

**Find the first toy on the shelf that costs no more than the money, and the change.**

```text
Input               Output
5 100               4 20
250 180 101 80 40
```

The prices 250, 180 and 101 are all above 100. The fourth price, 80, fits. So the position is 4 and the money left is 100 - 80, which is 20.

## Understand The Problem

- `price` is in shelf order.
- A toy that costs exactly `money` can be bought.
- The second number is what remains after buying.

> **Note:** She takes the first toy that fits, not the best or the cheapest one.

## Coming Up With The Solution

### Example 1: a short shelf

Take `money = 40` and the prices 55, 40, 10. The first toy costs 55, too much. The second costs 40, which is allowed, so the answer is position 2 with 0 left. The third toy is never checked.

**Why this example?** It shows the exact price case and that the search stops early.

### Brute force

Make a list of every position she can afford and take the first one. It is correct, but it reads the whole shelf and stores a list it does not need.

### Optimal

Check the positions from left to right. At the first price that is at most `money`, return that position and the difference. If the loop finishes, return -1 with the money unchanged. In the worst case every toy is checked once.

## Writing The Solution

Read the input, call `firstToy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-toy-you-can-buy-run]]

The time complexity is O(n) and the extra space is O(1) besides the input.

Common mistake: carrying on after a toy was found, which gives the last affordable toy.

**Return as soon as you find the first match.**
