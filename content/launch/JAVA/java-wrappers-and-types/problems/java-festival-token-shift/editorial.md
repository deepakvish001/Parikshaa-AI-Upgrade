## Problem

**How do you move letters and digits in their own circles?**

```text
Input   Output
2       Cd1-b
Ab9-z
```

With `k = 2`, `A` moves to `C` and `b` to `d`. The digit `9` passes the end of its circle and lands on `1`, `z` lands on `b`, and `-` is not touched.

## Understand The Problem

- There are three circles: small letters, capitals and digits.
- `k` can be negative and very large.
- Symbols stay.

> **Note:** the sum of two chars is an int, so a cast back to `char` is needed.

## Coming Up With The Solution

### Example 1: moving backwards

Take `k = -3` and the code `b4`. The place of `b` is 1. Adding -3 gives -2, and floorMod by 26 gives 24, which is `y`. The place of `4` is 4. Adding -3 gives 1, which is `1`. The new code is `y1`.

**Why this example?** it shows a negative value that must come back into the circle.

### Brute force

Walk one step at a time and jump to the start after the end. With a huge `k` you first have to shrink it, and the direction needs care.

### Optimal

A `char` behaves like a number, so `c - 'a'` is its place in the alphabet. Add `k`, use `Math.floorMod` with the circle size so the result is never negative, add the first character again and cast to `char`.

## Writing The Solution

Read the input, call `turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length) and the extra space is O(length).

Common mistake: using `%`. In Java `-2 % 26` is `-2`, so the result is a character before `a`.

**Place, add, floorMod, add the start, cast.**
