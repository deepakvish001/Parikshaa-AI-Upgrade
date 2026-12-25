## Problem

**For every job, find the expected seconds to type lines l..r in one clean run.**

```text
Input    Output
2 2      10
3 4      4
50 100
1 2
2 2
```

Line 1 takes 3 seconds and works half the time, so 6 seconds are expected. Line 2 is sure, so the whole job takes 6 + 4 = 10.

## Understand The Problem

- A failed line still costs its full time.
- After a mistake the job restarts at line l, not at line 1.
- A job of one line takes t / p on average.

> **Note:** A restart makes later hard lines multiply the cost of everything before them.

## Coming Up With The Solution

### Example 1: two lines of chance one half

Lines of 2 and 6 seconds, both 50 percent. After line 1 the expected time is 2 / 0.5 = 4. Line 2 gives (4 + 6) / 0.5 = 20.

**Why this example?** Adding t / p line by line would give 16, which is too small.

### Brute force

Solve the equations of each job line by line. That is n steps per job, more than 10^9 in total.

### Optimal

If E is the expected time for lines before i, then one attempt at line i happens after E plus t_i seconds. It works with chance p, otherwise all starts again, so the new E is (E + t_i) / p. Unrolled, the answer is the sum of t_i / (p_i · ... · p_r). Store Q_i, the product of 1/p up to i, and prefix sums of t_i / Q_(i-1). The answer is Q_r times a difference of prefix sums.

## Writing The Solution

Read the input, call `typingTimes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:typist-restarts-page-block-que-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: treating each line alone and adding t / p.

**A restart turns into "add, then divide", and that unrolls into prefix sums.**
