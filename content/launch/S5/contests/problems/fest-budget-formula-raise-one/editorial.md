## Problem

**Raise one number of the formula by 1 so that the total grows the most, and report the growth and the number's position.**

```text
Input         Output
(4+9)*2+3*5   13 3
```

In `(4+9)*2+3*5` the number 2 multiplies the bracket worth 13, so one more in it adds 13. No other number does as well.

## Understand The Problem

- Raising a number inside a `+` adds 1 to that sum; a `*` above it multiplies this 1 by the other side.
- Every number is at least 1, so the gain of a number is at most the total.
- Ties go to the leftmost number.

> **Note:** The gain of a number does not depend on its own value. It depends only on what stands beside it, at every level.

## Coming Up With The Solution

### Example 1: a bracket inside a bracket

Take `2*(3+4*5)`. The whole is a product, so the bracket gets multiplier 2 and the number 2 gets 23. Inside, the sum passes 2 to both sides: 3 gets 2, and `4*5` gets 2. So 4 gets 10 and 5 gets 8. The answer is 23 at position 1.

**Why this example?** The number 5 is not in the outer product directly, yet the outer 2 still counts for it.

### Brute force

For each number, evaluate the whole formula again with it one larger. With about 30000 numbers in a long formula this takes around 10^9 steps.

### Optimal

Read the formula with a stack of values and a stack of signs, and keep every part as a node of a tree. A node is always made after its two sides, so walking the nodes backwards goes from the root down. Give the root multiplier 1. A `+` node gives its multiplier to both sides. A `*` node gives each side the multiplier times the value of the other side. A number's multiplier is its gain.

## Writing The Solution

Read the input, call `bestRaise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-budget-formula-raise-one-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking only at the term next to the number and forgetting the brackets around it.

**To ask every leaf the same question, evaluate up once and push answers down once.**
