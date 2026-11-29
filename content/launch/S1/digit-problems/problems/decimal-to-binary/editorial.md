## Problem

**Read a whole number `n` from 0 to 10^18. Print it in binary, left to right, with no leading zeros. The number 0 prints as `0`.**

```text
Input:  13
Output: 1101
```

In binary each place is worth twice the place to its right: 1, 2, 4, 8, 16, and so on. The lesson showed 2 ways to find the digits. Repeated division by 2 gives them last digit first, which is the wrong order to print without arrays. So we use the other way: start from the biggest place and walk down to the place 1, printing one digit at each place.

## Understand The Problem

**Input.** One whole number `n`, the number for Bhavani's lamp row. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Then the row shows one dark lamp: print `0`.
- Can `n` be 10^18? **Yes.** It needs 60 binary digits, because 2^59 ≤ 10^18 < 2^60.
- Does `n` fit in an `int`? **No.** Use `long long` or `long`.
- Can a binary digit be anything other than 0 or 1? **No.** At each place, the digit is how many times that place fits into what is left, and that is never 2 or more.

**Output.** One line of `0`s and `1`s. The first character is `1`, except for the number 0.

**Process.** Find the biggest power of 2 that is not more than `n`; call it `p`. Then repeat while `p > 0`: print `n / p`, keep the rest `n % p`, and halve `p`.

> **Note:** Writing `n` in binary is writing it as a sum of different powers of 2. 13 = 8 + 4 + 1, so the places 8, 4 and 1 are lit, and the place 2 is dark: `1101`.

## Coming Up With The Solution

Let us light some lamp rows by hand.

**Example 1:** `13` → `1101`

Why this example? It is the first sample and the lesson's own example. The biggest power of 2 not more than 13 is 8. 13 / 8 = 1, rest 5. 5 / 4 = 1, rest 1. 1 / 2 = 0, rest 1. 1 / 1 = 1, rest 0.

**Example 2:** `64` → `1000000`

Why this example? It is the second sample. 64 is a power of 2, so after the first digit, `n` is already 0. But 6 more places are still waiting, and each one needs its `0`. A loop that stops when `n` is 0 would print only `1`.

**Example 3:** `0` → `0`

Why this example? It is the special case. The search for the biggest place never doubles `p`, so `p` stays 1. The printing loop then runs once: 0 / 1 = 0. One `0` is printed, which is exactly right.

**Example 4:** `1000000000000000000` → a line of 60 digits

Why this example? It is the largest input. The biggest place is 2^59, about 5.8 · 10^17. It needs 64-bit `n` and `p`. It is also long enough that any slip in the order of the digits shows at once.

**Observations.**

- The number of binary digits is the number of times you can double `p` before it passes `n`, plus 1.
- Each digit is 0 or 1, because the rest `n % p` is always less than `p`, and `p` is twice the next place.
- The loop must count places, not watch `n`. Places run out only when `p` reaches 0.

### Brute force

Take remainders and build a text, putting each new digit in front:

```text
IF n == 0: PRINT "0"
text ← ""
WHILE n > 0:
    text ← (n mod 2) + text
    n ← n / 2
PRINT text
```

This is the repeated division from the lesson. Putting each digit in front of the text fixes the order. Our test tool uses it as a checker. But it needs text that grows, and the lesson asked for a way that prints straight away, with only numbers.

### Optimal

```text
READ n              (64-bit)
p ← 1
WHILE p ≤ n / 2:
    p ← p × 2
WHILE p > 0:
    PRINT n / p     (no space, no new line)
    n ← n mod p
    p ← p / 2
PRINT new line
```

The first loop finds the first place. The second loop visits every place from there down to 1, so every digit, including every 0, is printed once.

**Why `p <= n / 2` and not `p * 2 <= n`?** They mean the same thing. But `p * 2` is a new, bigger number, and if `n` were close to the 64-bit limit it could overflow and turn negative. `n / 2` only makes a smaller number, so it can never overflow. Here 10^18 is far below the limit, but it is a good habit.

**A wrong turn: printing remainders at once.** `n % 2` is the last binary digit, so printing it first writes the number backwards. 13 gives `1011`. The digits are right but the order is not, and the judge compares the whole line.

**Another wrong turn: `while (n > 0)` in the second loop.** For 13 it works, because the last place gets a 1. For 64 it prints `1` and stops, since `n` is 0 after the first digit. For 0 it prints nothing at all.

> **Note:** A conversion that prints one digit per place must be driven by the places. Ask "Have I printed every place down to 1?", not "Is there anything left in `n`?"

## Writing The Solution

Check these before you submit:

- Are `n` and `p` both `long long` (C, C++) or `long` (Java)?
- Does `p` start at 1, so that 0 prints `0`?
- Is the search condition `p <= n / 2`?
- Is the printing loop driven by `p > 0`?
- Is each digit printed with no space and no new line, and the line ended once at the end?
- Does the first printed digit come from the biggest place?

[[code-tabs]]

In JavaScript the code uses `BigInt`, because 10^18 is beyond the exact range of a `Number`. `process.stdout.write` prints a digit without starting a new line, like `cout << d` in C++.

## Testing / Reflection

Let us dry-run the code on the first sample, `13`.

[[visual:binary-dry-run]]

First, `p` doubles to 2, 4 and 8. It stops at 8, because 8 ≤ 13 / 2 = 6 is false. Then:

| Round | p | n before | digit n / p | n after |
|---|---|---|---|---|
| 1 | 8 | 13 | 1 | 5 |
| 2 | 4 | 5 | 1 | 1 |
| 3 | 2 | 1 | 0 | 1 |
| 4 | 1 | 1 | 1 | 0 |

Now `p` becomes 0 and the loop stops. The line reads `1101`. Check: 8 + 4 + 0 + 1 = 13.

**What is the time complexity?** O(b), where `b` is the number of binary digits: at most 60 rounds to find `p`, and at most 60 to print. That is tiny.

**What is the space complexity?** O(1): just `n`, `p` and the digit. Nothing is stored, because each digit is printed the moment it is known.

**Interesting observations.**

- A power of 2 is a `1` followed by zeros, and one less than a power of 2 is all ones. 1024 is `10000000000`, and 1023 is `1111111111`. The tests use both.
- The largest `int`, 2147483647, is 31 ones. That is why a 32-bit `int` holds numbers up to 2^31 − 1: one bit is kept for the sign.
- The same 2 loops work for any base, with 2 swapped for that base. The next problem does it for 8.

**Common mistakes.**

- Printing remainders in the order they come, so the binary is backwards.
- Stopping when `n` is 0, so the zeros at the end are lost.
- Printing nothing for `n` = 0.
- Printing a space or a new line after every digit.
- Reading `n` into an `int`.
- Starting `p` at 0, so it never grows and the program divides by 0.

> **Note:** Always test a power of 2 when you convert to binary. It is the case with the most zeros at the end, and it catches a loop that stops too early.

**Related problems.** `armstrong-number-check` also builds powers by multiplying in a loop. `decimal-to-octal` uses exactly these 2 loops with 8 in place of 2.

**Interview follow-up.** How would you count the `1`s in the binary form without printing it? Use the same loops but add `n / p` to a counter instead of printing. Then ask: can you do it with repeated `n % 2` instead, where the order of the digits no longer matters?

**Find the biggest power of 2 with `p <= n / 2` doubling, then print `n / p`, keep `n % p` and halve `p` while `p > 0`; 0 then prints `0` with no extra code.**
