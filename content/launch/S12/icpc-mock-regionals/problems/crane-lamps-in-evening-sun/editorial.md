## Problem

**For each ray slope `p/d`, count the lamps that no crane in the west blocks.**

```text
Input   Output
4 4     1 2 2 4
0 10
2 4
5 7
6 2
0 1
1 1
3 1
6 1
```

The limits of the last three lamps are 6/2, 3/5 and 5/1. The first lamp is free at every moment. Each moment counts the limits strictly below its slope, plus one.

## Understand The Problem

- A moment is just a slope `s = p/d`. A bigger slope means a higher sun.
- A crane in the west blocks lamp `j` when its top is on or above the ray to lamp `j`.
- Grazing a top counts as blocked, so all comparisons are strict.

> **Note:** Raising the sun can only free a lamp, never shade it again. So each lamp needs one number.

## Coming Up With The Solution

### Example 1: a tall far crane and a short near one

Take cranes at 0, 8 and 10 with heights 20, 9 and 7. Lamp 2 has the limit 11/8. For lamp 3 the far top gives 13/10 and the near top gives 2/2. The limit is 13/10, from the far crane.

**Why this example?** The nearest taller crane is not the one that decides, so we must look at the whole outline.

### Brute force

For each moment, walk west to east and remember the highest ray level blocked so far. It is correct, but `n · q` is 400 million steps.

### Optimal

Lamp `j` is sunlit when `s` is strictly greater than every `(h_i - h_j) / (x_j - x_i)` with `i` in the west. The largest of these is the tangent from the new top to the upper outline of the earlier tops. Keep that outline in a stack: pop the last point while it lies on or below the line from the point before it to the new top. Then the stack top gives the limit. A negative limit means always sunlit. Sort the other limits and binary search every slope. Compare `a/b < c/e` as `a*e < c*b`; the products reach `10^18` and fit in 64 bits.

## Writing The Solution

Read the input, call `sunlitLamps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-lamps-in-evening-sun-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: comparing slopes as `double`. Two different fractions with terms near a billion can become the same value.

**When each item switches only once, find its switch point and sort.**
