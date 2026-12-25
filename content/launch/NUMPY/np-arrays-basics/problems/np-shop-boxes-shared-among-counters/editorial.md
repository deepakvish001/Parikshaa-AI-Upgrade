## Problem

**How do you join two arrays end to end and cut the result into `k` nearly equal parts?**

```text
Input   Output
1       2 5 8
2 2 2   2 3 9
2 5 8
2 3 9
```

The line is 5 8 3 9, and two counters take two boxes each.

## Understand The Problem

- The line keeps the first van in front, so joining comes before cutting.
- The remainder `m % k` decides how many counters get one box more.

> **Note:** `van1 + van2` adds numbers position by position; it does not join.

## Coming Up With The Solution

### Example 1: seven boxes, three counters

Take vans `1 2 3 4` and `5 6 7`. The line is 1 to 7. Since 7 // 3 = 2 and 7 % 3 = 1, the sizes are 3, 2, 2, so the parts are `1 2 3`, `4 5` and `6 7`.

**Why this example?** the extra box goes to the first counter, not the last one.

### Brute force

Join two Python lists, then walk along the line and take each share with a slice. It is O(a + b + k), but you work out every size yourself.

### Optimal

`np.concatenate` takes a tuple of arrays and returns one new array with them end to end; the inputs stay as they were, and an empty van adds nothing. `np.array_split(line, k)` then returns a list of `k` arrays. When the length is not a multiple of `k`, the first `m % k` arrays are one longer, which is exactly the shop's rule. With more counters than boxes, the last arrays are empty.

## Writing The Solution

Read the input, call `share_boxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a + b + k) and the extra space is O(a + b).

Common mistake: putting all the left over boxes on the last counter, or calling `np.split`, which fails when the parts cannot be equal.

**Join with `concatenate`, cut with `array_split`.**
