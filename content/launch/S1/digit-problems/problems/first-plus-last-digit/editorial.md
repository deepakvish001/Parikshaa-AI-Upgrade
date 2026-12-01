## Problem

**Read a whole number `n` from 0 to 10^18. Print its first digit plus its last digit. A 1-digit number counts twice, so 7 gives 14.**

```text
Input:  58204
Output: 9
```

The two ends of a number are found in two different ways. The last digit is one step: `n % 10`. The first digit needs a loop that cuts digits off the right until only one is left. The real lesson here is the stopping point of that loop. Stop one round too late and the first digit is gone.

## Understand The Problem

**Input.** One whole number `n`, the ticket number. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Its only digit is 0, counted twice: 0 + 0 = 0.
- Can `n` have only 1 digit? **Yes.** Then that digit is both ends: 7 gives 14.
- Can `n` be 10^18? **Yes.** Its first digit is 1 and its last digit is 0.
- Does `n` fit in an `int`? **No.** You need `long long` in C and C++, and `long` in Java.

**Output.** One line with one whole number, from 0 to 18.

**Process.** Take the last digit with `n % 10`. Then divide `n` by 10 again and again while it still has 2 or more digits. What is left is the first digit. Print the sum.

> **Note:** A number has 2 or more digits exactly when it is 10 or more. So "while `n` has at least 2 digits" is written `while (n >= 10)`. This loop leaves the first digit in `n`.

## Coming Up With The Solution

Let us find both ends by hand.

**Example 1:** `58204` → `9`

Why this example? It is the first sample. The last digit is 58204 % 10 = 4. Then 58204 becomes 5820, 582, 58 and 5. Now `n` is less than 10, so we stop. The first digit is 5, and 5 + 4 = 9.

**Example 2:** `7` → `14`

Why this example? It is the second sample and the special rule. The last digit is 7 % 10 = 7. The loop condition `7 >= 10` is false, so the loop never runs and `n` is still 7. First 7 plus last 7 is 14. The rule "counts twice" comes out of the code by itself.

**Example 3:** `90` → `9`

Why this example? The last digit is 0. A 0 is a real digit, and adding it changes nothing: 9 + 0 = 9. Code that skips zeros or treats 0 as "no digit" would go wrong here.

**Example 4:** `1000000000000000000` → `1`

Why this example? It is the largest input, 10^18. The loop cuts 18 times and leaves 1. The last digit is 0. It also shows why `n` must be 64-bit: read into an `int`, the value breaks before the loop starts.

**Observations.**

- Take `last` before the loop. The loop changes `n`, and after it the last digit is gone.
- The loop runs one round fewer than the number of digits. A 5-digit number needs 4 cuts.
- A 1-digit `n` needs no special case. The loop runs 0 rounds, and both ends are `n`.
- The answer is at most 9 + 9 = 18, so it is small, but `n` itself needs 64 bits.

### Brute force

Write the number as text and look at its two ends:

```text
READ n
s ← n written as text
PRINT (value of the first character of s) + (value of the last character of s)
```

In Python this is `int(s[0]) + int(s[-1])` with `s = str(n)`. For 7 the first and the last character are the same one, so it also gives 14. Our test tool uses it to check the main solution, but it needs text tools. The loop below uses only `%` and `/`.

### Optimal

```text
READ n          (64-bit)
last ← n % 10
WHILE n >= 10:
    n ← n / 10
first ← n
PRINT first + last
```

There are only three steps: take the last digit, cut until one digit is left, and add.

**A wrong turn: the loop that goes to 0.** The digit loop from the lesson runs `while (n > 0)`. If you copy it here, the loop does not stop at 5 for 58204. It cuts once more, 5 / 10 = 0, and `n` ends at 0. Then `first` is 0 and the program prints 4. The loop that takes all digits must run while `n > 0`, but the loop that keeps the first digit must stop at `n >= 10`.

**Another wrong turn: a 1-digit number counted once.** Some people think "a 1-digit number has only one digit, so the answer is that digit" and write `if (n < 10) print n`. That gives 7 for the sample `7`. The statement says the digit counts twice. Read the special rule, and notice that the plain code already handles it.

> **Note:** When you change a digit loop, test the smallest inputs first. Here `n` = 0 and `n` = 7 decide whether the stopping point and the 1-digit rule are right.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read and printed with `%lld`?
- Is `last` taken before the loop?
- Is the loop condition `n >= 10`, not `n > 0`?
- Does `first` get the value of `n` after the loop?
- Does `7` print 14 and `0` print 0?
- Is the sum printed once, on one line?

[[code-tabs]]

In JavaScript, `n` is a `BigInt` because 10^18 is beyond the exact range of a `Number`. Write the ten as `10n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `58204`.

[[visual:first-last-dry-run]]

| Step | n | `n >= 10`? | last | first |
|---|---|---|---|---|
| start | 58204 | yes | 4 | - |
| cut 1 | 5820 | yes | 4 | - |
| cut 2 | 582 | yes | 4 | - |
| cut 3 | 58 | yes | 4 | - |
| cut 4 | 5 | no | 4 | 5 |

The loop stops at 5 because `5 >= 10` is false. The program prints 5 + 4 = 9. Four cuts for a 5-digit number, just as the observation said.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 18 cuts, even for 10^18.

**What is the space complexity?** O(1): just `n`, `last` and `first`.

**Interesting observations.**

- `n % 10` and `n / 10` work from the right. The right end costs 1 step; the left end costs a whole loop.
- The same loop with `n >= 10` is how you get the first digit in many later problems, for example to compare the first and the last digit.
- Zeros in the middle never matter here. Only the two ends do.

**Common mistakes.**

- Looping while `n > 0`, so `first` is always 0.
- Taking `last` after the loop, when `n` is already the first digit.
- Printing `n` for a 1-digit number instead of `n + n`.
- Reading `n` into an `int`, so big ticket numbers give a wrong sum.
- Printing the two digits next to each other (`54`) instead of their sum.

> **Note:** Write down what each loop should leave behind before you write its condition. A loop that must leave 1 digit stops at `n >= 10`. A loop that must use every digit stops at `n > 0`.

**Related problems.** `decimal-to-hex` reaches the left end of a number in a different way, by first finding its biggest place value. `swap-first-last-digit` needs the same two ends, and then also the middle part, to build a new number.

**Interview follow-up.** How would you print the sum of the first two digits instead, so that 58204 gives 13? Stop the loop at `n >= 100`, and then split the 2-digit `n` with `/ 10` and `% 10`. What should happen if `n` has only 1 digit?

**Take `last = n % 10` first, then divide while `n >= 10` so the first digit is left in `n`; a 1-digit number then counts twice by itself.**
