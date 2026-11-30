## Problem

**Read a whole number `n` from 0 to 10^18. Print it in base 16 (hex), from left to right, with the capital letters A to F for the digits 10 to 15.**

```text
Input:  250
Output: FA
```

This is the base change from the lesson. A digit loop with 16 in place of 10 gives the hex digits, but last digit first, and we have no array to store them. So we turn the loop around. We start at the biggest place and walk to the right. Then every digit comes out in the order we must print it.

## Understand The Problem

**Input.** One whole number `n`, the value Aparna sends to her LED controller. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** In any base 0 is written `0`.
- Can `n` be 10^18? **Yes.** In hex that is `DE0B6B3A7640000`, 15 hex digits.
- Does `n` fit in an `int`? **No.** You need `long long` in C and C++, and `long` in Java.
- Can a hex digit be bigger than 9? **Yes.** 10 to 15 print as the letters A to F.

**Output.** One line with the hex digits only: no leading zeros, no `0x`, no spaces. Letters are capital.

**Process.** In base 10, 250 means 2 × 100 + 5 × 10 + 0 × 1. In base 16 the places are 1, 16, 256, 4096 and so on, each 16 times the one before. We need the digit at each place, from the biggest place down to 1.

> **Note:** At place `p`, the digit is `n / p` (integer division), and what is left for the smaller places is `n % p`. This is the same idea as taking the first digit of a decimal number with `n / 100`.

## Coming Up With The Solution

Let us change a few numbers by hand.

**Example 1:** `250` → `FA`

Why this example? It is the first sample. The places are 1, 16, 256. 256 is more than 250, so the biggest place is 16. 250 / 16 = 15, which is F. 250 % 16 = 10 is left. At place 1 the digit is 10, which is A. Check: 15 × 16 + 10 = 250.

**Example 2:** `4096` → `1000`

Why this example? It is the second sample. 4096 is itself a power of 16, so the biggest place is 4096 and the digit is 1. Then 0 is left, and the places 256, 16 and 1 each print a 0. Zeros inside the number must not be skipped.

**Example 3:** `0` → `0`

Why this example? It is the special case. `p` starts at 1, and `1 * 16 <= 0` is false, so `p` stays 1. The second loop runs once: the digit is 0 / 1 = 0, and it prints `0`. No extra `if` is needed.

**Example 4:** `2748` → `ABC`

Why this example? Every digit is a letter. 2748 / 256 = 10 (A), 2748 % 256 = 188. 188 / 16 = 11 (B), 188 % 16 = 12. 12 / 1 = 12 (C). It shows at once if your letters are lowercase, printed as numbers, or in the wrong order.

**Observations.**

- The first loop only finds `p`. It prints nothing.
- The second loop runs once per hex digit. `p` goes down by 16 times each round, and the loop stops when `p` becomes 0.
- Each digit `n / p` is always between 0 and 15, because `n` is less than `16 * p` at that moment.
- The biggest place we ever need is 16^14 = 72057594037927936. The test `p * 16 <= n` then checks 16^15, about 1.15 × 10^18, which still fits in 64 bits.

### Brute force

The lesson's first method: divide by 16 again and again. The remainders are the hex digits, last digit first, so each new one goes in front of the text built so far:

```text
READ n
s ← empty text
WHILE n > 0:
    s ← (hex digit of n % 16) + s
    n ← n / 16
IF s is empty: s ← "0"
PRINT s
```

This is right, and our test tool uses it to check the main solution. But it needs text that can grow at the front. We have not met that yet, so we print the digits directly instead.

### Optimal

```text
READ n          (64-bit)
p ← 1
WHILE p * 16 <= n:
    p ← p * 16
WHILE p > 0:
    d ← n / p
    IF d < 10: PRINT d
    ELSE:      PRINT letter 'A' + d - 10
    n ← n % p
    p ← p / 16
PRINT newline
```

The letter for a digit `d` from 10 to 15 is `'A' + d - 10`. For 10 that is `'A'`, for 15 it is `'F'`. In C++ and Java you write `(char)('A' + d - 10)`; in Python it is `chr(ord("A") + d - 10)`.

**A wrong turn: printing remainders as they come.** It is tempting to reuse the decimal digit loop: print `n % 16`, then `n = n / 16`. But that prints the last digit first. 250 gives `AF`, and 4096 gives `0001`. Without an array you cannot turn them around, so you must start at the biggest place.

**Another wrong turn: printing the digit as a number.** `cout << d` prints 15 as `15`. Then 250 shows as `1510`, which looks like a decimal number and means nothing to the controller. Every digit must be one character.

> **Note:** The test `p * 16 <= n` keeps `p` at most `n`. If you write `p <= n` and multiply after, `p` ends one place too big, and the first digit you print is a 0.

## Writing The Solution

Check these before you submit:

- Are `n` and `p` `long long` (C, C++) or `long` (Java)?
- Does the first loop stop with `p` as the biggest power of 16 that is not more than `n`?
- Does the second loop run while `p > 0`?
- Are 10 to 15 printed as capital A to F?
- Do you print a 0 for an empty place, like in 4096?
- Is there exactly one newline, at the end?

[[code-tabs]]

In JavaScript, `n` is a `BigInt` because 10^18 is beyond the exact range of a `Number`. The letter is made with `String.fromCharCode(65 + Number(d) - 10)`, since 65 is the code of `A`.

## Testing / Reflection

Let us dry-run the code on the first sample, `250`.

[[visual:hex-dry-run]]

| Round | p | d = n / p | prints | n after `n % p` |
|---|---|---|---|---|
| 1 | 16 | 15 | F | 10 |
| 2 | 1 | 10 | A | 0 |

Before these rounds, `p` grew from 1 to 16 and stopped, because 256 is more than 250. After round 2, `p` = 1 / 16 = 0, and the loop ends. The output is `FA`.

**What is the time complexity?** O(h), where `h` is the number of hex digits of `n`: at most 15 rounds in each loop, even for 10^18.

**What is the space complexity?** O(1): just `n`, `p` and `d`. Nothing is stored; each digit is printed at once.

**Interesting observations.**

- Change 16 to 2 and you get binary; change it to 8 and you get octal. Letters appear only when the base is more than 10.
- One hex digit stands for exactly 4 binary digits, because 16 = 2 × 2 × 2 × 2. That is why programmers like hex: `FF` is `11111111`.
- The method works for any base, because it only uses `/`, `%` and `*`.

**Common mistakes.**

- Printing lowercase letters, so 250 shows as `fa`.
- Printing a digit from 10 to 15 as a number, so 250 shows as `1510`.
- Printing remainders in the order they come out, so 250 shows as `AF`.
- Starting `p` one place too big, so the output begins with an extra 0.
- Forgetting that 0 must print `0` (here it works by itself, but check it).
- Keeping `p` in an `int`, so `p * 16` breaks for big `n`.

> **Note:** For any base change, test 0, a power of the base (like 4096) and a number whose digits are all letters (like 2748). These three catch most mistakes.

**Related problems.** `remove-zero-digits` builds a number from the right with a place value that grows; here the place value shrinks from the left. `swap-first-last-digit` also finds the biggest place of `n`, but in base 10, to reach its first digit.

**Interview follow-up.** How would you go the other way, from a hex text like `FA` back to 250? Read the characters from the left and do `value = value * 16 + digit`, the same step as building a reverse. Then ask: how do you turn the character `F` back into 15?

**Find the biggest power of 16 that is not more than `n`, then print `n / p` as a digit or a capital letter, keep `n % p`, and divide `p` by 16 until it is 0.**
