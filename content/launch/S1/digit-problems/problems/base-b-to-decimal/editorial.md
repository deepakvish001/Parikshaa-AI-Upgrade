## Problem

**Read a base `b` from 2 to 10 and a number `x` written in that base, with at most 18 digits. Print the value of `x` in base 10.**

```text
Input:  2 1101
Output: 13
```

The lesson ended with a hands-on task: turn a binary number like `1101` into 13. This problem is the same task for any base from 2 to 10. The tool is the digit loop you already know: `x % 10` gives the last digit and `x / 10` drops it. The only new part is the **place value**, which grows by `b` each round instead of by 10.

## Understand The Problem

**Input.** One line with 2 whole numbers. The starter has read them into `b` and `x`.

- What is `x`? The digits on the card, read as an ordinary number. The card `1101` in base 2 is read as the decimal number 1101 (one thousand one hundred and one). Its decimal digits are 1, 1, 0, 1, which are exactly the digits on the card. So `x % 10` still gives the last card digit.
- Can a digit be `b` or more? **No.** In base 8 the digits are 0 to 7, in base 2 only 0 and 1. The input promises this.
- Can `x` be 0? **Yes.** Its value is 0.
- Does `x` fit in an `int`? **No.** It can have 18 digits. Use `long long` in C and C++, `long` in Java.

**Output.** One whole number: the value in base 10.

**Does the answer fit in 64 bits?** Yes. The value of an 18-digit number in base `b` is less than `b` to the power 18. The biggest base is 10, and 10^18 is far below the 64-bit limit of about 9.2 × 10^18. So the largest answer is `999999999999999999`, from base 10.

> **Note:** In any base, a place is worth `b` times the place on its right. In base 10 the places are 1, 10, 100. In base 2 they are 1, 2, 4, 8. In base 8 they are 1, 8, 64. Only the multiplier changes.

## Coming Up With The Solution

Let us work out some cards by hand, from the right.

**Example 1:** `2 1101` → `13`

Why this example? It is the first sample and the lesson's own task. From the right the digits are 1, 0, 1, 1 and the places are 1, 2, 4, 8. So 1 + 0 + 4 + 8 = 13. The 0 adds nothing, but its place still counts: the next place is 4, not 2.

**Example 2:** `8 375` → `253`

Why this example? It is the second sample, with a base other than 2. Places 1, 8, 64: 5 × 1 + 7 × 8 + 3 × 64 = 5 + 56 + 192 = 253.

**Example 3:** `10 405` → `405`

Why this example? In base 10 the answer is `x` itself. This is a quick sanity check: our loop must give back 405, because the places 1, 10, 100 are the normal ones.

**Example 4:** `3 210` → `21`

Why this example? The last digit is 0. The loop takes it first, adds 0, and still moves the place from 1 to 3. Then 1 × 3 + 2 × 9 = 21. A zero at the end is easy to forget, but its place must move.

**Observations.**

- Digits come out from the right, and the place starts at 1 for the rightmost digit. So we multiply each digit by the place and add it.
- After each digit, the place is multiplied by `b`.
- The loop runs once per digit of `x`, so at most 18 rounds.
- For `x` = 0 the loop does not run, and `value` stays 0. That is the right answer, so 0 needs no special case here.

### Brute force

Python can read a text in any base: `int("1101", 2)` is 13. So the whole problem is one line:

```text
READ b, text of x
PRINT int(text, b)
```

Our test tool uses this to check the reference. But it hides the idea you need in an interview, and C has no such ready tool for the digits of a number. We write the loop ourselves.

### Optimal

```text
READ b, x       (64-bit)
value ← 0
place ← 1
WHILE x > 0:
    d ← x % 10
    value ← value + d × place
    place ← place × b
    x ← x / 10
PRINT value
```

Each round handles one card digit, from the right. `place` holds the worth of the current position. It starts at 1 and becomes `b`, `b` × `b`, and so on.

**A wrong turn: `place = place * 10`.** The digit loop for base 10 is so familiar that the hand types 10 again. Then every place has its base 10 worth, and the program just prints `x` back: `1101` instead of 13. The test with base 10 still passes, which makes the bug easy to miss. Always test with base 2.

**Another wrong turn: the reverse step.** The lesson builds a value from the **left** with `value = value * b + digit`. That step is right when digits arrive left to right. Our digits arrive right to left. If you use the same step, the order flips. For `1101` the digits come as 1, 0, 1, 1, and the step gives 1, 2, 5, 11. It prints 11, the value of `1011`, not 13.

> **Note:** There are two correct loops. From the right, use `value + d × place` with a growing `place`. From the left, use `value × b + d`. Do not mix them: digits from `% 10` always come from the right.

## Writing The Solution

Check these before you submit:

- Are `x`, `value` and `place` all 64-bit (`long long` or `long`)? In C, is `x` read with `%lld`?
- Does `place` start at 1 and grow by `b`, not by 10?
- Is the digit taken with `x % 10`, even though the base is `b`? The card digits are the decimal digits of `x`.
- Does each round drop the digit with `x / 10`?
- Is the value printed once, after the loop?

[[code-tabs]]

In JavaScript, `x` can have 18 digits, more than a `Number` keeps exactly, so the code uses `BigInt`. Write the constants as `0n`, `1n` and `10n`.

Is `place` safe from overflow? After the last digit it becomes `b` to the power of the number of digits, at most 10^18. That still fits in 64 bits, so the last extra multiplication is harmless.

## Testing / Reflection

Let us dry-run the code on the first sample, `2 1101`.

[[visual:base-b-dry-run]]

| Round | x before | d | value after | place after |
|---|---|---|---|---|
| 1 | 1101 | 1 | 1 | 2 |
| 2 | 110 | 0 | 1 | 4 |
| 3 | 11 | 1 | 5 | 8 |
| 4 | 1 | 1 | 13 | 16 |

After round 4, `x` is 0 and the loop stops. The program prints 13. Look at round 2: the digit is 0, `value` does not change, but `place` still doubles.

**What is the time complexity?** O(d), where `d` is the number of digits of `x`: at most 18 rounds. **Space** is O(1): just `x`, `d`, `value` and `place`.

**Interesting observations.**

- The same loop works for every base from 2 to 10. Only the multiplier of `place` depends on `b`.
- In base 2, a 1 followed by `k` zeros is 2 to the power `k`. Big binary cards give small answers: 18 ones in base 2 is only 262143.
- Base 10 is the only base where the answer equals `x`. That is why a test with base 10 alone cannot catch the `place * 10` bug.

**Common mistakes.**

- Multiplying `place` by 10 instead of `b`.
- Using `value = value * b + d` with digits that come from the right.
- Reading `x` into an `int`, so 18-digit cards break.
- Forgetting to move `place` when the digit is 0.
- Using `pow(b, i)` with `double`: for big powers it can be slightly off. Multiply in the loop instead.

> **Note:** Pick tests that break each wrong idea: base 2 breaks `place * 10`, a card like `1011` breaks the flipped order, and an 18-digit card breaks an `int`.

**Related problems.** `strong-number-check` also takes digits from the right and does some work with each one. `palindromes-in-range` runs a digit loop for every number of a range.

**Interview follow-up.** How would you go the other way, from base 10 to base `b`, and print the digits left to right without an array? The lesson does it by first finding the biggest power of `b` that is not more than the number.

**Take digits from the right with `% 10`, add `digit × place`, and multiply `place` by `b` each round; keep everything in 64 bits.**
