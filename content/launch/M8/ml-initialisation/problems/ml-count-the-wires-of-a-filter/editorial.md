## Problem

**From the shape of a filter bank's weights, count the wires at one output number and at one input number, and give the starting spread.**

```text
Input                        Output
3                            75 400 0.06488857
conv xavier 1 16 3 5 5       6 9 0.57735027
conv he-in 4 12 2 3          32 24 0.25000000
transposed he-in 1 8 6 2 2
```

Layer 2 has shape 12, 2, 3 with 4 groups. An output number gets 2 · 3 = 6 wires. An input number meets 12 / 4 = 3 output channels at 3 places: 9 wires.

## Understand The Problem

- A wire joins one input number to one output number; it is not a weight.
- The places of the filter are the product of all its sizes, and 1 when there are none.
- `transposed` keeps the input side first in the shape.

> **Note:** Deep learning libraries often leave the groups out when they work out the fan-out. Here we count real wires, so the groups matter on both sides.

## Coming Up With The Solution

### Example 1: a small grouped layer

Take 6 channels in, 4 out, 2 groups, filter 5, kind `conv`. The shape is 4, 3, 5. Wires that arrive: 3 · 5 = 15. Wires that leave: 4 / 2 · 5 = 10. With `xavier` the spread is the root of 2 / 25, about 0.2828.

**Why this example?** Both sides differ, so a swap would show at once.

### Brute force

Go over all pairs of channels and all filter places and count those that touch channel 0. The largest layer would need over a billion steps.

### Optimal

Multiply the filter sizes. The second number of the shape is already the count inside one part; divide the first by the groups. Multiply both by the places. For `conv` the second is the fan-in, for `transposed` the first.

## Writing The Solution

Read the input, call `count_wires`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(number of filter sizes) and the extra space is O(1).

Common mistake: Dividing both channel numbers by the groups, or neither. Look at how the shape is written.

**Count wires at one number, not weights in the table.**
