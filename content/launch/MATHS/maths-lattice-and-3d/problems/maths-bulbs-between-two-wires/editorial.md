## Problem

**Count the integer points between two lines over the columns 0 to n.**

```text
Input            Output
1                13
4 1 0 2 -1 3 1
```

The columns hold 4, 2, 1, 2 and 4 points, which is 13; the wires swap their order at column 2.

## Understand The Problem

- A bulb on a wire is lit.
- The upper wire can change once.
- Heights may be negative.

> **Note:** The answer is at most about 2·10^18, so it fits in 64 bits; JavaScript needs `BigInt`.

## Coming Up With The Solution

### Example 1: a flat wire under a slope

Take wire 1 flat at 0 and wire 2 as x/2 for x from 0 to 4. The floors of x/2 are 0, 0, 1, 1, 2, which sum to 4. Adding one bulb per column for height 0 gives 9.

**Why this example?** The answer is a floor sum plus the number of columns.

### Brute force

Add floor(upper) - ceil(lower) + 1 for every column. With 10^4 plans of 10^6 columns that is 10^10 steps.

### Optimal

The sign of (af - dc)x + (bf - ec) says which wire is on top, and it changes at most once, so there are at most two blocks. In a block add floor sums of the upper wire and of the negated lower wire, and the block's width. A floor sum first removes whole multiples of the divisor. What is left counts points under a low line; counting them row by row is another floor sum with slope and divisor swapped, so it ends in logarithmic time.

## Writing The Solution

Read the input, call `countBulbs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-bulbs-between-two-wires-run]]

The time complexity is O(T log n) and the extra space is O(1).

Common mistake: rounding negative divisions toward zero, or assuming one wire stays on top.

**Split where the order changes; then each column count is two floors.**
