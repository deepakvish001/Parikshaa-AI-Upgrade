## Problem

**Count the orders of 1 cm and 2 cm pieces that cover an edge of length n.**

```text
Input   Output
6       13
```

For 6 cm the counts grow 1, 2, 3, 5, 8, 13 as the length goes from 1 to 6, so the answer is 13.

## Understand The Problem

- Only the order of the lengths matters, not which piece of the box is picked.
- `1 2` and `2 1` are two different ways.
- The count grows very fast, so it is taken modulo `1000000007`.

> **Note:** This is the first ladder of dynamic programming: recursion, then a table, then two variables.

## Coming Up With The Solution

### Example 1: a 4 cm edge

Length 1 has 1 way and length 2 has 2 ways. Length 3 ends with a 1 cm piece after 2 cm (2 ways) or a 2 cm piece after 1 cm (1 way), so 3. Length 4 is 3 + 2 = 5.

**Why this example?** Each new number uses only the two numbers before it.

### Brute force

Try both pieces at every position. The same remaining length is solved again and again, so the calls roughly double with each step. For 100000 cm this can never finish.

### Optimal

Look at the last piece. If it is 1 cm, the rest is any covering of length `i - 1`. If it is 2 cm, the rest is any covering of length `i - 2`. These two groups do not overlap, so add them. Go from short lengths to long ones and remember only the last two answers.

## Writing The Solution

Read the input, call `laceWays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lace-strip-two-piece-ways-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: taking the modulo only at the end. The numbers overflow long before that.

**Ask what the last piece was, and the answer splits into smaller answers.**
