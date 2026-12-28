## Problem

**Turn a slope of the stretched shape into a slope of the original shape by adding up the copies of each cell.**

```text
Input            Output
2                1 3
2 2 3            11 22 33
1 2 3 10 20 30   2 2 1
1 3              6 60
2 2 3
1 2 3 10 20 30
2 2 1
```

In case 1 the page `(3,)` was laid over 2 rows, so the two rows of the slope are added: 11, 22, 33.

## Understand The Problem

- Shapes are lined up from the right, so missing axes are always the first ones.
- An axis of size 1 stays in the shape; a missing axis does not.
- The shape `()` means that everything is added into one number.

> **Note:** Broadcasting looks as if it does nothing but save memory. For slopes it is a real operation, copying, and going back through a copy means adding.

## Coming Up With The Solution

### Example 1: a clay price for every shelf

Two shelves have the prices 5 and 8, shape `(2, 1)`, laid over 3 pots each. The slopes that come back are 1, 1, 2 for shelf one and 0, 4, 1 for shelf two. Raising the first price by 0.1 raises the result by 0.1 + 0.1 + 0.2 = 0.4, so its slope is 4. The second one is 5. The answer is `[[4], [5]]`.

**Why this example?** Nudging one price by hand shows why the copies add and are not averaged.

### Brute force

For each big cell, work out its place on every axis, set the place to 0 where the small size is 1, and add. It is right, but it runs a Python loop over 100,000 cells and 5 axes.

### Optimal

Let `extra` be the number of missing axes. Sum over the first `extra` axes; now both arrays have the same number of axes. Then sum over all axes where the small size is 1, with `keepdims=True`. If the big size was also 1, the sum has one term and changes nothing, so no special case is needed.

## Writing The Solution

Read the input, call `shrink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N) and the extra space is O(N).

Common mistake: Stopping after the missing axes. With `(4,)` everything works, and the first page of shape `(3, 1)` gets a slope of the wrong shape.

**Copying on the way forward is adding on the way back.**
