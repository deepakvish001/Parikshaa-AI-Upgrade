## Problem

**Count the ways to cut a digit string into colour codes from 1 to 26.**

```text
Input   Output
22610   3
```

In 22610 the 1 and 0 must stay together as 10. The part 226 can be read in 3 ways, so there are 3 readings.

## Understand The Problem

- A code is a number from 1 to 26.
- A code cannot begin with 0, so `06` is not the code 6.
- The answer is 0 if some 0 cannot join the digit before it.

> **Note:** A table over prefixes works, because only the last code matters when you extend a reading.

## Coming Up With The Solution

### Example 1: the slip 1201

The prefix 1 has 1 way. The prefix 12 has 2 ways. The prefix 120 must end with 20, so it has the 1 way of prefix 1. The prefix 1201 ends with 1 alone, so it also has 1 way.

**Why this example?** A zero removes many readings, and the table handles it by itself.

### Brute force

Cut one or two digits from the front and try again. A string of ones gives an enormous number of cuts, far too many to walk through.

### Optimal

Let `ways[i]` be the readings of the first i digits. If digit i is not 0, it can be a code alone, so add `ways[i-1]`. If the last two digits form 10 to 26, they can be one code, so add `ways[i-2]`. The empty prefix has 1 way.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saree-colour-code-readings-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: accepting 05 as a two-digit code.

**Look at the last piece and check that it is allowed before you add.**
