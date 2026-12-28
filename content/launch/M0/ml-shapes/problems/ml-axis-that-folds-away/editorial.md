## Problem

**From the shape alone, find the shape after a sum along one axis.**

```text
Input   Output
3       (4,)
2 0 0   (6,)
6 4     (6,1)
2 1 0
6 4
2 1 1
6 4
```

The shape is 6 by 4. Along axis 0 the 6 rows become one, so 4 totals are left: `(4,)`.

## Understand The Problem

- The axis you name is the one that goes away, not the one that stays.
- `-1` is always the last axis, however many there are.
- `keep` leaves a 1 in the place of the folded axis, so the number of axes does not change.

> **Note:** Mean, largest and smallest value fold an axis in just the same way, so this one rule works for all of them.

## Coming Up With The Solution

### Example 1: sports day points

Points are kept as 4 houses, 6 games and 2 days: `(4, 6, 2)`. Add up the games with axis -2. There are 3 axes, so -2 is axis 1, the 6. Without keepdims `(4, 2)` is left, with keepdims `(4, 1, 2)`.

**Why this example?** The folded axis is in the middle, so you see that both sides stay in their old order.

### Brute force

Copy the numbers of the shape one by one and leave out the named axis. This is already quick: a shape has at most 6 numbers.

### Optimal

Turn a negative axis into a normal one by adding the number of axes. Then join three pieces: everything before the axis, a 1 if the axis is kept, and everything after it. No table is ever built, so a billion rows cost nothing.

## Writing The Solution

Read the input, call `shape_after_sum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) and the extra space is O(d).

Common mistake: Thinking that axis 0 means "one total for each row". It is the other way round: the rows are added up, and one total for each column is left.

**The axis you name is the axis you lose.**
