## Problem

**Order the take-offs, moving each plane only a little, so that the last one leaves as early as possible.**

```text
Input     Output
4 2 1 1   12
1 10
10 1
0 1
0 2
0 1
0 2
```

In sample 1 the order 1, 3, 2, 4 groups equal types. The expensive change of type happens only once, so the last plane leaves at minute 12.

## Understand The Problem

- The limits are on the final turn of each plane, not on the number of swaps.
- Only the plane just before decides the gap, so only its type matters.
- Waiting for a plane that is not ready is allowed.

> **Note:** A plane that is `b` places behind the current turn has to leave now.

## Coming Up With The Solution

### Example 1: three planes, two types

Take types 1, 2, 1, all ready at 0, limits 1 and 1, a gap of 1 for equal types and 10 otherwise. The order 1, 3, 2 costs 1 plus 10, so 11. The queue order costs 20.

**Why this example?** One small move saves almost half of the time.

### Brute force

Try every allowed order. With 1000 planes and many choices a turn this is far beyond any computer.

### Optimal

After p turns every plane far behind p has left, and no plane far ahead has. So the set of used planes is a mask of the window from p-b to p+a. Add the type of the last plane. For each such state keep only the earliest minute, since leaving earlier can never hurt. From a state, take the forced plane if there is one, else any free plane of the window, and move the window one step.

## Writing The Solution

Read the input, call `lastTakeoff`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:runway-queue-few-places-shuffl-run]]

The time complexity is O(n · C(a+b, b) · c · (a+b)) and the extra space is O(2^(a+b) · c).

Common mistake: keeping one best time per mask and forgetting the last type.

**When items move only a little, the mask only has to cover a small window.**
