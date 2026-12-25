## Problem

**For every student say the change, the shortage, or that the amount is exact.**

```text
Input   Output
4       CHANGE 15
35 50   SHORT 15
40 25   EXACT
20 20   SHORT 15
15 0
```

The first bill is 35 and 50 was given, so CHANGE 15. The second bill is 40 and 25 was given, so SHORT 15.

## Understand The Problem

- `t` is the number of students.
- On each line the bill comes first and the money second.
- The amount printed is always positive.

> **Note:** The order matters: swapping the two numbers turns change into shortage.

## Coming Up With The Solution

### Example 1: two quick customers

Take the bills and payments 60 and 100, then 30 and 20. In the first, 100 is larger, so the answer is CHANGE 40. In the second, 20 is smaller than 30, so the answer is SHORT 10.

**Why this example?** It shows both directions of the subtraction.

### Brute force

Compute `m - b` for every student, then use its sign to choose the word and its absolute value as the number. It is the same work in another form.

### Optimal

Read t. Repeat t times: read b and m. If m is larger, print CHANGE and `m - b`. Else if m is smaller, print SHORT and `b - m`. Otherwise print EXACT. Each answer can be printed right away, because no case depends on another.

## Writing The Solution

Read the input, call `counterAnswer`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:canteen-counter-change-or-shor-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: printing CHANGE 0 when the amounts are equal.

**Solve one case inside a loop, and the loop solves all of them.**
