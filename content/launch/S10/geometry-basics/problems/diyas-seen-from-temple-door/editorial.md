## Problem

**Count the lamps that no nearer lamp on the same ray hides.**

```text
Input     Output
5         4
1 1 3
2 2 3
3 3 5
-1 -1 2
2 1 1
```

Three lamps share the ray of `(1, 1)`, and the middle one is hidden. The lamps at `(-1, -1)` and `(2, 1)` have their own rays. So 4 lamps are seen.

## Understand The Problem

- Only lamps on the same ray from the door matter to each other.
- A nearer lamp hides a farther one when it is as tall or taller.
- Height does not add up: one tall enough lamp is all it takes.

> **Note:** Opposite directions are different rays.

## Coming Up With The Solution

### Example 1: one ray with four lamps

Let the heights from near to far be 4, 2, 4, 7. The first lamp is seen. The second is smaller than 4, so it is hidden. The third equals 4, so it is hidden too. The fourth beats 4 and is seen. That gives 2 lamps.

**Why this example?** It shows that you compare with the tallest so far, not with the lamp just in front.

### Brute force

Test every pair of lamps: same line, same side, nearer and at least as tall. With 25000 lamps this is hundreds of millions of tests.

### Optimal

Let `g = gcd(|x|, |y|)`. The pair `(x / g, y / g)` names the ray exactly, and on one ray a smaller `g` means a nearer lamp. Sort by the pair and then by `g`. Walk through the list, reset the tallest height at each new ray, and count a lamp when its height is greater than the tallest so far.

## Writing The Solution

Read the input, call `countSeen`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diyas-seen-from-temple-door-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `atan2` or a decimal slope as the key. The rays of `(1000000000, 999999999)` and `(999999999, 999999998)` differ by an angle too small for a double.

**A reduced integer pair is an exact direction.**
