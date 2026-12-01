## Problem

**Read a whole number `n` from 1 to 1000. Print `n`, then `n - 1`, and so on down to 1, one number per line. Then print `LIFTOFF` on its own line.**

```text
Input:  3
Output: 3
        2
        1
        LIFTOFF
```

This is the first loop problem of the chapter. You cannot write one print for each number, because `n` changes from test to test and can be as big as 1000. You need one print inside a `while` loop, and the loop must stop at exactly the right moment. The whole skill is in the three parts of the loop: where `i` starts, when the loop stops, and how `i` changes.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into an `int` called `n`.

- Can `n` be 1? **Yes.** Then the output is `1` and then `LIFTOFF`: 2 lines.
- Can `n` be 1000? **Yes.** Then the output has 1001 lines: 1000 numbers and the word.
- Is 0 printed? **No.** The countdown ends at 1. The line after 1 is `LIFTOFF`.
- Is `LIFTOFF` printed only once? **Yes,** after the loop, never inside it.

**Output.** `n + 1` lines. The first `n` lines hold the numbers from `n` down to 1. The last line is the word `LIFTOFF` in capital letters.

**Process.** Start a counter at `n`. While it is at least 1, print it and make it 1 smaller. When the loop ends, print the word.

> **Note:** The number of rounds is not fixed in the code. It comes from the input. For `n` = 5 the loop runs 5 rounds; for `n` = 1000 it runs 1000 rounds. The same 4 lines of code handle both.

## Coming Up With The Solution

Let us count down by hand, the way Yamini does on the school ground.

**Example 1:** `5` → 5, 4, 3, 2, 1 (one per line), then `LIFTOFF`

Why this example? It is the first sample. It shows the full pattern: 5 rounds, each printing one number, and the word only after the last round.

**Example 2:** `1` → 1, then `LIFTOFF`

Why this example? It is the smallest input. The loop runs exactly 1 round. A loop with the condition `i > 1` runs 0 rounds here and prints only `LIFTOFF`.

**Example 3:** `2` → 2, 1, then `LIFTOFF`

Why this example? It catches the same mistake in a quieter way. With `i > 1` the program prints 2 and then `LIFTOFF`. The 1 is missing, and the output looks almost right.

**Example 4:** `1000` → 1000 numbers, then `LIFTOFF`

Why this example? It is the largest input. It checks that the loop really depends on `n`, not on a number typed into the code. 1000 rounds take almost no time.

**Observations.**

- The numbers go down by exactly 1 each time, so the change is `i--` (or `i = i - 1`).
- The first number printed is `n`, so the start is `i = n`.
- The last number printed is 1, so the loop must still run when `i` is 1. The condition is `i >= 1`.
- After the round that prints 1, `i` becomes 0, and `0 >= 1` is false. That is the moment the loop stops.

### Brute force

A more literal way is to count the rounds upward and work out the number from the round:

```text
READ n
k ← 0
WHILE k < n:
    PRINT n - k
    k ← k + 1
PRINT "LIFTOFF"
```

On round 0 it prints `n`, on round 1 it prints `n - 1`, and on the last round, when `k = n - 1`, it prints 1. It is correct, but you must think about two things at once: the round number and the printed number. That makes it easier to get one of them wrong.

### Optimal

Let the loop variable be the number itself:

```text
READ n
i ← n
WHILE i >= 1:
    PRINT i
    i ← i - 1
PRINT "LIFTOFF"
```

Both ways do `n` rounds. The second is shorter, and each part of the loop reads like the story: start at `n`, go on while a number is left, step down by 1.

**A wrong turn: `i > 1`.** Many beginners think "stop at 1" and write `while (i > 1)`. But the condition says when to **keep going**, not when to stop. With `i > 1`, the round for 1 never runs: when `i` is 1, `1 > 1` is false. For `n` = 5 the output is 5, 4, 3, 2 and then `LIFTOFF`. One number is lost.

**Another wrong turn: counting up.** Some write `i = 1` and `while (i <= n)` with `i++`. Every number is there, but in the wrong order: 1, 2, 3, 4, 5. A countdown goes down. For `n` = 1 it even looks right, which is why one test is not enough.

> **Note:** Read the condition aloud as "keep going while …". For this problem: "keep going while `i` is at least 1". If that sounds wrong for the last number, the condition is wrong.

## Writing The Solution

Check these before you submit:

- Does `i` start at `n`, not at 1 or 0?
- Is the condition `i >= 1` (or `i > 0`), so that 1 is printed?
- Does `i` go down by 1 inside the loop? Without it the loop never ends.
- Is `LIFTOFF` printed after the closing `}`, not inside the loop?
- Is every number on its own line?
- Is the word spelled `LIFTOFF`, all capitals, with no space?

[[code-tabs]]

The Java tab collects the lines in a `StringBuilder` and prints once at the end, as the lesson showed. For 1000 lines, `System.out.println` inside the loop would also be fine, but the habit pays off later with bigger outputs.

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:countdown-dry-run]]

| Round | i before | printed | i after | i >= 1 next? |
|---|---|---|---|---|
| 1 | 5 | 5 | 4 | yes |
| 2 | 4 | 4 | 3 | yes |
| 3 | 3 | 3 | 2 | yes |
| 4 | 2 | 2 | 1 | yes |
| 5 | 1 | 1 | 0 | no: stop |

After round 5, `i` is 0, the check fails, and the program prints `LIFTOFF`. That is 6 lines in all, exactly `n + 1`.

**What is the time complexity?** O(n): the loop runs `n` rounds, and each round does one print and one subtraction. For `n` = 1000 that is tiny.

**What is the space complexity?** O(1) for the variables, plus the output itself.

**Interesting observations.**

- The value of `i` after the loop is always 0. The loop stops on the first value that breaks the condition.
- For whole numbers, `i >= 1` and `i > 0` mean the same thing. Pick the one that reads most clearly to you.
- The number of rounds is the first value minus the last value, plus 1: here `n - 1 + 1`, which is `n`. This small rule helps you check any counting loop.

**Common mistakes.**

- Writing `i > 1`, so the 1 is lost.
- Counting up instead of down.
- Forgetting `i--`, so the program prints `n` forever and gets Time Limit Exceeded.
- Writing `i++` by habit, so `i` grows, the condition stays true, and the loop never ends.
- Printing `LIFTOFF` inside the loop, so it appears after every number.
- Putting all the numbers on one line when the output asks for one per line.

> **Note:** When a loop goes down, the change must be a minus. When it goes up, a plus. Check that the change moves `i` towards making the condition false.

**Related problems.** `sum-first-n-while` uses the same counting loop, but adds the numbers into a total instead of printing them. `table-of-n` runs a counter from 1 to 10 and prints a line for each step.

**Interview follow-up.** How would you count down in steps of 2, like 10, 8, 6, and so on? Change only the update to `i = i - 2`. Then ask: what if `n` is odd? Trace `n` = 5 by hand and decide whether the loop should print 1. A small change to one part of a loop needs a fresh check of the other two parts.

**A countdown loop starts at `n`, keeps going while `i >= 1`, steps down by 1 each round, and prints the last word only after the loop ends.**
