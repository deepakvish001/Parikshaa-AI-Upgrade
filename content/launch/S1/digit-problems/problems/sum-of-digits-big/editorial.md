## Problem

**Read a whole number `n` from 0 to 10^18. Print the sum of its digits. For 0 the sum is 0.**

```text
Input:  70925
Output: 23
```

This is the digit loop from the lesson, with a running sum. Each round takes the last digit with `n % 10`, adds it, and drops it with `n / 10`. When `n` becomes 0, every digit has been added once. Two details decide whether your answer is right: the loop condition, which must let the last round happen, and the size of `n`, which needs a 64-bit type.

## Understand The Problem

**Input.** One whole number `n`, the bill number Pooja wants to score. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Its only digit is 0, so the sum is 0.
- Can `n` be 10^18? **Yes.** That is 1 followed by 18 zeros. Its digit sum is just 1.
- Does `n` fit in an `int`? **No.** An `int` stops at 2147483647. You need `long long` in C and C++, and `long` in Java.
- Does the sum fit in an `int`? **Yes.** The biggest sum comes from 18 nines: 18 × 9 = 162.

**Output.** One line with one whole number: the digit sum, from 0 to 162.

**Process.** Keep a variable `total` that starts at 0. While `n` is more than 0, add `n % 10` to `total`, then divide `n` by 10.

> **Note:** Two operators do all the work. `n % 10` gives the last digit: 70925 % 10 = 5. `n / 10` drops it, because integer division throws away the fraction: 70925 / 10 = 7092.

## Coming Up With The Solution

Let us add some digits by hand, taking them from the right.

**Example 1:** `70925` → `23`

Why this example? It is the first sample. The digits come out as 5, 2, 9, 0, 7. The sum grows 5, 7, 16, 16, 23. The 0 in the middle adds nothing, but the loop still spends one round on it.

**Example 2:** `6` → `6`

Why this example? It is the second sample. The loop runs exactly once: it adds 6, and `n` becomes 0. A loop that stops too early would skip this one round and print 0.

**Example 3:** `0` → `0`

Why this example? It is the special value. The condition `n > 0` is false at the start, so the loop runs 0 rounds. `total` is still 0, and 0 is the right answer. Unlike counting digits, no extra `if` is needed here.

**Example 4:** `1000000000000000000` → `1`

Why this example? It is the largest input, 10^18. The loop runs 19 rounds. The first 18 rounds add 0, and the last round adds the 1. If you read this number into an `int`, the value is wrong before the loop even starts.

**Observations.**

- The loop runs once per digit, so at most 19 times.
- The digits come out from right to left. For a sum, the order does not matter.
- The loop destroys `n`: after the loop, `n` is 0. That is fine here, because we only need the sum.
- The last round is the one for the first (leftmost) digit. At that moment `n` is a 1-digit number, like 7.

### Brute force

Treat the number as text, and add the value of each character:

```text
READ n as text
total ← 0
FOR each character c of the text:
    total ← total + (value of c)
PRINT total
```

It works, and our test tool uses it as a second opinion. But it needs text tools you have not met yet, and it hides the arithmetic. The digit loop below uses only `%`, `/` and one variable.

### Optimal

```text
READ n          (64-bit)
total ← 0
WHILE n > 0:
    d ← n % 10
    total ← total + d
    n ← n / 10
PRINT total
```

There is no special case. For 0 the loop does nothing and 0 is printed, which is correct.

**A wrong turn: `while (n > 9)`.** Some learners think: "when `n` is a single digit, there is nothing left to split, so stop." The loop then ends while one digit is still inside `n`. That digit is the first one, and it is never added. For 70925 this prints 16 instead of 23. For 6 it prints 0. You could fix it by adding `n` after the loop, but it is simpler to use `n > 0` and let the loop take every digit.

**Another wrong turn: reading into an `int`.** The loop is perfect, but `n` is an `int`. For a number like 876543210987654321, the read fails. In C++, `cin` then puts 2147483647 into `n`, and the program prints 46, the digit sum of 2147483647. The correct answer is 90.

> **Note:** A digit loop must run until `n` is 0, so its condition is `n > 0`. The round where `n` is a single digit is a real round: it handles the first digit.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read with `%lld`?
- Is the condition `n > 0`, not `n > 9` and not `n >= 0`?
- Does each round add `n % 10` first, and only then divide `n` by 10?
- Does `total` start at 0, before the loop?
- Is `total` printed once, after the loop?

[[code-tabs]]

In JavaScript, a `Number` keeps only about 15 to 16 digits exactly, so 10^18 is stored as `BigInt`. With `BigInt`, write the ten as `10n` and the zero as `0n`. One digit is small, so `Number(n % 10n)` turns it back into a normal number before adding.

## Testing / Reflection

Let us dry-run the code on the first sample, `70925`.

[[visual:digit-sum-dry-run]]

| Round | n before | d = n % 10 | total after | n after `/ 10` |
|---|---|---|---|---|
| 1 | 70925 | 5 | 5 | 7092 |
| 2 | 7092 | 2 | 7 | 709 |
| 3 | 709 | 9 | 16 | 70 |
| 4 | 70 | 0 | 16 | 7 |
| 5 | 7 | 7 | 23 | 0 |

Now `n` is 0, `0 > 0` is false, and the loop stops. The program prints 23. Look at round 5: `n` was 7, a single digit. A loop with `n > 9` would have stopped before this round and lost the 7.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds, even for 10^18. The number shrinks 10 times each round, so the loop is very fast.

**What is the space complexity?** O(1): just `n`, `d` and `total`.

**Interesting observations.**

- The digit sum of a number and the number itself leave the same remainder when divided by 9. For 70925: 70925 % 9 = 5, and 23 % 9 = 5. This is the old "casting out nines" check that shopkeepers used on bills.
- Zeros never change the sum, but they still cost a round each. 10^18 takes 19 rounds to give a sum of 1.
- The same loop shape gives the digit count, the biggest digit or the reverse. Only the line that uses `d` changes.

**Common mistakes.**

- Writing `while (n > 9)`, so the first digit is lost.
- Reading `n` into an `int`, so long numbers give a wrong sum.
- Dividing before taking the digit, so the last digit is lost and a 0 is added at the end.
- Writing `while (n >= 0)`, so the loop never ends, since 0 / 10 = 0.
- Printing `total` inside the loop, so the output has many lines.

> **Note:** When you write a digit loop, test a 1-digit input like 6. It is the smallest case where the loop must run, and it catches a condition that stops too early.

**Related problems.** `count-a-digit` uses the same loop, but counts the rounds where the digit is a chosen one instead of adding. `largest-and-smallest-digit` keeps the biggest and the smallest digit instead of a sum.

**Interview follow-up.** Pooja now wants a one-digit lucky score: add the digits, then add the digits of that sum, and so on, until one digit is left. How many times would you need the digit loop for 10^18 in the worst case? And can the remainder-by-9 fact above give the answer with no loop at all?

**A digit sum adds `n % 10` and divides by 10 while `n > 0`; read `n` in 64 bits, and let the last round take the first digit.**
