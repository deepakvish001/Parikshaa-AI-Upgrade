## Problem

**How do you run a list of functions on one number, one after another?**

```text
Input      Output
2          30
add 5      10
double 0
2
10 2 1 2
10 0
```

In the first query the rules are add 5 and then double, so 10 becomes 15 and then 30. The second query has an empty list and keeps 10.

## Understand The Problem

- Every item of `rules` is a function that takes one number and returns one number.
- The order of the list changes the answer.

> **Note:** you never need to know what a rule does inside.

## Coming Up With The Solution

### Example 1: two rules in two orders

Take a fine of 4 with the rules add 3 and double. In list order the first call returns 7 and the second returns 14. With the two rules swapped, doubling gives 8 and adding gives 11. The same functions give different results because each one works on what the one before it returned.

**Why this example?** it shows that the order matters and that the result must be carried forward.

### Brute force

You could keep each rule as a word and pick the arithmetic with `if` branches. It does the same amount of work, but each new kind of rule needs a new branch, and here the function never sees any word at all, only the ready functions.

### Optimal

A function is an ordinary value. It can be stored in a list and taken out in a loop, and `rule(fine)` calls it. So keep one variable for the fine, and on each turn assign it the result of the current rule. When the list ends, return it. An empty list never enters the loop, so the fine comes back unchanged.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total m) and the extra space is O(1).

Common mistake: calling every rule on the original fine, so only the last rule has any effect.

**A function can be handed around like any value, and brackets are what run it.**
