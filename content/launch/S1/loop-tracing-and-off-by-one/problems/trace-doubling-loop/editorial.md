## Problem

**Read a whole number `n` from 0 to 10^18. Run the program `x = 1; count = 0; while (x <= n) { x = 2 * x + 1; count = count + 1; }` and print the final `x` and `count`.**

```text
Input:  20
Output: 31 4
```

This problem is about one skill from the lesson: tracing a loop. The program is only 4 lines, but its result is hard to guess. Daksh wants the class to stop guessing and run the loop on paper, one row per round. Then the code is a straight copy of the board, with two traps to watch: the `<=` in the condition, and the size of `x`.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit variable.

- Can `n` be 0? **Yes.** Then `1 <= 0` is false at once. The loop runs 0 rounds and the output is `1 0`.
- Can `x` be exactly equal to `n`? **Yes,** for example `n` = 7. Then `7 <= 7` is true, so the loop runs 1 more round.
- Does the loop always end? **Yes.** `x` more than doubles each round, so it passes any `n` after at most 59 rounds.
- Can `x` pass 2^31 − 1? **Yes.** For `n` = 10^18, the final `x` is about 1.15 × 10^18.

**Output.** One line: the final `x`, a space, and the final `count`.

**Process.** Start at `x = 1` and `count = 0`. While `x <= n`, change `x` to `2 * x + 1` and add 1 to `count`. Print both when the loop stops.

> **Note:** The values of `x` are 1, 3, 7, 15, 31, and so on. Each one is 1 less than a power of 2. A trace table shows this pattern after 3 or 4 rows. A guess almost never does.

## Coming Up With The Solution

Let us trace the board program for a few values of `n`.

**Example 1:** `20` → `31 4`

Why this example? It is the first sample. The loop runs 4 rounds: `x` goes 1, 3, 7, 15, 31. Only 31 is above 20, so the loop stops there.

**Example 2:** `7` → `15 3`

Why this example? Here `x` becomes exactly 7. The check `7 <= 7` is true, so one more round runs and `x` becomes 15. A program with `x < n` stops early and prints `7 2`.

**Example 3:** `0` → `1 0`

Why this example? It is the smallest input. The loop body never runs, so the answer is the starting values. A loop can run 0 times, and the program must still print something.

**Example 4:** `10^18` → `1152921504606846975 59`

Why this example? It is the largest input. The final `x` is 2^60 − 1, far above 2^31 − 1. In an `int` the program breaks. In a 64-bit type it is fine, because 2 × 10^18 + 1 is still below the 64-bit limit of about 9.2 × 10^18.

**Observations.**

- The loop does not count to `n`. It jumps. Even for the largest `n`, it runs only 59 rounds.
- The loop stops on the first `x` that is **above** `n`. So the printed `x` is always bigger than `n`.
- `count` is the number of values of `x` that were at most `n`.
- The biggest possible `x` is 2 × `n` + 1. This happens when the old `x` was exactly `n`. That bound tells us which type is safe.

### Brute force

The trace table shows a pattern: after `c` rounds, `x` is 2^(c+1) − 1. So we can skip the program and test values of `c`:

```text
READ n
c ← 0
WHILE 2^(c+1) - 1 <= n:
    c ← c + 1
PRINT 2^(c+1) - 1, c
```

This is correct, but it works only because we found the pattern first. If Daksh changes one line on the board, the pattern changes too. It is also easy to put the `+ 1` in the wrong place.

### Optimal

Copy the board program exactly, and only choose the right types:

```text
READ n
x ← 1
count ← 0
WHILE x <= n:
    x ← 2 * x + 1
    count ← count + 1
PRINT x, count
```

Both ways take O(log n) rounds. The copy is better, because it does not depend on a pattern you found by hand. When you are asked "what does this loop print?", the safest code is the loop itself.

**A wrong turn: `x < n`.** When you type the program from memory, `<` and `<=` look alike. They differ only when `x` is exactly `n`. For `n` = 20 both give `31 4`, so the first sample passes. For `n` = 7 the `<` version prints `7 2`. This is a typical off-by-one: right on most inputs, wrong exactly at the edge.

**Another wrong turn: an `int` for `x`.** For `n` above 2^31 − 1, `x` reaches 2147483647 and the loop still runs. Then `2 * x + 1` does not fit. In Java it wraps to -1, and `-1 <= n` is true forever, so the program never ends.

> **Note:** Before you choose a type, ask "what is the largest value this variable can hold?" Here it is 2 × `n` + 1, not `n`. The variable that grows needs the big type.

## Writing The Solution

Check these before you submit:

- Do `x` and `count` start at 1 and 0, exactly as on the board?
- Is the condition `x <= n`, with the equals sign?
- Is `x` a 64-bit type (`long long`, `long`, or `BigInt` in JavaScript)?
- Is the order inside the loop the same as on the board?
- Are `x` and `count` printed after the loop, on one line with one space?

[[code-tabs]]

The JavaScript tab uses `BigInt`, written with an `n` after each number, like `2n`. A plain `Number` holds every whole number only up to 2^53, and our `x` goes up to about 2^60.

## Testing / Reflection

Let us dry-run the code on the first sample, `20`.

[[visual:doubling-dry-run]]

| Round | x before | x <= 20? | x after | count after |
|---|---|---|---|---|
| 1 | 1 | yes | 3 | 1 |
| 2 | 3 | yes | 7 | 2 |
| 3 | 7 | yes | 15 | 3 |
| 4 | 15 | yes | 31 | 4 |
| 5 | 31 | no: stop | – | – |

After round 4, `x` is 31. The check `31 <= 20` is false, so the program prints `31 4`.

**What is the time complexity?** O(log n): `x` roughly doubles each round, so the number of rounds grows with the number of binary digits of `n`, at most 59 here.

**What is the space complexity?** O(1): only 3 variables.

**Interesting observations.**

- The printed `count` is the number of binary digits of `n + 1`, minus 1. You do not need this fact, but a trace table is how you would find it.
- Values of `n` like 1, 3, 7, 15 and 63 are the dangerous tests, because `x` lands exactly on them. Good tests for a loop sit right on its edge.
- The loop never needs more than 59 rounds, so speed is never a problem. Only correctness is.

**Common mistakes.**

- Writing `x < n` instead of `x <= n`.
- Keeping `x` in an `int`, so it wraps and the loop runs forever.
- Using `Number` instead of `BigInt` in JavaScript, which changes the last digits.
- Printing inside the loop, so many lines come out instead of one.
- Swapping the two lines in the body. Here it does not change the answer, but on a board program you should copy the order anyway.

> **Note:** A trace with `n` = 7 takes 1 minute and catches the `<` bug. A trace with `n` = 20 does not. Always trace the case where the loop variable hits the limit exactly.

**Related problems.** `fix-the-sum-loop` gives you a loop with an off-by-one bug to find by tracing. `lift-floors-passed` asks you to set both ends of a loop exactly, going up or down.

**Interview follow-up.** What if the line were `x = 3 * x + 1`? Trace it for `n` = 20 and check whether a 64-bit type is still safe for `n` = 10^18. The largest `x` becomes about 3 × 10^18, which still fits. Then ask what limit on `n` would make it overflow.

**To know what a loop prints, trace it row by row, check the case where the variable equals the limit, and give the growing variable a type big enough for its last value.**
