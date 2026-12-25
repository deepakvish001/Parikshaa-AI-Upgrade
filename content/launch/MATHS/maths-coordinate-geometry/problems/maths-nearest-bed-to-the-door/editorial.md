## Problem

**Find the first nearest bed to the door and how many beds are that near.**

```text
Input   Output
5 0 0   2 2
4 5
3 4
-5 0
5 5
1 -5
```

With the door at (0, 0), the squared distances are 41, 25, 25, 50 and 26. The value 25 is the smallest and belongs to beds 2 and 3.

## Understand The Problem

- `dx` is `x_i - px` and `dy` is `y_i - py`; their signs vanish when squared.
- Beds at one point are different beds and are each counted.
- The answer is a bed number and a count, never a distance.

> **Note:** A square root of a huge number is stored only approximately, so two different distances can look equal.

## Coming Up With The Solution

### Example 1: three beds, one tie

Door (1, 1), beds (4, 1), (1, 5) and (3, 3). The squares are 9, 16 and 8. Bed 3 wins alone. If bed 2 moved to (3, -1), its square would be 8 too: the answer would be bed 2 with count 2.

**Why this example?** The nearest bed here is not the one with the smallest difference along one axis, so all of dx² + dy² matters.

### Brute force

Compare every bed with every other one and keep those that nobody beats. With 30000 beds that is 900 million checks.

### Optimal

For numbers `a, b ≥ 0`, if `a < b` then `√a < √b`: if it were not so, `√a ≥ √b`, and squaring both sides gives `a ≥ b`. So the square root never changes which distance is smaller, and `dx² + dy²` can be compared directly. It is at most 2·10^18, which fits in 64 bits exactly. Walk once, keep the smallest value, the first bed with it and a count.

## Writing The Solution

Read the input, call `nearestBed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-nearest-bed-to-the-door-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `sqrt` or `hypot` and then testing for equality.

**To compare distances, compare their squares and stay in integers.**
