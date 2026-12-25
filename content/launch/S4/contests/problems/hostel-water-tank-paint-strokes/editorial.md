## Problem

**Find the fewest strokes, each one coat on a stretch of the round wall, that give panel `i` exactly `h_i` coats.**

```text
Input     Output
4         4
3 0 2 4
```

Around the circle the need goes 3, 0, 2, 4 and back to 3. It rises by 2 and by 2, so 4 strokes must start. The largest need is also 4.

## Understand The Problem

- A stroke is a stretch of neighbouring panels, and it may cross from panel `n` to panel `1`.
- A stroke may also be the whole circle.
- Coats cannot be more than needed.

> **Note:** On a straight wall the sum of rises is the answer. On a circle there is no first panel, and a full round has no start at all.

## Coming Up With The Solution

### Example 1: a wall where the largest need wins

Needs 6, 8, 7 round the tank. The only rise is from 6 to 8, which is 2. But panel 2 needs 8 coats. Six full rounds leave 0, 2, 1, which takes 2 strokes. Total 8.

**Why this example?** The rises alone say 2, so the second limit is needed.

### Brute force

Try all strokes on all states. The number of states grows as the product of all needs, so it works only for tiny walls.

### Optimal

Let R be the sum of `max(0, h_i - h_(i-1))` around the circle. Each partial stroke starts at one panel, and each unit of rise needs its own start, so at least R strokes. The tallest panel needs at least `max h` strokes. If R is at least the maximum, cut the coats into layers: each layer is some arcs, or a full round, and there are exactly R arcs. Otherwise layers that have no break are full rounds, and the total is `max h`. So the answer is `max(R, max h)`.

## Writing The Solution

Read the input, call `minStrokes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-water-tank-paint-stroke-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: cutting the circle somewhere and using the straight-wall formula.

**For a circle, check both the starts you are forced to make and the tallest single point.**
