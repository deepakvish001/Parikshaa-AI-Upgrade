## Problem

**Count the greys of a photo and spread them, so that common greys get more room.**

```text
Input             Output
2                 100:2 101:3 102:1 103:2
2 4               0 170 128 0
100 102 101 100   255 128 128 255
103 101 101 103   90:3
1 3               90 90 90
90 90 90
```

In case 1 the greys 100 to 103 have 2, 3, 1 and 2 pixels. With m = 2 and N - m = 6 they move to 0, 128, 170 and 255.

## Understand The Problem

- `hist` always has 256 entries, also for greys that never occur.
- $F(v)$ counts the pixels with grey `v` too.
- A half goes up, and `np.round` does not do that.

> **Note:** The order of the greys never changes: a pixel that was darker is never brighter afterwards. Only the distances change.

## Coming Up With The Solution

### Example 1: a tiny film

The greys are 20, 20, 21, 21, 21, 90. N = 6, m = 2, so N - m = 4. Grey 20 becomes 0. Grey 21 has F = 5, so 255 · 3 / 4 = 191.25, which is 191. Grey 90 becomes 255.

**Why this example?** The step from 20 to 21 was tiny, but three pixels stand on it, so it gets a big jump.

### Brute force

For every grey that occurs, count again all pixels up to it. That reads the whole photo up to 256 times.

### Optimal

The new grey depends only on the old one, so 256 answers are enough. `np.bincount` with `minlength=256` counts all greys in one pass, and a running sum turns the counts into F. Compute the formula for the whole table with whole numbers, `(2 * a + b) // (2 * b)`, and read the new photo as `table[photo]`. Greys below the smallest one get a strange entry, but no pixel ever asks for it.

## Writing The Solution

Read the input, call `spread_greys`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(HW) and the extra space is O(HW).

Common mistake: Leaving out `m`. Then the darkest grey does not become 0, and the photo stays paler than it could be.

**Count, add up, look up: one small table does the work for every pixel.**
