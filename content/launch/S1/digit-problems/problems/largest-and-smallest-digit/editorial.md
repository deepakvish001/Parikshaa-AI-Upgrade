## Problem

**Read a whole number `n` from 0 to 10^18. Print its largest digit and its smallest digit, separated by one space. For 0, print `0 0`.**

```text
Input:  52374
Output: 7 2
```

This is the digit loop from the lesson, with two "best so far" variables instead of a sum. Each round takes the last digit with `n % 10`, compares it with the largest and the smallest seen so far, and drops it with `n / 10`. The hard part is not the loop. It is choosing where the two variables start, and making sure the first digit gets its round.

## Understand The Problem

**Input.** One whole number `n`, the number Wanshan reads out. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Its only digit is 0, so the answer is `0 0`.
- Can `n` be 10^18? **Yes.** Its digits are one 1 and 18 zeros, so the answer is `1 0`.
- Does `n` fit in an `int`? **No.** An `int` stops at 2147483647. You need `long long` in C and C++, and `long` in Java.
- Can all digits be the same? **Yes.** For 55555 the answer is `5 5`.

**Output.** One line with 2 digits: the largest first, then one space, then the smallest.

**Process.** Start `largest` at 0 and `smallest` at 9. While `n` is more than 0, take `d = n % 10`. If `d` is bigger than `largest`, it becomes the new `largest`. If `d` is smaller than `smallest`, it becomes the new `smallest`. Then divide `n` by 10.

> **Note:** A "best so far" variable must start at a value that the first real digit can always beat. No digit is below 0, so `largest = 0` is safe. No digit is above 9, so `smallest = 9` is safe. Starting `smallest` at 0 is not, because no digit can ever be smaller than 0.

## Coming Up With The Solution

Let us read some quiz numbers by hand, digit by digit from the right.

**Example 1:** `52374` → `7 2`

Why this example? It is the first sample, with no 0 in it. The digits come out as 4, 7, 3, 2, 5. `largest` goes 4, then 7. `smallest` goes 4, 3, then 2. A `smallest` that starts at 0 would never move and print `7 0`.

**Example 2:** `80706` → `8 0`

Why this example? It is the second sample. The largest digit, 8, is the first digit, and it comes out in the very last round. A loop that stops one round early never sees it and prints `7 0`.

**Example 3:** `0` → `0 0`

Why this example? It is the special case. The condition `n > 0` is false at once, so the loop runs 0 rounds. `largest` is still 0, which is right. But `smallest` is still 9, which is wrong. One line before the loop fixes it.

**Example 4:** `7` → `7 7`

Why this example? A 1-digit number gives the same digit twice. The loop runs exactly once, and in that one round both `if`s are true. That is why the code uses two separate `if`s, not an `if` and an `else`.

**Observations.**

- The loop runs once per digit, at most 19 times.
- In the first round, both variables always change, unless the digit is 0 (for `largest`) or 9 (for `smallest`).
- The order of the digits does not matter. Right to left gives the same answer as left to right.
- Both answers are single digits, so they fit in an `int`. Only `n` must be 64-bit.

### Brute force

Write `n` as text. Try each digit from 9 down to 0, and stop at the first one that appears in the text: that is the largest. Then try each digit from 0 up to 9 for the smallest:

```text
READ n as text
FOR x FROM 9 DOWN TO 0:
    IF x appears in n: largest ← x, stop
FOR x FROM 0 UP TO 9:
    IF x appears in n: smallest ← x, stop
PRINT largest, smallest
```

It works, even for 0, and our test tool uses it as a second opinion. But it reads the whole text up to 20 times, and it needs text tools you have not met yet. The loop below reads each digit once.

### Optimal

```text
READ n          (64-bit)
largest ← 0
smallest ← 9
IF n == 0: smallest ← 0
WHILE n > 0:
    d ← n % 10
    IF d > largest:  largest ← d
    IF d < smallest: smallest ← d
    n ← n / 10
PRINT largest, " ", smallest
```

**A wrong turn: `smallest = 0`.** It looks natural to start both variables at 0. For `largest` that is fine. For `smallest`, the check `d < smallest` asks "is this digit below 0?", and the answer is always no. So `smallest` stays 0 for every input. The program looks right on 80706, which really has a 0, and fails on 52374.

**Another wrong turn: `while (n > 9)`.** The loop stops while one digit is still inside `n`. That digit is the first one, and it is never compared. For 80706 the 8 is lost, and the program prints `7 0`.

**One more trap: reading into an `int`.** For 3333333333, the read fails, and C++ puts 2147483647 into `n`. The program then prints the digits of 2147483647: `8 1`, instead of `3 3`.

> **Note:** Use two separate `if`s inside the loop. With `if ... else if`, a digit that is both the new largest and the new smallest, like the only digit of 7, would update only one of them.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read with `%lld`?
- Does `largest` start at 0 and `smallest` at 9?
- Does `n` = 0 print `0 0`, and not `0 9`?
- Is the condition `n > 0`, so the first digit gets its round?
- Are the two checks two separate `if`s?
- Is the largest printed first, then one space, then the smallest?

[[code-tabs]]

In JavaScript, 10^18 is stored as `BigInt`, so the ten is `10n` and the zero is `0n`. Each digit is turned back into a normal number with `Number(n % 10n)`, so it can be compared with `largest` and `smallest`.

## Testing / Reflection

Let us dry-run the code on the first sample, `52374`.

[[visual:max-min-digit-dry-run]]

| Round | n before | d | largest after | smallest after |
|---|---|---|---|---|
| 1 | 52374 | 4 | 4 | 4 |
| 2 | 5237 | 7 | 7 | 4 |
| 3 | 523 | 3 | 7 | 3 |
| 4 | 52 | 2 | 7 | 2 |
| 5 | 5 | 5 | 7 | 2 |

After round 5, `n` is 0, and the loop stops. The program prints `7 2`. In round 1 both variables moved away from their start values 0 and 9. That is the sign of good start values.

**What is the time complexity?** O(k), where `k` is the number of digits: at most 19 rounds.

**What is the space complexity?** O(1): just `n`, `d`, `largest` and `smallest`.

**Interesting observations.**

- You can stop early in your head: once `largest` is 9 and `smallest` is 0, nothing can change them. With the tools you know, the loop simply runs to the end, which is still at most 19 rounds.
- The difference `largest - smallest` is 0 exactly when all digits are the same.
- The same "best so far" idea works for any list of values, not just digits. Only the start values change.

**Common mistakes.**

- Starting `smallest` at 0, so it is always 0.
- Writing `while (n > 9)`, so the first digit is never compared.
- Forgetting `n` = 0, so it prints `0 9`.
- Using `else if`, so a 1-digit number gives a wrong pair.
- Reading `n` into an `int`, so long numbers give `8 1`.
- Printing the smallest first.

> **Note:** Test a number with no 0 in it, like 4365. It is the input that catches a `smallest` that starts at 0.

**Related problems.** `count-a-digit` uses the same loop with a counter. `palindrome-number-check` uses the same loop to build the reverse of `n` and compare it with a copy.

**Interview follow-up.** Wanshan now wants the second largest digit too, where the two can be the same digit if it appears twice: for 52374 it is 5, and for 7477 it is 7. How would you keep two "best so far" variables, and in what order would you update them when a new digit arrives?

**Start `largest` at 0 and `smallest` at 9, compare every `n % 10` while `n > 0`, and give `n` = 0 its own `smallest` of 0.**
