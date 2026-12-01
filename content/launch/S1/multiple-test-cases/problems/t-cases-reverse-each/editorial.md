## Problem

**Wasim's little brother in Bhagalpur writes every number backwards. Wasim reads out `t` numbers (1 ≤ t ≤ 2 × 10^4), each `n` from 0 to 10^18. For each one, print the number his brother writes: the digits of `n` in reverse order, as a number, so leading zeros disappear.**

```text
Input:  4
        123
        1200
        7
        0
Output: 321
        21
        7
        0
```

You have reversed one number before, in the digit chapter. Here you do it for many numbers in one run. The digit loop does not change at all. What changes is where `rev` lives: it must start from 0 for every number.

## Understand The Problem

**Input.** Line 1 has `t`. Then come `t` lines, one number `n` on each. The starter is empty, so you read everything yourself.

- What is the reverse of 1200? The digits backwards are 0, 0, 2, 1. As a number that is **21**. The leading zeros go away.
- What is the reverse of 0? It is **0**. There are no digits to take, so `rev` stays 0, and 0 is printed.
- Can `n` be as big as 10^18? **Yes.** 10^18 is a 1 followed by 18 zeros, and its reverse is 1.
- How big can the answer get? Below 10^18, because only 10^18 itself has 19 digits. That is far more than 2^31 − 1, so `n` and `rev` need 64 bits.

**Output.** `t` lines, one number on each.

> **Note:** The digit loop takes the last digit with `n % 10` and drops it with `n / 10`. Each step does `rev = rev * 10 + n % 10`. When `n` reaches 0, `rev` holds the reverse.

## Coming Up With The Solution

Read `t`. Loop `t` times. Inside, read `n`, set `rev = 0`, run the digit loop, and print `rev`.

**Example 1:** `123 1200 7 0` → `321 21 7 0`

Why this example? It is the first sample. 123 is the plain case. 1200 shows the zeros vanish: `rev` goes 0, 0, 2, 21. 7 has one digit. 0 shows that the loop may not run at all.

**Example 2:** `1000000000000000000 987654321012345678` → `1 876543210123456789`

Why this example? It is the second sample, and it holds the largest numbers. The reverse of the second one is about 8.8 × 10^17. That fits in a `long long`, but not in an `int`.

**Example 3:** `12 34` → `21 43`

Why this example? It is small, but it catches the reset bug. If `rev` is made once before the outer loop, case 2 starts at 21. Then it builds 214 and 2143, and prints `2143` instead of `43`.

**Example 4:** `1000000003` → `3000000001`

Why this example? `n` fits in an `int`, but its reverse does not, because 3000000001 is more than 2147483647. A program with `int rev` prints a negative number.

| n | Digits taken | rev | Printed |
|---|---|---|---|
| 123 | 3, 2, 1 | 321 | 321 |
| 1200 | 0, 0, 2, 1 | 21 | 21 |
| 7 | 7 | 7 | 7 |
| 0 | none | 0 | 0 |

**Observations.**

- The number of rounds of the inner loop is the number of digits of `n`, at most 19.
- The answer never ends with a 0, unless the answer is 0 itself. A 0 at the end of the answer would have to be a leading 0 of `n`, and `n` has none.
- `n` is used up by the loop: after it, `n` is 0. That is fine here, since each case reads a new `n`.

### Brute force

Take `n` as text, reverse the text, and turn it back into a number. In Python that is `int(s[::-1])`. Turning the text into a number is what drops the zeros: `"0021"` becomes 21.

```text
READ t
REPEAT t TIMES:
    READ n as text s
    r ← s written backwards
    PRINT r as a number
```

It is correct, and short in Python. But it needs text tools, and if you print the reversed text itself, you print `0021`. The digit loop gives the number directly.

### Optimal

```text
READ t
REPEAT t TIMES:
    READ n
    rev ← 0
    WHILE n > 0:
        rev ← rev × 10 + (n mod 10)
        n ← n / 10   (whole-number division)
    PRINT rev
```

**A wrong turn: `rev` outside the loop.** Writing `long long rev = 0;` at the top of `main` looks harmless. Case 1 is right. In case 2, `rev` still holds 321, and the new digits are added onto it. Every later answer is wrong, and soon `rev` overflows too.

> **Note:** Every number that belongs to one case is declared inside the loop body: `n` and `rev`. Then case 2 can never see what case 1 left behind.

## Writing The Solution

Check these before you submit:

- Are `n` and `rev` 64-bit (`long long` in C and C++, `long` in Java)?
- Is `rev = 0` set inside the loop over the cases?
- Is the loop `while (n > 0)`, so that 0 prints 0?
- Do you print `rev` as a number, not the reversed text?
- In C, do you read and print with `%lld`?
- In JavaScript, do you use `BigInt`, since 10^18 is more than 2^53?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:reverse-cases-dry-run]]

| Case | n | rev after each digit | Printed |
|---|---|---|---|
| 1 | 123 | 3, 32, 321 | 321 |
| 2 | 1200 | 0, 0, 2, 21 | 21 |
| 3 | 7 | 7 | 7 |
| 4 | 0 | none | 0 |

In case 2, the first 2 rounds keep `rev` at 0. Only the 2 and the 1 make it grow.

**What is the time complexity?** Each case takes one round per digit, at most 19. So the total is O(t × 19), which is O(t). For 2 × 10^4 cases that is under 4 × 10^5 steps.

**What is the space complexity?** O(1): only `t`, `n` and `rev`.

**Interesting observations.**

- Reversing twice does not always give back `n`. The reverse of 1200 is 21, and the reverse of 21 is 12.
- A number is a palindrome when its reverse equals itself, like 12021. You could test that by keeping a copy of `n` before the loop.

**Common mistakes.**

- Making `rev` once, before all the cases.
- Keeping `rev` in an `int`, so big reverses wrap around.
- Printing the reversed text, so 1200 gives `0021`.
- Using `while (n >= 0)`, which never stops, because `n` stays 0 for ever.

> **Note:** Always test with at least 2 cases, and make the second answer small. A leftover `rev` then shows up as a big wrong number.

**Related problems.** `reverse-number-long` reverses one big number. `palindrome-number-check` compares a number with its reverse. `t-cases-is-prime` has the same shape: read `t`, then one number per case.

**Interview follow-up.** What if `n` could be negative, and the sign had to stay in front? Then save the sign, reverse the absolute value, and put the sign back. Watch out: the smallest 64-bit number has no positive partner, so its absolute value overflows.

**For each case, start a fresh 64-bit `rev = 0`, take digits with `n % 10` while `n > 0`, and print `rev` as a number.**
