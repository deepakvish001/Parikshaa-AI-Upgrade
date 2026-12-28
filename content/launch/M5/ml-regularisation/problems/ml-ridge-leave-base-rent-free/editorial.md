## Problem

**Find the base rent and the rates that make the squared errors plus a penalty on the rates alone the smallest.**

```text
Input   Output
2       5.000000000 1.000000000
3 1 2   4.000000000 0.000000000
1 5
2 7
3 9
2 1 1
4 3
4 5
```

Around their means the sizes are -1, 0, 1 and the rents -2, 0, 2. The rate is 4 / (2 + 2) = 1, and the line must pass through size 2 and rent 7, so the base is 5.

## Understand The Problem

- `lam` multiplies the sum of the squared rates, and the errors are summed, not averaged.
- A feature that never changes gets the rate 0.
- With fewer rooms than features the answer is still one, thanks to the penalty.

> **Note:** If the rents were counted in another way, say 100 more for every room, only the base should change. That is true here, and false when the base pays too.

## Coming Up With The Solution

### Example 1: two shops

Sizes 2 and 6, rents 10 and 18, penalty 8. The means are 4 and 14, so the distances are -2, 2 and -4, 4. The rate is 16 / (8 + 8) = 1 and the base is 14 - 4 = 10.

**Why this example?** Without the penalty the rate would be 2. You can see the rate halve while the line still passes through the middle.

### Brute force

Write the d + 1 equations by hand, with the penalty in every row but the first, and eliminate. It is right, but the special first row is easy to get wrong, and with 4,000 rooms and 20 features the plain loops are slow.

### Optimal

For fixed rates the best base is the mean of what is left, which is the mean rent minus the rates times the mean features. Put that in and the base disappears. What remains is ridge on centred data: add `lam` to the diagonal of `Z.T @ Z` and solve. Then the means give the base.

## Writing The Solution

Read the input, call `rent_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d^2 + d^3) and the extra space is O(n d).

Common mistake: Adding a column of ones and penalising all of it. The base is pulled to zero and every guess becomes too low.

**Penalise what bends the line, never the level it sits at.**
