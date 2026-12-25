## Problem

**Given only two shapes, what shape does their sum have, or is it impossible?**

```text
Input   Output
2       2 4 3
2 4 1   NO
2 1 3
2 2 3
2 2 4
```

In sample 1 the first pair is `(4, 1)` and `(1, 3)`: each place holds a 1, so the other size wins and the answer is `(4, 3)`. The second pair ends in 3 and 4, so it fails.

## Understand The Problem

- The shapes are aligned at their right ends.
- A size of 1 stretches to the other size, even when the other size is 0.

> **Note:** the arrays can be far too large to build, so work with the sizes only.

## Coming Up With The Solution

### Example 1: a three-axis array and a two-axis array

Take `(6, 1, 4)` and `(5, 1)`. The second shape is shorter, so it becomes `(1, 5, 1)`. The first place gives 6 against 1, so 6. The next gives 1 against 5, so 5. The last gives 4 against 1, so 4. The result is `(6, 5, 4)`.

**Why this example?** every place is decided on its own, and the alignment decides which sizes meet.

### Brute force

Walk from the last size to the first, popping one size from each shape and using 1 when a shape is empty. It is already fast, since there are at most 6 places.

### Optimal

Add `1`s on the left of the shorter shape and put both into `int64` arrays. A place is fine when `(x == y) | (x == 1) | (y == 1)` is true, and `np.all` checks all places together. Then `np.where(x == 1, y, x)` picks the result sizes. Turn them back into a tuple of plain integers.

## Writing The Solution

Read the input, call `result_shape`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * k) and the extra space is O(k).

Common mistake: taking the larger of the two sizes. It works for almost everything, but 1 against 0 must give 0.

**Right-align the shapes, and let a 1 give way to whatever stands opposite.**
