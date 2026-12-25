## Problem

**Count the distinct shapes among windows of length `m` and the size of the largest group.**

```text
Input           Output
7 3             2 3
5 8 5 2 9 2 7
```

Two shapes exist: one badge repeated at the ends, and three different badges.

## Understand The Problem

- Only which positions are equal matters, never the badge numbers.
- A shape is a pattern of equal and unequal positions.
- Windows overlap, so two of them differ in just two flights.

> **Note:** Rewriting one window takes `m` steps. The goal is to change the encoding in constant time.

## Coming Up With The Solution

### Example 1: a slide

Take `4 6 4 6` with `m = 3`. The first window `4 6 4` has distances `0 0 2`. Slide: badge 4 leaves, so its next copy at position 3 loses its distance. The new flight `6` is 2 after the earlier `6`. The second window `6 4 6` has `0 0 2`, the same shape.

**Why this example?** It shows both changes of a slide at once.

### Brute force

Rename every window separately. With `n = 100000` and `m = 50000` that is 2.5 billion steps.

### Optimal

Replace each badge by the distance to its previous flight inside the window, or 0. This list is equal for two windows exactly when their shapes are equal. A slide changes only the next copy of the leaving pilot and adds the new flight. Keep the sum of value times `B^position` under two moduli, multiply by `B^(n-l)` to align windows, and count equal keys.

## Writing The Solution

Read the input, call `countShapes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roster-window-shape-count-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Forgetting that the next copy of the leaving pilot must become 0.

**To compare up to renaming, store distances instead of names.**
