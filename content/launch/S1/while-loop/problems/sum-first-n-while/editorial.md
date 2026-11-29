## Problem

**Read a whole number `n` from 1 to 1000000. Using a `while` loop, add 1 + 2 + … + `n` and print the total. The total can pass 2147483647, so it must be a 64-bit number.**

```text
Input:  5
Output: 15
```

Here the loop does not print in every round. It collects. A variable called an **accumulator** starts at 0, and every round adds one more number to it. Two things decide whether the answer is right: the loop must visit exactly the numbers 1 to `n`, and the accumulator must be big enough to hold the result.

## Understand The Problem

**Input.** One whole number `n`, the number of levels in Parth's game. The starter has already read it into an `int` called `n`.

- Can `n` be 1? **Yes.** Then the only level gives 1 coin, and the answer is 1.
- Can `n` be 1000000? **Yes.** Then the answer is 500000500000.
- Does `n` itself fit in an `int`? **Yes.** 1000000 is far below 2147483647. Only the total is big.

**Output.** One line with one whole number: the total number of coins.

**Process.** Start `total` at 0 and `i` at 1. While `i` is at most `n`, add `i` to `total` and make `i` 1 bigger. Print `total`.

> **Note:** How big can the total get? About `n` × `n` / 2. For `n` = 1000000 that is about 500000000000, which is more than 200 times the largest `int`. Use `long long` in C and C++, and `long` in Java.

## Coming Up With The Solution

Let us add the coins by hand, the way Parth checks his counter.

**Example 1:** `5` → `15`

Why this example? It is the first sample. 1 + 2 + 3 + 4 + 5 = 15. It is short enough to trace every round on paper.

**Example 2:** `1` → `1`

Why this example? It is the smallest input. The loop runs 1 round. A loop that starts at 0 and stops before `n` adds only 0, and prints 0.

**Example 3:** `65536` → `2147516416`

Why this example? It is the first `n` whose total does not fit in an `int`. For `n` = 65535 the total is 2147450880, just under the limit. One more level, and an `int` total wraps around to a negative number.

**Example 4:** `1000000` → `500000500000`

Why this example? It is the largest input. It checks both the 64-bit total and the speed: 1000000 rounds of one addition each take a few milliseconds in C++ or Java.

**Observations.**

- The numbers to add are 1, 2, 3, …, `n`. So `i` starts at 1, and the loop must still run when `i` equals `n`: the condition is `i <= n`.
- The total starts at 0, the "empty" sum. Starting at 1 would count one coin too many.
- `total` must be declared **before** the loop. Declared inside, it would start again at 0 every round.
- Only `total` needs 64 bits. `i` never goes past 1000001, so an `int` is fine for it.

### Brute force

There is a quick formula. Pair the first and the last level: 1 + `n`, then 2 + (`n` − 1), and so on. Every pair gives `n + 1`, and there are `n` / 2 pairs:

```text
READ n
PRINT n * (n + 1) / 2
```

This is a great checker, and our test tool uses it. But this chapter is about loops, and the formula skips the loop completely. In C and C++ it also hides a trap: `n * (n + 1)` is worked out in `int` first, and it overflows before the division. You would need `(long long) n * (n + 1) / 2`.

### Optimal

The loop the problem asks for, with a 64-bit accumulator:

```text
READ n
total ← 0          (64-bit)
i ← 1
WHILE i <= n:
    total ← total + i
    i ← i + 1
PRINT total
```

It does `n` rounds. Each round adds one level's coins, exactly like the story.

**A wrong turn: starting from 0.** Some beginners write `i = 0` and `while (i < n)`. It looks neat, but it adds 0 + 1 + … + (`n` − 1). The last level, `n`, is never added. For `n` = 5 it prints 10, not 15. Adding 0 does no harm. Losing `n` does.

**Another wrong turn: an `int` total.** The loop is perfect, but `total` is an `int`. Up to `n` = 65535 every answer is right, so small tests pass. From `n` = 65536 on, the total passes 2147483647 and wraps around. For `n` = 100000 the Java program prints 705082704 instead of 5000050000. No error message appears; the number is just wrong.

> **Note:** An overflow gives no warning. The program runs, prints a number, and the number is wrong. Before you write a sum, estimate its biggest value, and pick the type from that estimate.

## Writing The Solution

Check these before you submit:

- Is `total` a `long long` (C, C++) or a `long` (Java)?
- Is `total` set to 0 before the loop, not inside it?
- Does `i` start at 1?
- Is the condition `i <= n`, so that `n` itself is added?
- Does `i` grow by 1 inside the loop? Without it the loop never ends.
- In C, is the total printed with `%lld`?

[[code-tabs]]

In JavaScript a `Number` holds every whole number up to about 9 × 10^15 exactly, so 500000500000 is safe without `BigInt`.

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:sum-dry-run]]

| Round | i | total after adding | i after |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 3 | 3 |
| 3 | 3 | 6 | 4 |
| 4 | 4 | 10 | 5 |
| 5 | 5 | 15 | 6 |

Now `i` is 6, and `6 <= 5` is false, so the loop stops. The program prints 15. Notice that `total` after round `k` is always 1 + 2 + … + `k`. That sentence stays true at every check of the loop, and it is the reason the final answer is right.

**What is the time complexity?** O(n): `n` rounds, one addition each. The formula is O(1), but both are instant here.

**What is the space complexity?** O(1): just `n`, `i` and `total`.

**Interesting observations.**

- The answer grows like `n` × `n`. When `n` is 10 times bigger, the total is about 100 times bigger. That is why a small `n` can still need 64 bits.
- The test `65536` sits exactly on the edge where an `int` total breaks. Tests on such edges catch type bugs that random tests may miss.
- `i <= n` with `i = 1`, and `i < n + 1`, visit the same numbers. Pick the form that says "1 to `n`" most clearly.

**Common mistakes.**

- An `int` total, which wraps from `n` = 65536 on.
- Starting at 0 with `i < n`, so `n` is never added.
- Starting `total` at 1, so every answer is 1 too big.
- Declaring `total` inside the loop, so it restarts every round.
- Forgetting `i++`, so the loop never ends and the judge says Time Limit Exceeded.
- Printing `total` inside the loop, so the output has `n` lines instead of 1.

> **Note:** For a sum, the accumulator starts at 0. For a product, it starts at 1. Starting a product at 0 makes every answer 0.

**Related problems.** `countdown-liftoff` uses the same counting loop, but prints each number instead of adding it. `even-numbers-up-to` moves its counter by 2 each round instead of 1.

**Interview follow-up.** How would you add only the multiples of 3 up to `n`? One way is to keep the loop and add `i` only when `i % 3 == 0`. A better way starts at 3 and adds 3 to `i` each round, which does a third of the rounds. Then ask: which type does that total need?

**An accumulator starts at 0 before the loop, the counter visits exactly 1 to `n` with `i <= n`, and a sum that can pass 2147483647 must be 64-bit.**
