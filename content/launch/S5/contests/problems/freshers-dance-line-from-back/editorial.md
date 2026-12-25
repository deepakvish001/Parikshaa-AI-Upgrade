## Problem

**Name the student `k`-th from the back of the line that holds `x`, or answer `-1`.**

```text
Input         Output
6 2 3         3
3 0 2 1 0 5
```

The line of student 2 is `2, 3, 1, 4`, so counting from the back gives 4, 1, 3.

## Understand The Problem

- `ahead` points towards the leader.
- There can be many lines; only the one with `x` matters.
- The last student is 1st from the back.

> **Note:** No one is held by two students, so each student has at most one person behind.

## Coming Up With The Solution

### Example 1: one line of five

The line is `5, 2, 4, 1, 3` from front to back, `x` is 2 and `k` is 2. From 2 walk back: 4, 1, 3. Now one step forward gives 1, the 2nd from the back.

**Why this example?** `x` is near the front, so a program that counts from `x` gives a wrong student.

### Brute force

For each step search the whole list for the student who holds the current one. With 100000 students that is 10^10 looks.

### Optimal

One pass builds `behind[ahead[i]] = i`. Walk `behind` from `x` to the last student, then walk `ahead` `k - 1` times. Reaching `0` means the line is too short.

## Writing The Solution

Read the input, call `fromBack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:freshers-dance-line-from-back-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: taking `k` steps instead of `k - 1`.

**When the links point the wrong way, build the reverse links first.**
