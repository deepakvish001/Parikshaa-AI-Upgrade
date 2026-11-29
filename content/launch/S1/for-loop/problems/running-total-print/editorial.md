## Problem

**You get `n` water changes in litres (1 ≤ n ≤ 50000), each from −1000000000 to 1000000000. After each change, print the total of all changes so far, one total per line. Keep the total in a 64-bit box.**

```text
Input:  5
        300 -120 0 450 -700
Output: 300
        180
        180
        630
        -70
```

This is the classic running total, but with a print in every round. The loop adds one change and then shows the new total at once. The 2 traps are the order of "add" and "print", and the size of the total.

## Understand The Problem

**Input.** The first line has `n`. The starter has already read it. The second line has the `n` changes, which you read inside the loop, one per round.

- Can a change be 0? **Yes.** Then the total stays the same, and you print the same number again.
- Can the total become negative? **Yes.** If more water goes out than comes in, the total is below 0. Print it with its minus sign.
- How big can the total get? Up to 50000 × 1000000000 = 5 × 10^13 in size. The largest `int` is 2147483647, about 2.1 × 10^9. So the total needs a `long long` (`long` in Java).

**Output.** Exactly `n` lines. Line `k` is the sum of the first `k` changes.

**Process.** Start `total` at 0. For each change: add it, then print `total`.

> **Note:** Each single change fits in an `int`, but the total does not. The box for the total must be 64-bit even when the numbers you read are small enough for 32 bits.

## Coming Up With The Solution

Let us work out a few lists by hand.

**Example 1:** `300 -120 0 450 -700` → `300`, `180`, `180`, `630`, `-70`

Why this example? It is the first sample and it has every kind of change. 300 comes in, 120 goes out, nothing moves, 450 comes in, and 700 goes out. The total ends at −70, below the start. The 0 makes 2 equal lines in a row, which is right.

**Example 2:** `1000000000 1000000000 1000000000` → `1000000000`, `2000000000`, `3000000000`

Why this example? It is the second sample, and it is about size. 2000000000 still fits in an `int`, but 3000000000 does not. A program with an `int` total prints a wrong, negative number on the 3rd line. With a `long long` it prints 3000000000.

**Example 3:** `-5` → `-5`

Why this example? With 1 change there is 1 line. A program that prints before adding would print 0 here, the total before any change.

**Example 4:** `1000000000 -1000000000 1000000000 -1000000000` → `1000000000`, `0`, `1000000000`, `0`

Why this example? The total jumps up and down by the largest amount. It never grows big, so it tests the signs, not the size. It checks that you add negative numbers correctly.

Here is the trace of Example 1.

| hour | x | total after | printed |
|---|---|---|---|
| 1 | 300 | 300 | 300 |
| 2 | -120 | 180 | 180 |
| 3 | 0 | 180 | 180 |
| 4 | 450 | 630 | 630 |
| 5 | -700 | -70 | -70 |

**Observations.**

- The total after hour `k` is the total after hour `k − 1`, plus change `k`. So each line needs only the last total and one new number.
- There is exactly one line per change, so the output has `n` lines. No extra line at the start for 0, no line missing at the end.
- The last line is the sum of all changes. If you only printed that one, you would have the plain sum problem.

### Brute force

The literal way follows the meaning of each line: "the sum of the first `k` changes". For every `k`, add up changes 1 to `k` again from the start.

```text
READ n and the n changes
FOR k FROM 1 TO n:
    s ← 0
    FOR j FROM 1 TO k:
        s ← s + change j
    PRINT s
```

It has a loop inside a loop, which comes in a later chapter. It does about `n × n / 2` additions, which is 1.25 × 10^9 for `n = 50000`. Far too slow. But it never reuses a total, so it is a good independent check for small inputs.

### Optimal

```text
READ n
total ← 0
FOR i FROM 1 TO n:
    READ x
    total ← total + x
    PRINT total
```

Each round reads one change, adds it, and prints. The old total is reused, so each line costs only one addition.

**A wrong turn: printing before adding.** If the 2 lines are swapped, the first line printed is 0, the total before anything happened. Every line is one hour late, and the real last total is never printed. For the first sample this prints `0`, `300`, `180`, `180`, `630`.

**Another wrong turn: an `int` total.** It passes the first sample and many small tests. But once the total passes 2147483647, it wraps around to a large negative number. For the second sample the 3rd line becomes −1294967296 instead of 3000000000.

> **Note:** Inside the loop the order is: read, add, print. Say it out loud while you type the 3 lines. Swapping add and print is the most common bug in running-total problems.

## Writing The Solution

Check these before you submit:

- Is `total` a `long long` (Java `long`) and does it start at 0?
- Does the loop run exactly `n` rounds?
- Is each change read inside the loop?
- Is the change added before the total is printed?
- Is each total on its own line?
- In C, is the total printed with `%lld`?
- For speed in Java, are the lines collected in a `StringBuilder` and printed once?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:running-total-dry-run]]

| Step | i | x | total | printed so far |
|---|---|---|---|---|
| start | – | – | 0 | – |
| round 1 | 1 | 300 | 300 | 300 |
| round 2 | 2 | -120 | 180 | 300, 180 |
| round 5 | 5 | -700 | -70 | 5 lines |

After 5 rounds, 5 lines have been printed, and the last one is −70.

**What is the time complexity?** O(n): one read, one addition and one print per round. The brute force is O(n²).

**What is the space complexity?** O(1) for the numbers: just `total` and `x`. (The output itself has `n` lines, but we do not keep the changes.)

**Interesting observations.**

- These totals have a name: prefix sums. Later, when you learn arrays, you will store them, and then the sum of any stretch of hours is a single subtraction.
- If you know 2 printed lines, you can get back a change: change `k` = line `k` − line `k − 1`. The running total and the changes carry the same information.

**Common mistakes.**

- Printing before adding.
- Using an `int` total.
- Printing all totals on one line instead of one per line.
- Starting `total` at the first change and then adding it again in the loop, so the first change is counted twice.
- Printing with `%d` in C for a `long long`.

> **Note:** Always test a list of large positive changes, like 3 changes of 1000000000. If the 3rd line is not 3000000000, your total box is too small.

**Related problems.** `alternating-sum-n` keeps a total too, with a sign that flips. `arithmetic-steps-list` also prints a new value in every round, built from the one before it.

**Interview follow-up.** How would you print only the largest total seen in any hour, instead of all of them? Keep a second variable `best`, start it at the first total, and after each addition do `best = max(best, total)`. The loop stays O(n), and the output becomes one number.

**Read one change, add it to a 64-bit total, then print: in that order, once per round, so line `k` is the sum of the first `k` changes.**
