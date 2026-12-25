## Problem

**Find the smallest cart limit that moves all boxes in order in at most `k` trips.**

```text
Input       Output
5 2         6
4 2 7 3 5
```

With 2 trips the line is cut once. The cut after 7 gives loads 6 and 3. Every other cut has a load of 8 or more, so the answer is 6.

## Understand The Problem

- A trip is a block of neighbouring boxes, and the order cannot change.
- The load is the sum of the block minus its one largest weight.
- With `k` equal to `n`, every box goes alone and the answer is 0.

> **Note:** The answer can be smaller than the heaviest box, so the search must start at 0 and not at the maximum weight.

## Coming Up With The Solution

### Example 1: one heavy box in the middle

Take weights 2, 9, 3, 4 and limit 5. The trip takes 2 (load 0), then 9 (load 2), then 3 (load 5). Adding 4 would make the load 9, so a new trip starts with 4. Two trips are needed for limit 5.

**Why this example?** The box of weight 9 makes the block heavy, yet it costs nothing on the cart.

### Brute force

Try every way to cut the line with a table over boxes and trips. It costs about n times n times k steps, which is impossible for 100000 boxes.

### Optimal

If a limit works, every larger limit works too, so we can binary search it. To test one limit, fill the current trip as far as possible. Adding a box raises the sum by its weight and raises the maximum by at most that much, so the load never goes down. Therefore taking as many boxes as possible is always safe. Count the trips and compare with `k`.

## Writing The Solution

Read the input, call `minCartLimit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helper-carries-heaviest-box-ca-run]]

The time complexity is O(n · log S), S is the total weight and the extra space is O(1).

Common mistake: starting the search at the heaviest box, as in the usual splitting problem. Then limits below it are never tried.

**When a check is easy for a fixed answer and bigger is always easier, binary search the answer.**
