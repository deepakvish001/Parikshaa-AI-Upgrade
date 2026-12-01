## Problem

**Read a whole number `n` from 1 to 2 × 10^9. Swap its first digit and its last digit and print the new number. A leading 0 disappears, so 120 becomes 21.**

```text
Input:  4527
Output: 7524
```

This problem joins three things from the lesson. A digit loop counts the digits. The count tells you the place value of the first digit. Then `/`, `%` and place values cut the number into three parts and glue them back in a new order. On top of that, the new number can be too big for an `int`.

## Understand The Problem

**Input.** One whole number `n`, the bill number. The starter has already read it into a 64-bit variable called `n`.

- Can `n` have only 1 digit? **Yes.** Then the first and the last digit are the same digit, and `n` stays the same.
- Can the last digit of `n` be 0? **Yes.** After the swap the 0 is in front, and a number drops its leading zeros: 120 gives 21.
- Does `n` fit in an `int`? **Yes**, because 2 × 10^9 is less than 2147483647.
- Does the answer fit in an `int`? **No.** 1000000009 becomes 9000000001. Keep the work in `long long` (C, C++) or `long` (Java).

**Output.** One line with one whole number, without leading zeros.

**Process.** Split `n` into the first digit, the middle part and the last digit. Put the last digit at the place of the first, keep the middle where it was, and put the first digit at the ones place.

> **Note:** If `n` has `k` digits, its first digit sits at the place `p = 10^(k-1)`. For 4527, `k` is 4 and `p` is 1000. Then `n / p` is the first digit and `n % p` is everything after it.

## Coming Up With The Solution

Let us split a few numbers by hand.

**Example 1:** `4527` → `7524`

Why this example? It is the first sample. `k` = 4, so `p` = 1000. The first digit is 4527 / 1000 = 4. The last digit is 4527 % 10 = 7. The middle is (4527 % 1000) / 10 = 527 / 10 = 52. The new number is 7 × 1000 + 52 × 10 + 4 = 7524.

**Example 2:** `120` → `21`

Why this example? It is the second sample, with a 0 at the end. `p` = 100, the first digit is 1, the last is 0 and the middle is 2. The formula gives 0 × 100 + 2 × 10 + 1 = 21. The leading zero disappears by itself, because we build a number, not text.

**Example 3:** `7` → `7`

Why this example? It is the 1-digit case. Here `k` = 1 and `p` = 1. Then `first` and `last` are both 7, the middle is 0, and the formula gives 7 + 7 = 14. That is wrong, so a 1-digit `n` needs its own case.

**Example 4:** `1000000009` → `9000000001`

Why this example? It is the overflow case. `n` fits in an `int`, but 9 × 10^9 does not. In 32 bits the answer wraps around to a wrong number. This is the same trap as reversing 1000000009 in the lesson.

**Observations.**

- We need two passes over the digits: one to count them, and then the cutting. The count loop must work on a copy, or `n` is lost.
- The middle part keeps its digits and its place: it is multiplied by 10 again, so it moves back to where it was.
- The new last digit is always the old first digit, which is never 0. So the answer is never 0 and never empty.
- A 2-digit `n` has a middle of 0, and the formula still works: 21 gives 1 × 10 + 0 + 2 = 12.

### Brute force

Treat the number as text and swap two characters:

```text
READ n
s ← n written as text
IF s has 1 character: PRINT s
ELSE: PRINT (last char + middle chars + first char) as a number
```

Reading the text back as a number removes the leading 0, so 120 gives 21. Our test tool uses this to check the main solution. But it needs text tools that we have not met yet, so the real solution uses only arithmetic.

### Optimal

```text
READ n                  (64-bit)
k ← 0, t ← n
WHILE t > 0:
    k ← k + 1
    t ← t / 10
p ← 1
FOR i FROM 1 TO k - 1:
    p ← p * 10
IF k == 1:
    ans ← n
ELSE:
    first ← n / p
    last ← n % 10
    middle ← (n % p) / 10
    ans ← last * p + middle * 10 + first
PRINT ans
```

The `for` loop runs `k - 1` times, so `p` ends at 10^(k-1). For 4527 it runs 3 times: 10, 100, 1000.

**A wrong turn: the place one step too far.** If the `for` loop runs `k` times, `p` becomes 10^k. For 4527 that is 10000. Then `first = 4527 / 10000 = 0`, the middle is the whole number without its last digit, and the program prints 74520. Counting "one less than the digits" is the classic off-by-one mistake here.

**Another wrong turn: an `int` answer.** Everything looks small: `n` fits, `p` fits, every digit fits. But `last * p` can be 9 × 10^9. In Java an `int` wraps around silently and prints a wrong number. In C and C++ the result is not even defined. Every variable in the formula must be 64-bit.

> **Note:** Before you trust a formula, try it on the smallest cases. Here a 1-digit and a 2-digit `n` show whether `p` and the middle part are right.

## Writing The Solution

Check these before you submit:

- Are `n`, `p` and the answer `long long` (C, C++) or `long` (Java)?
- Does the digit count loop work on a copy `t`, not on `n`?
- Does the `for` loop run `k - 1` times, so `p` = 10^(k-1)?
- Is the middle `(n % p) / 10`?
- Does a 1-digit `n` print itself?
- Does `120` print 21, not 021?

[[code-tabs]]

In JavaScript, the answer is below 10^10, far under 2^53, so a `Number` is exact. Use `Math.floor` for integer division.

## Testing / Reflection

Let us dry-run the code on the first sample, `4527`.

[[visual:swap-ends-dry-run]]

| Step | k | p | first | middle | last | ans |
|---|---|---|---|---|---|---|
| count | 4 | 1 | - | - | - | - |
| place | 4 | 1000 | - | - | - | - |
| split | 4 | 1000 | 4 | 52 | 7 | - |
| build | 4 | 1000 | 4 | 52 | 7 | 7524 |

The count loop saw 4527, 452, 45, 4 and stopped at 0, so `k` = 4. The `for` loop made `p` = 1000. The program prints 7524.

**What is the time complexity?** O(d), where `d` is the number of digits: one loop to count, one to build `p`, at most 10 rounds each.

**What is the space complexity?** O(1): a few variables.

**Interesting observations.**

- Swapping twice gives the number back, except when the last digit was 0. 120 gives 21, and 21 gives 12, not 120. The lost zero cannot come back.
- If the first and the last digit are equal, as in 909, the number does not change.
- The parts `n / p`, `(n % p) / 10` and `n % 10` let you cut any number into first, middle and last. Many digit problems start this way.

**Common mistakes.**

- Making `p` = 10^k instead of 10^(k-1).
- Counting the digits on `n` itself, so `n` is 0 afterwards.
- Forgetting the 1-digit case, so 7 prints 14.
- Keeping the answer in an `int`, so 1000000009 breaks.
- Printing the digits one by one, so 120 shows as `021`.

> **Note:** When a problem says the answer "can pass 2^31 − 1", find the input that makes it biggest and test that one. Here it is a 10-digit `n` ending in 9.

**Related problems.** `first-plus-last-digit` takes the same two ends, but only adds them. `strong-number-check` also uses a digit loop on a copy and then compares the result with the original `n`.

**Interview follow-up.** How would you swap the second digit and the second last digit instead? You need the place `p / 10` and the digits `(n / (p / 10)) % 10` and `(n / 10) % 10`. Then ask: what should happen when `n` has fewer than 4 digits?

**Count the digits, make `p = 10^(k-1)`, cut `n` into `n / p`, `(n % p) / 10` and `n % 10`, and build `last * p + middle * 10 + first` in 64 bits; a 1-digit `n` stays as it is.**
