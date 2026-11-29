## Problem

**Read a whole number `n` from 0 to 10^18 and a digit `d` from 0 to 9. Print how many digits of `n` are equal to `d`. The number 0 is one digit 0.**

```text
Input:  60030 0
Output: 3
```

This is the digit loop from the lesson, with a counter that goes up only on some rounds. Each round looks at the last digit with `n % 10`, counts it if it equals `d`, and drops it with `n / 10`. Three details decide whether your answer is right: the input 0, where the loop never runs, the order of the two lines inside the loop, and the size of `n`.

## Understand The Problem

**Input.** One line with `n`, the serial number Murugan must print, and `d`, the digit whose blocks he takes out. The starter has already read `n` into a 64-bit variable and `d` into an `int`.

- Can `n` be 0? **Yes.** It is written as `0`. So for `d` = 0 the answer is 1, and for any other `d` it is 0.
- Can `n` be 10^18? **Yes.** It has 19 digits: one 1 and 18 zeros.
- Does `n` fit in an `int`? **No.** An `int` stops at 2147483647. You need `long long` in C and C++, and `long` in Java.
- Can `d` be 0? **Yes.** Zeros inside or at the end of `n` count, like the three zeros of 60030.

**Output.** One line with one whole number: the count, from 0 to 18.

**Process.** If `n` and `d` are both 0, the answer is 1. Otherwise, while `n` is more than 0, compare `n % 10` with `d`, count a match, then divide `n` by 10.

> **Note:** `n % 10` is the digit you are looking at right now, and `n / 10` is everything to its left. Look first, then drop. If you drop first, the digit you wanted is already gone.

## Coming Up With The Solution

Let us count some blocks by hand, one digit at a time from the right.

**Example 1:** `60030 0` → `3`

Why this example? It is the first sample, and `d` is 0. The digits come out as 0, 3, 0, 0, 6. The first 0 is the last digit of the number, and the other two are in the middle. All three count.

**Example 2:** `7477 7` → `3`

Why this example? It is the second sample. The digits come out as 7, 7, 4, 7. The very first round already finds a match. A loop that divides before it looks would skip that 7 and print 2.

**Example 3:** `0 0` → `1`

Why this example? It is the special case. The condition `n > 0` is false at the start, so the loop runs 0 rounds and `count` stays 0. But the ticket still shows one `0`, so Murugan needs 1 block.

**Example 4:** `0 9` → `0`

Why this example? It shows that the special case is only for `d` = 0. The number 0 has no 9 in it, so the answer stays 0. Writing "if `n` is 0, print 1" would be wrong here.

**Observations.**

- The loop runs once per digit, at most 19 times, and `count` goes up on some of those rounds.
- The answer can never be more than the number of digits. For 10^18 and `d` = 0 it is 18.
- 0 is the only input where the loop misses a digit, because it is the only number written with a digit that the loop never sees.
- `count` is at most 18, so it can be an `int`. Only `n` must be 64-bit.

### Brute force

Write `n` as text and compare each character with `d` written as text:

```text
READ n and d as text
count ← 0
FOR each character c of n:
    IF c == d: count ← count + 1
PRINT count
```

The text of 0 is `"0"`, so this way even gets `0 0` right with no special case. Our test tool uses it as a second opinion. But it needs text tools you have not met yet. The loop below needs only `%`, `/` and a counter.

### Optimal

```text
READ n (64-bit) and d
count ← 0
IF n == 0 AND d == 0: count ← 1
WHILE n > 0:
    IF n % 10 == d: count ← count + 1
    n ← n / 10
PRINT count
```

For 0 the `if` sets the right answer and the loop does nothing. For every other `n`, the `if` is skipped and the loop checks every digit once.

**A wrong turn: dropping before looking.** Some learners write `n = n / 10` as the first line of the loop, and then check `n % 10`. Now the loop looks at the digits of `n / 10`, not of `n`. The last digit is never checked. Worse, in the final round `n` becomes 0, and `0 % 10` is 0, so for `d` = 0 it counts a zero that is not there. For `5 5` it prints 0, and for `5 0` it prints 1. Both are wrong.

**Another wrong turn: forgetting 0.** Without the `if` before the loop, every positive `n` is right, but `0 0` prints 0.

**One more trap: reading into an `int`.** For `1000000000000000000 0` the read of `n` fails. In C++, `cin` stores 2147483647 in `n` and stops, so `d` is never read either. The program counts the zeros of 2147483647 and prints 0. The correct answer is 18.

> **Note:** The special case is `n` = 0 **and** `d` = 0. For `n` = 0 and any other digit, the loop's answer of 0 is already right.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read with `%lld`?
- Does `0 0` print 1, and `0 9` print 0?
- Inside the loop, is `n % 10` compared with `d` before `n = n / 10`?
- Is the condition `n > 0`?
- Does `count` go up by exactly 1 on a match, and not at all otherwise?
- Is `count` printed once, after the loop?

[[code-tabs]]

In JavaScript, 10^18 is stored as `BigInt`, so the ten is `10n` and the zero is `0n`. `d` is small, so it stays a normal `Number`. That is why the code turns the digit back with `Number(n % 10n)` before it compares it with `d`.

## Testing / Reflection

Let us dry-run the code on the first sample, `60030 0`.

[[visual:count-digit-dry-run]]

| Round | n before | last = n % 10 | equal to d? | count after |
|---|---|---|---|---|
| 1 | 60030 | 0 | yes | 1 |
| 2 | 6003 | 3 | no | 1 |
| 3 | 600 | 0 | yes | 2 |
| 4 | 60 | 0 | yes | 3 |
| 5 | 6 | 6 | no | 3 |

After round 5, `n` is 0, and the loop stops. The program prints 3. Notice round 1: the last digit was a match. A loop that drops the digit first would never have seen it.

**What is the time complexity?** O(k), where `k` is the number of digits of `n`: at most 19 rounds.

**What is the space complexity?** O(1): just `n`, `d`, `last` and `count`.

**Interesting observations.**

- If you ran this loop 10 times, once for each `d` from 0 to 9, the 10 counts would add up to the number of digits of `n`.
- A first digit is never 0, because the input has no leading zeros. So for `d` = 0, only the middle and end digits can match.
- The rounds that match are not in a row. The `if` inside the loop decides each round on its own.

**Common mistakes.**

- Dividing `n` by 10 before checking `n % 10`.
- Printing 0 for `0 0`.
- Printing 1 for every `n` = 0, even `0 9`.
- Reading `n` into an `int`, so long numbers give wrong counts.
- Comparing `n` with `d` instead of `n % 10` with `d`.

> **Note:** Good tests for a digit count sit on the edges of the number: a match in the last digit, a match in the first digit, and the number 0.

**Related problems.** `sum-of-digits-big` uses the same loop, but adds every digit instead of counting matches. `reverse-number-long` uses the same loop to build a new number from the digits.

**Interview follow-up.** Murugan prints every ticket from 1 to `m`. How many blocks of `d` does the whole job need? A loop over every ticket works for small `m`. For `m` up to 10^18, can you count, for each place (ones, tens, hundreds), how often `d` shows up there?

**Count a digit by checking `n % 10` before you divide by 10, while `n > 0`; read `n` in 64 bits, and give `0 0` its own answer of 1.**
