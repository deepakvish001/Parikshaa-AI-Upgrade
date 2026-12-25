## Problem

**How do you build a seat chart in which changing one seat never changes another?**

```text
Input   Output
2 2 0   ..
        ..
```

In the first sample nobody books, so any chart with two rows of two dots prints the same thing.

## Understand The Problem

- The chart is an array that holds arrays.
- The driver writes into `chart[r][c]` after your function returns.
- A shared row looks right until the first booking.

> **Note:** an array variable or slot holds a reference to the array, not its own copy.

## Coming Up With The Solution

### Example 1: two rows, one booking

Make `new Array(2).fill(new Array(2).fill("."))`. Both slots point to one row. Write `chart[0][0] = "A"`: the program follows slot `0` to the row and changes it. Slot `1` leads to the same row, so the chart prints `A.` twice, and row 2 now refuses a booking of its first seat.

**Why this example?** it shows that nothing looks wrong until something is written.

### Brute force

Two loops, pushing a fresh array for each row and a dot for each seat. It is correct and costs `O(rows * cols)`, the same as any way of making the chart.

### Optimal

`fill` copies one value into every slot. For the dots that is fine, because a string cannot be changed in place. For rows it is not: the value is a reference, so every slot gets the same array. `Array.from({ length: rows }, () => new Array(cols).fill("."))` runs the arrow function once per row, and each run creates a new array. Spreading the filled outer array does not help, because it copies the references only.

## Writing The Solution

Read the input, call `makeSeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(rows * cols + q) and the extra space is O(rows * cols).

Common mistake: calling `fill` with an array, or building one row and reusing it.

**Fill with plain values; make nested arrays with a function.**
