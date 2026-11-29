## Problem

**Read a whole number `n` from 0 to 10^18. Print how many digits it has when written normally, with no leading zeros. The number 0 has 1 digit.**

```text
Input:  86400
Output: 5
```

This is the classic digit loop from the lesson. Each round removes the last digit with `n / 10` and counts it. When nothing is left, the counter holds the number of digits. Two details decide whether your answer is right: the number 0, where the loop never runs, and the size of `n`, which needs a 64-bit type.

## Understand The Problem

**Input.** One whole number `n`, the number Dhaval must show on the board. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** It is written as `0`, so it needs 1 tile.
- Can `n` be 10^18? **Yes.** That is 1 followed by 18 zeros: 19 digits.
- Does `n` fit in an `int`? **No.** An `int` stops at 2147483647, which has only 10 digits. You need `long long` in C and C++, and `long` in Java.
- Can `n` have leading zeros, like `007`? **No.** The input never has them, so every digit counts.

**Output.** One line with one whole number: the count of digits, from 1 to 19.

**Process.** If `n` is 0, the answer is 1. Otherwise, while `n` is more than 0, divide it by 10 and add 1 to a counter.

> **Note:** Integer division by 10 throws away the last digit: 86400 / 10 = 8640. Each division removes exactly one digit from the right, so the number of divisions until `n` reaches 0 is the number of digits.

## Coming Up With The Solution

Let us cut some numbers by hand, one digit at a time.

**Example 1:** `86400` → `5`

Why this example? It is the first sample, the number of seconds in a day. 86400, 8640, 864, 86, 8, then 0: 5 cuts. It also shows that zeros inside or at the end of a number are digits too.

**Example 2:** `7` → `1`

Why this example? It is the second sample. One cut, 7 / 10 = 0, and the loop is done. A 1-digit number needs exactly 1 round.

**Example 3:** `0` → `1`

Why this example? It is the special case. The condition `n > 0` is false at the very start, so the loop runs 0 rounds and the counter stays 0. But the board still shows one `0`, so the answer is 1.

**Example 4:** `1000000000000000000` → `19`

Why this example? It is the largest input, 10^18. It cannot be stored in an `int`. If you read it into an `int`, the value is wrong before the loop even starts.

**Observations.**

- The loop runs once per digit. A number with `d` digits needs `d` rounds.
- The loop changes `n`. After the loop, `n` is 0. That is fine here, because we only need the count.
- 0 is the only input for which the loop gives the wrong count. Every other `n` is at least 1, and the loop runs at least once.
- The answer is small (at most 19), so `count` can be an `int`. Only `n` must be 64-bit.

### Brute force

Turn the number into text and count its characters:

```text
READ n
PRINT length of (n written as text)
```

In Python this is `len(str(n))`, and it even gives 1 for 0, because `str(0)` is `"0"`. Our test tool uses it as a checker. But it hides the arithmetic that the digit loop teaches, and in C you do not have such a ready-made tool. The loop below works with only `/` and a counter.

### Optimal

```text
READ n          (64-bit)
count ← 0
IF n == 0: count ← 1
WHILE n > 0:
    n ← n / 10
    count ← count + 1
PRINT count
```

The `if` handles 0 before the loop. For 0 the loop then does nothing, and `count` is already 1. For every other number, the `if` is skipped and the loop counts the digits.

**A wrong turn: forgetting 0.** Without the `if`, the program is short and looks complete. For every positive number it is right. But for `n` = 0 it prints 0, because the loop never runs. A board that needs 0 tiles cannot show anything, so the answer is plainly wrong.

**Another wrong turn: reading into an `int`.** The loop is perfect, but `n` is an `int`. For a number like 12345678901234, the read fails. In C++, `cin` then puts 2147483647 into `n`, and the program prints 10 instead of 14. Every number with more than 10 digits gets a wrong count.

**One more trap: `while (n >= 0)`.** It looks safe, because it "includes 0". But once `n` reaches 0, it stays 0, since 0 / 10 = 0. The condition stays true forever, and the judge says Time Limit Exceeded.

> **Note:** A digit loop must stop when `n` becomes 0, so its condition is `n > 0` (or `n != 0`). Handle the input 0 on its own, before the loop.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read with `%lld`?
- Does the program print 1 for `n` = 0?
- Is the condition `n > 0`, not `n >= 0`?
- Does each round divide `n` by 10 and add exactly 1 to `count`?
- Does `count` start at 0 for a positive `n`?
- Is the count printed once, after the loop?

[[code-tabs]]

In JavaScript, a `Number` keeps only about 15 to 16 digits exactly, so 10^18 is stored as `BigInt`. With `BigInt`, write the ten as `10n` and the zero as `0n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `86400`.

[[visual:digits-dry-run]]

| Round | n before | n after `/ 10` | count after |
|---|---|---|---|
| 1 | 86400 | 8640 | 1 |
| 2 | 8640 | 864 | 2 |
| 3 | 864 | 86 | 3 |
| 4 | 86 | 8 | 4 |
| 5 | 8 | 0 | 5 |

Now `n` is 0, `0 > 0` is false, and the loop stops. The program prints 5. Notice that the zeros at the end of 86400 were counted like any other digit.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds, even for 10^18. A loop that removes a digit each round is very fast, because the number shrinks 10 times each round.

**What is the space complexity?** O(1): just `n` and `count`.

**Interesting observations.**

- The number of rounds grows with the number of digits, not with the size of `n`. Going from 10^9 to 10^18 only doubles the rounds, from 10 to 19.
- Every number from 10^(d−1) to 10^d − 1 has `d` digits. So 100 and 999 both give 3, and the jump happens at 10, 100, 1000 and so on. Good tests sit on those jumps: 9 and 10, 99 and 100.
- The loop counts digits from the right. Later problems use the same loop to add, reverse or check the digits.

**Common mistakes.**

- Printing 0 for `n` = 0.
- Reading `n` into an `int`, so long numbers give 10.
- Writing `while (n >= 0)`, so the loop never ends.
- Using `n % 10` instead of `n / 10`, so `n` never shrinks to 0.
- Using `float` or `double` division, so `n` never becomes exactly 0.
- Printing `count` inside the loop, so the output has many lines.

> **Note:** When a problem gives a special value, like 0 here, test it first. The special value is where short, clean code most often breaks.

**Related problems.** `even-numbers-up-to` also changes its variable by something other than 1 each round, but it adds 2 instead of dividing by 10. `sum-until-zero` reads numbers until a 0 arrives, so the loop stops on a value from the input instead of a count.

**Interview follow-up.** How would you count only the digits that are 0, so that 86400 gives 2? Inside the loop, look at `n % 10` before you divide, and count it when it is 0. Then ask: what should the answer be for `n` = 0, and why does it again need its own case?

**A digit loop divides `n` by 10 while `n > 0` and counts the rounds; read `n` in 64 bits, and give 0 its own answer of 1 before the loop.**
