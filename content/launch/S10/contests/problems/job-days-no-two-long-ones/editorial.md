## Problem

**Count the splits of the job list into days of at most R hours with no two long days side by side.**

```text
Input     Output
4 3 6     5
2 2 2 3
```

With H = 3 and R = 6 a day of two or three jobs of 2 hours is long. The last job of 3 hours can stand alone as a normal day.

## Understand The Problem

- A day is a block of neighbouring jobs.
- A long day has more than H hours; exactly H is normal.
- The answer can be 0.

> **Note:** The only thing the next day needs to know is whether the last day was long.

## Coming Up With The Solution

### Example 1: two long jobs

Jobs 5 1 5 with H = 3 and R = 5. Each 5 must be alone, since 6 is over R. Days 5, 1, 5: long, normal, long. That is the one way.

**Why this example?** It shows that long days are fine as long as a normal day sits between them.

### Brute force

For each end try every start backwards. With no real limit this is about 5 billion steps.

### Optimal

Let normal[i] and long[i] count plans for the first i jobs by the type of the last day. A normal last day starting after job j may follow anything; a long one only a normal day. Since hours are positive, starts with sum at most H are the range from mid to i-1, and long starts are from low to mid-1. Both pointers only move right, and prefix sums of the two arrays give each range in one subtraction.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:job-days-no-two-long-ones-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: subtracting two remainders without adding the modulus.

**A moving window of DP states is one subtraction of prefix sums.**
