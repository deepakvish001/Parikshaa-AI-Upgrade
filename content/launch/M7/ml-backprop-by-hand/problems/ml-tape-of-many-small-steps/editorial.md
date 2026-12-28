## Problem

**Find the gradient of the last number of a tape with respect to every given array.**

```text
Input       Output
1           27.000000
5           18.000000
given 1 3   9.000000
given 1 2
mul 0 1
add 2 0
mul 3 0
```

The first number is used by the `mul` and by the `add` and by the last `mul`. All three uses add up to 18.

## Understand The Problem

- A step may be used many times, also twice by the same step.
- A number of length 1 is used once for every entry of the other array.
- A given array that never reaches the output still gets a line of zeros.

> **Note:** This is how the big deep learning libraries work inside: they record a tape on the way forward and play it backwards.

## Coming Up With The Solution

### Example 1: one number used three times

Let x = 2, y = x·x = 4 and L = y + x = 6. The gradient of L is 1. The `add` gives 1 to y and 1 to x. Then the `mul` gives 1·2 to x for each of its two places. Together x has 1 + 2 + 2 = 5, and indeed 2x + 1 = 5.

**Why this example?** The number x has a short way and a long way to the output, and both must be counted.

### Brute force

For each given entry, run the tape once and carry its effect forward. With 60,000 entries and two million results that is far too slow.

### Optimal

Run the tape once and store the results. Give the last step the gradient 1. Then go from the last step to the first: each step multiplies its own gradient by its local slope and adds that to its operands. If an operand was spread, add the sum over the entries. A step whose gradient was never touched is skipped.

## Writing The Solution

Read the input, call `tape_gradients`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(C), C the lengths of all results together and the extra space is O(C).

Common mistake: Writing the share over the old one with `=`. It works on every chain and fails as soon as one result is used twice.

**One walk back, and every use adds its share.**
