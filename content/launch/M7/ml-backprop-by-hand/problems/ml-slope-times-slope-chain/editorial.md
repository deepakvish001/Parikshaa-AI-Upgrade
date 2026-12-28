## Problem

**For a chain of one-number steps, find the final mark and its slope at every stage.**

```text
Input         Output
2             4.000000
2.00 3        12.000000 4.000000 4.000000 1.000000
times 3.00    5.000000
add -4.00     0.000000 1.000000 1.000000
square 0.00
-1.00 2
relu 0.00
add 5.00
```

In case 1 the stages are 2, 6, 2, 4. The slopes from the end are 1, then 1 times 4, then 4 times 1, then 4 times 3, which is 12.

## Understand The Problem

- There is one slope more than there are steps, because the input is a stage too.
- The last slope is always 1: the mark moves exactly as much as itself.
- A slope of 0 means that a tiny move at that stage is lost on the way.

> **Note:** The local slope belongs to the number that went into the step. For `square` that is twice the entering number, not twice the result.

## Coming Up With The Solution

### Example 1: a chain of three

Take 1, `add` 2, `square`, `times` 10. The stages are 1, 3, 9, 90. Going back: 1, then 10, then 10 times 6 = 60, then 60 times 1 = 60. Pushing 1 up to 1.01 gives 90.601, close to 60 times 0.01 more.

**Why this example?** The small push confirms the slope 60 without any calculus.

### Brute force

Start a move at each stage and send it through all later steps. With 1000 steps that repeats about 500,000 steps for one chain.

### Optimal

All stages share the same tail of the chain. So go forward once and store the number entering each step. Then start with 1 and go from the last step to the first. At each step multiply the incoming slope by the local slope and write the product down. Each step is visited twice in all.

## Writing The Solution

Read the input, call `chain_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k) and the extra space is O(k).

Common mistake: Working out the local slope from the number that left the step. It looks right for `add` and `times` and fails for `square`.

**Slope before a step is slope after it times the step's own slope.**
