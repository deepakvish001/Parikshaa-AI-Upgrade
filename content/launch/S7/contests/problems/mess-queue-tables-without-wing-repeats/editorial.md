## Problem

**Count the ways to cut the queue into pieces of length at least 2 in which all wings differ.**

```text
Input       Output
5           2
1 2 3 4 1
```

In 1 2 3 4 1 the two 1s must be at different tables. The first table can take two or three students.

## Understand The Problem

- A plan is fixed by the places where tables start.
- A table may not contain the same wing twice, and it needs 2 students.
- The count is taken modulo 1000000007, and 0 is a real answer.

> **Note:** With all wings different, the number of plans grows like the Fibonacci numbers.

## Coming Up With The Solution

### Example 1: a repeat in the middle

Take 7 8 9 7. plans for 0 students is 1. For 1 student it is 0. For 2 students the table (7 8) gives 1. For 3 students only (7 8 9) works, so 1. For 4 students the wing 7 repeats, so the last table starts at place 2 or later: (9 7) after plans 1, or (8 9 7) after plans 0. The total is 1.

**Why this example?** The second 7 pushes the left end forward, and that removes the start at the front.

### Brute force

Try every length of the first table and recurse. The number of plans grows exponentially, so this cannot reach 100000.

### Optimal

Let `plans[i]` count the plans for the first `i` students. The last table is places `j+1..i` with `j <= i-2`, and its wings are different when `j >= left`. Here `left` is the largest earlier place of any repeated wing up to `i`, and it only grows. So `plans[i]` is the sum of `plans[left..i-2]`, which prefix sums give in one step.

## Writing The Solution

Read the input, call `seatingPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mess-queue-tables-without-wing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: setting `left` from the newest wing only, or forgetting to add the modulus after a subtraction.

**When the allowed starts form one range, keep prefix sums of the table.**
