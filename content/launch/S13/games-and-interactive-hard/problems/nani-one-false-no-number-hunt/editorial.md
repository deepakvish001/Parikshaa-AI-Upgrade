## Problem

**Find the number with the fewest questions, when a yes is always true and one no may be false.**

```text
Input     Output
6 4 2 1   2
          4
          3 1 2 3
          4 4 1 2 3
          2 1 2
          1 1
```

Her number is 2. The first no is the false one, so 1, 2, 3 stay possible as used numbers. Then she says yes, yes and no. After reading 1, 2 and then 1 alone, only 2 is left.

## Understand The Problem

- A yes throws out all numbers that are not on the list.
- A no throws out a number only at its second time on a list with answer no.
- Your number must be the only one left.

> **Note:** The lists need not be ranges. Any set of numbers may be read.

## Coming Up With The Solution

### Example 1: why a no is weaker

Two numbers, 1 and 2. You read 1 and hear no. Number 2 fits, and number 1 fits if this no was false. You read 1 again. A yes means 1. A second no means 2. So two numbers need two questions.

**Why this example?** It shows that the numbers of a list do not vanish after a no. They only become used.

### Brute force

Try every way to split both kinds of numbers, for every state of the game. With 774 numbers there are far too many pairs of counts.

### Optimal

Let there be `a` fresh and `b` used numbers and `r` questions left. We only need the largest `b` that is still possible for each `a`: `room[r][a]`. We read `x` fresh and `y` used ones. After a yes, `y` can be up to `room[r-1][x]`. After a no, `b - y + x` can be up to `room[r-1][a-x]`. Add both: `b` can be up to `room[r-1][x] + room[r-1][a-x] - x`. Take the best `x`, and remember it. Then play by this table: it fits any answers, also those of a Nani who decides late.

## Writing The Solution

Read the input, call `findNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nani-one-false-no-number-hunt-run]]

The time complexity is O(q · n²) and the extra space is O(q · n).

Common mistake: using one fixed weight for a fresh number. Its worth depends on how many answers will be yes, so no single weight is right.

**When the two answers are not equally strong, do not cut into equal halves; compute the split.**
