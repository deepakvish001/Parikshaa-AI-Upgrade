## Problem

**Move every weight against its own slope by rate times slope, and leave the old weights as they were.**

```text
Input    Output
1        4.800000 -1.600000 1.000000
3 0.1    5.000000 -2.000000 1.000000
5 -2 1
2 -4 0
```

The slope 2 takes 0.2 off the weight 5, the slope −4 adds 0.4 to −2, and the slope 0 leaves 1 alone.

## Understand The Problem

- `rate` is one number for all weights; the slopes differ.
- The answer is a new array of the same length.
- The second line of the output is the old array: it shows if it was changed.

> **Note:** The rate is often called the learning rate. A step only promises less loss when it is short enough; the picture shows a step that is too long.

## Coming Up With The Solution

### Example 1: two weights by hand

Weights 10 and 10, slopes 3 and −1, rate 0.2. The first moves down by 0.6 to 9.4. The second moves up by 0.2 to 10.2. The steeper slope made the longer move.

**Why this example?** One slope of each sign shows that a single minus is right for both.

### Brute force

Look at the sign of each slope, then add or take away the size of the move. It is right, but the minus in the formula already looks after both signs.

### Optimal

Taking away a negative number adds it, so no test of the sign is needed. `rate * g` gives all moves at once, and subtracting them from `w` makes a new array. Nothing is written into `w`, so the old weights are safe without a separate copy.

## Writing The Solution

Read the input, call `step_down`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing `w -= rate * g`. The new weights look right, but the caller's array has changed too, and the old weights are gone.

**Against the slope, by rate times slope, into a new array.**
