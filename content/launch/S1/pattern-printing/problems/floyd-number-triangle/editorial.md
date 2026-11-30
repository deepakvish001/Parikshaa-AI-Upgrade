## Problem

**Mithilesh keeps flower pots on a stand with `n` steps (1 ≤ n ≤ 100). Step `i` has `i` pots. One counter numbers all the pots and never starts again. Print the stand: line `i` has the `i` numbers of step `i`, with 1 space between 2 numbers.**

```text
Input:  4
Output: 1
        2 3
        4 5 6
        7 8 9 10
```

In the lesson you printed the row-column triangle, where row `i` prints `1 2 ... i`. This problem has the same shape, but the value printed is different. Each number is 1 more than the number printed just before it, even when the line changes. So the whole job is to decide **where the counter lives** in your code.

## Understand The Problem

**Input.** One line with one whole number `n`. The starter has already read it.

**Output.** Exactly `n` lines.

- How many numbers are on line `i`? Exactly `i`. Line 1 has 1 number and line `n` has `n` numbers.
- Which number starts line `i`? The number right after the last number of line `i - 1`. Line 2 starts at 2, line 3 at 4, line 4 at 7.
- What is the last number of all? Every step adds its pots, so it is 1 + 2 + ... + n = n × (n + 1) / 2. For `n = 4` that is 10, and for `n = 100` it is 5050.
- What goes between 2 numbers? Exactly 1 space. Numbers like 10 or 5050 have more digits, but we do **not** pad them. The rows are not lined up in columns.
- Is there a space before the first number of a line? **No.** The left edge is straight.

> **Note:** The judge ignores spaces at the end of a line, but it does not ignore a missing space or 2 spaces in the middle. `4 5 6` is right, and `456` or `4  5 6` is wrong.

## Coming Up With The Solution

Think of it as the frame from the lesson: an outer loop for rows, an inner loop for the places in a row. The inner loop prints one number per place. The only question is which number.

If the inner loop prints `j`, every line restarts at 1. That is the lesson's pattern, not ours. We need a number that keeps growing across lines. So we keep a separate variable `k`. We set it to 1 **once, before both loops**. Every time we print a number, we print `k` and then add 1 to it. Because nothing ever resets `k`, line 2 starts where line 1 stopped.

**Example 1:** `n = 3` → `1`, `2 3`, `4 5 6`

Why this example? It is the first sample. It shows the counter crossing 2 line breaks without restarting.

**Example 2:** `n = 5` → the last line is `11 12 13 14 15`

Why this example? It is the second sample. The numbers get 2 digits in the last line. We still print 1 space between them and nothing extra.

**Example 3:** `n = 1` → `1`

Why this example? The smallest case. The outer loop runs once and the inner loop runs once, so there is never a space at all.

**Example 4:** `n = 2` → `1`, `2 3`

Why this example? It catches the counter that moves only once per line. That code prints `1`, `2 2`, which looks close but is wrong.

| line `i` | numbers printed | `k` after the line |
|---|---|---|
| 1 | 1 | 2 |
| 2 | 2 3 | 4 |
| 3 | 4 5 6 | 7 |
| 4 | 7 8 9 10 | 11 |

**Observations.**

- After line `i`, the counter has moved `1 + 2 + ... + i` times. So line `i` starts at `i × (i - 1) / 2 + 1`. You do not need this formula, but it is a good check.
- The counter is increased exactly once per number printed, never once per line.
- The whole output for `n = 100` has 5050 numbers, which is well under any output limit.

### Brute force

A slower but very literal way: forget the running counter. For each line `i`, first count how many pots sit on the steps above it with its own small loop: `before = 1 + 2 + ... + (i - 1)`. Then line `i` prints `before + 1`, `before + 2`, up to `before + i`.

```text
READ n
FOR i FROM 1 TO n:
    before ← 0
    FOR r FROM 1 TO i - 1:
        before ← before + r
    FOR j FROM 1 TO i:
        print before + j, with 1 space before it if j > 1
    print a line break
```

It is right, and it is a nice way to check your answer by hand. But it does extra work on every line: the sum above line `i` is counted again from scratch, even though the line before already knew it.

### Optimal

Keep one counter and let it run.

```text
READ n
k ← 1
FOR i FROM 1 TO n:
    FOR j FROM 1 TO i:
        IF j > 1 THEN print " "
        print k
        k ← k + 1
    print a line break
```

**A wrong turn: setting `k = 1` inside the outer loop.** It looks tidy to start each row fresh. But then line `i` prints `1 2 ... i`, the lesson's pattern. Only line 1 is right. The fix is to move the line `k = 1` above the outer loop.

**Another wrong turn: `k++` after the inner loop.** Here `k` grows once per line, not once per number. Line 3 becomes `3 3 3`. The fix is to put `k++` inside the inner loop, right after printing `k`.

> **Note:** Print the space **before** a number when `j > 1`, not after every number. Then no line ends with a space, and you never need to remove one.

## Writing The Solution

Check these before you submit:

- Is `k = 1` written once, before the outer loop?
- Is `k++` inside the inner loop, right after the print?
- Does the inner loop run `j` from 1 to `i`, so line `i` has `i` numbers?
- Is the space printed only when `j > 1`?
- Does every line end with a line break?
- For `n = 4`, is your last line `7 8 9 10`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `n = 3`.

[[visual:floyd-number-triangle-dry-run]]

| `i` | `k` at start of line | printed | `k` at end of line |
|---|---|---|---|
| 1 | 1 | `1` | 2 |
| 2 | 2 | `2 3` | 4 |
| 3 | 4 | `4 5 6` | 7 |

The counter is 7 when the program ends, which is 1 more than the last number printed. That is a quick sanity check: the last number is `k - 1`, and it must equal `n × (n + 1) / 2`.

**What is the time complexity?** The program prints 1 + 2 + ... + n numbers, and does a fixed amount of work for each one. That is n × (n + 1) / 2 steps, so O(n^2). For `n = 100` it is 5050 numbers.

**What is the space complexity?** O(1) extra: just `n`, `i`, `j` and `k`. The brute force is also O(n^2) in time, but it does about twice the work, because it counts the rows above every line again.

**Interesting observations.**

- The first number of each line, 1, 2, 4, 7, 11, grows by 1, then 2, then 3, then 4. The gap grows because each line is one longer than the last.
- The last number of each line, 1, 3, 6, 10, 15, is the running sum `1 + 2 + ... + i`.
- Fixed 1-space gaps make the right side ragged once numbers reach 2 digits. That is expected.

**Common mistakes.**

- Restarting `k` in every line.
- Moving `k` once per line instead of once per number.
- 2 spaces between numbers, or no space at all.
- A space at the start of each line.
- Printing `j` or `i` instead of `k`.

> **Note:** When a value must carry across lines, its variable must live outside the outer loop. When it must restart each line, it lives inside the outer loop but outside the inner one. Decide this first.

**Related problems.** `zero-one-triangle` uses the same triangle frame, but the value comes from `i + j`. `upside-down-pyramid` changes the shape, with spaces before the stars.

**Interview follow-up.** How would you print the same numbers but with line `i` written right to left, like `3 2` and `6 5 4`? Compute the start of the line, `i × (i - 1) / 2 + 1`, and count down from `start + i - 1`. The counter idea still works if you first jump to the end of the line.

**Set the counter once before both loops, move it once per number, and print 1 space only between 2 numbers.**
