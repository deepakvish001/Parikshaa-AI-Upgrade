## Problem

**Find the smallest cart limit that moves all boxes in order in at most `k` trips.**

```text
Input       Output
5 2 5       9
4 2 7 3 5
```

With 2 trips the line is cut once. The box of weight 7 is too heavy for the helper. The cut after 7 gives loads 13 - 4 = 9 and 8 - 5 = 3. Every other cut has a larger load, so the answer is 9.

## Understand The Problem

- A trip is a block of neighbouring boxes, and the order cannot change.
- The load is the sum of the block minus its largest weight that is at most `h`, if there is one.
- A box heavier than `h` always rides on the cart, so the answer is at least its weight.

> **Note:** The search starts at the heaviest box that is over `h`, or 0 if there is none. It does not start at the maximum weight.

## Coming Up With The Solution

### Example 1: one heavy box in the middle

Take weights 2, 9, 3, 4 with `h` = 9 and limit 5. The trip takes 2 (load 0), then 9 (load 2), then 3 (load 5). Adding 4 would make the load 9, so a new trip starts with 4. Two trips are needed. With `h` = 8 the box of weight 9 must ride, so limit 5 is impossible.

**Why this example?** One small change in `h` turns a free box into a box that the cart must hold.

### Brute force

Try every way to cut the line with a table over boxes and trips. It costs about n times n times k steps, which is impossible for 100000 boxes.

### Optimal

If a limit works, every larger limit works too, so we can binary search it. First raise the lower end to every box heavier than `h`, so each box can go alone. To test one limit, fill the current trip as far as possible. Adding a box raises the sum by its weight and raises the free weight by at most that much, so the load never goes down. Therefore taking as many boxes as possible is always safe. Count the trips and compare with `k`.

## Writing The Solution

Read the input, call `minCartLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helper-carries-heaviest-box-ca-run]]

The time complexity is O(n · log S), S is the total weight and the extra space is O(1).

Common mistake: making the heaviest box of the trip free even when it is over `h`. The free box is the heaviest one that the helper can lift.

**When a check is easy for a fixed answer and bigger is always easier, binary search the answer.**
