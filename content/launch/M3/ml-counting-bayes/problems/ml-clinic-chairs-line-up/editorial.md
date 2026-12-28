## Problem

**Count the ways to fill `k` chairs from `n` patients, once with order and once without.**

```text
Input   Output
3       60 10
5 3     4 4
4 1     0 0
2 3
```

For 5 patients and 3 chairs the line-ups are 5 * 4 * 3 = 60, and each group of three is there 6 times, so there are 10 groups.

## Understand The Problem

- The chairs are numbered, so two people changing places make a new line-up.
- In a group only the names matter.
- With 0 chairs both answers are 1, and with too many chairs both are 0.

> **Note:** The two counts are often called permutations and combinations. The question to ask is always the same: does a change of order give something new?

## Coming Up With The Solution

### Example 1: four patients and two chairs

Chair 1 has 4 choices and chair 2 has 3, so there are 12 line-ups. The group {A, B} is in the list as AB and as BA, twice. So there are 12 / 2 = 6 groups: AB, AC, AD, BC, BD, CD.

**Why this example?** It is small enough to write out in full, so you can check the division with your own eyes.

### Brute force

Let patients arrive one by one. The new patient stays out or takes a place, and the count is the sum of the two cases. It uses only additions and small products, about `n * k` steps.

### Optimal

Multiply `n`, `n - 1`, and so on for `k` chairs. If `k` is more than `n`, one factor is 0 and the product becomes 0 by itself. Multiply 1 to `k` for the orders, and divide with `//`. The division never leaves a remainder.

## Writing The Solution

Read the input, call `seat_counts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(1).

Common mistake: Using floats or NumPy integers. A float keeps about 16 digits and a 64 bit integer wraps around, both without an error.

**Count with order first, then divide by the orders of one group.**
