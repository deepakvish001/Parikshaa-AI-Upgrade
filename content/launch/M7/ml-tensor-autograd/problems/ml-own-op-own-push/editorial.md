## Problem

**Give the engine a safe smooth maximum and a rounding step that still lets the numbers before it learn.**

```text
Input                                Output
1                                    0.693147 1000.693147 -999.306853
2                                    0.500000 0.500000 0.500000 0.500000 0.500000 0.500000
leaf 3 2 0 0 1000 1000 -1000 -1000
top 0
```

With 1000 taken out, the second row is 0 and 0; the exponentials add to 2, the log is 0.693147, and the 1000 comes back at the end.

## Understand The Problem

- `soft_top` leaves one column, so its slope broadcasts over the row.
- `snap` looks at the number before snapping to decide where slope passes.
- `own` adds for you, so return only the slope for the parent.

> **Note:** The two ops differ in kind. The first push is the exact derivative in a safe form. The second is a chosen lie that works well in practice.

## Coming Up With The Solution

### Example 1: one row, one snap

The row 1, 1, 3 has the maximum 3. The exponentials of -2, -2 and 0 are 0.135, 0.135 and 1, together 1.271. The result is 3 + 0.240 = 3.240, and the slopes are 0.107, 0.107 and 0.787. Snapping 3.240 with step 1 and range 0 to 5 gives 3 and passes the slope on whole.

**Why this example?** The row's slopes add up to 1, a quick check for this op.

### Brute force

Send a value and its rate forward for one leaf number at a time. It needs no push and is right, but it plays the whole graph once for each leaf number, and there can be 60,000.

### Optimal

Since a shift of the row shifts the result, subtract the row maximum: no exponent is above 0 and the sum is at least 1. The part of each exponential in the sum is its slope, already computed. For the snap keep the array of numbers inside the range, and multiply with it on the way back.

## Writing The Solution

Read the input, call `soft_top`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(numbers of the graph) and the extra space is O(numbers of the graph).

Common mistake: Checking the range on the snapped number. 2.2 becomes 2, which is inside, yet the result no longer follows 2.2.

**When the chain rule breaks a step, wrap the step and write its push by hand.**
