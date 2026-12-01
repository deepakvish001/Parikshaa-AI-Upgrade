## Problem

**Read a whole number `n` from 0 to 10^18. Print the number you get by writing its digits in the opposite order, as a normal number with no leading zeros. So 1200 gives 21, and 0 gives 0.**

```text
Input:  907100
Output: 1709
```

This is the reverse loop from the lesson. Each round takes the last digit of `n` with `n % 10`, puts it on the right end of a new number `rev`, and drops it from `n` with `n / 10`. Two details decide whether your answer is right: `rev` must be a 64-bit number too, and you must build a number, not print digits one by one.

## Understand The Problem

**Input.** One whole number `n`, the parcel number. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Its reverse is 0.
- Can `n` end in zeros? **Yes.** Those zeros move to the front of the reverse, and a number does not show zeros at the front. So 907100 gives 1709.
- Does `n` fit in an `int`? **No.** It can be 10^18.
- Does the reverse fit in an `int`? **No.** The reverse of 1234567890123 is 3210987654321, with 13 digits. Even a 10-digit `n` that fits, like 1000000009, has a reverse, 9000000001, that does not.

**Output.** One line with one whole number: the reverse, with no leading zeros.

**Process.** Start `rev` at 0. While `n` is more than 0, do `rev = rev * 10 + n % 10`, then `n = n / 10`. Print `rev`.

> **Note:** `rev * 10` shifts every digit of `rev` one place to the left and leaves an empty place on the right. Adding the digit fills that place. Digits leave `n` from the right and enter `rev` from the right, so their order flips.

## Coming Up With The Solution

Let us reverse some parcel numbers by hand.

**Example 1:** `907100` → `1709`

Why this example? It is the first sample. The first two digits that come out are zeros. `rev` is 0, and `0 * 10 + 0` is still 0, so nothing happens. Then come 1, 7, 0, 9, and `rev` grows 1, 17, 170, 1709. The leading zeros vanish by themselves.

**Example 2:** `1234567890123` → `3210987654321`

Why this example? It is the second sample. The reverse has 13 digits. It is far above 2147483647, the largest `int`. If `rev` is an `int`, it overflows in the middle of the loop, and the printed number is garbage.

**Example 3:** `0` → `0`

Why this example? It is the special value. The loop runs 0 rounds, and `rev` is still 0. That is the right answer, so no extra `if` is needed. A program that prints digits one by one would print an empty line here.

**Example 4:** `1000000000000000000` → `1`

Why this example? It is the largest input, 10^18. The loop runs 19 rounds. The first 18 rounds add zeros to an empty `rev`, and the last round adds the 1. The biggest input gives one of the smallest answers.

**Observations.**

- The loop runs once per digit, at most 19 times.
- The reverse never has more digits than `n`. It has fewer when `n` ends in zeros.
- The largest possible reverse is 999999999999999999, the reverse of 18 nines. It is below 9223372036854775807, the largest 64-bit value, so `long long` and `long` are always enough here.
- The loop destroys `n`. If you needed the old number too, you would have to copy it first.

### Brute force

Write `n` as text, read its characters from the end to the start, and turn the result back into a number:

```text
READ n as text
back ← empty text
FOR i FROM last position DOWN TO first:
    back ← back + character i
PRINT back as a number
```

Turning the text back into a number drops the zeros at the front. Our test tool uses this as a second opinion. But it needs text tools you have not met yet. The loop below needs only `%`, `/`, `*` and `+`.

### Optimal

```text
READ n          (64-bit)
rev ← 0         (64-bit)
WHILE n > 0:
    d ← n % 10
    rev ← rev * 10 + d
    n ← n / 10
PRINT rev
```

**A wrong turn: `rev` as an `int`.** Many learners make `n` a `long long` because the problem says so, but leave `rev` as an `int` because "it is just a helper". For 1234567890123, `rev` passes 2147483647 after 10 rounds. In Java the value silently wraps to a wrong number, and in C and C++ signed overflow is not even allowed. The printed answer is wrong, and nothing warns you.

**Another wrong turn: printing digit by digit.** Printing `n % 10` in every round, with nothing between the digits, looks like a reverse. For 9071 it prints 1709, which is right. But for 907100 it prints 001709, because the zeros at the end of `n` come out first. A number has no zeros at the front, so the answer must be 1709. For 0, this way prints nothing at all.

> **Note:** When a problem wants the reverse as a number, build it with `rev = rev * 10 + d`. When it wants every digit, zeros included, print the digits as they come out. Read the statement to know which one is asked.

## Writing The Solution

Check these before you submit:

- Are both `n` and `rev` a `long long` (C, C++) or `long` (Java)? In C, are they read and printed with `%lld`?
- Does `rev` start at 0?
- Is the update exactly `rev = rev * 10 + n % 10`, and only then `n = n / 10`?
- Is the condition `n > 0`?
- Does `907100` print 1709, and `0` print 0?
- Is `rev` printed once, after the loop?

[[code-tabs]]

In JavaScript, both `n` and `rev` are `BigInt`, because both can pass 2^53. So `rev` starts at `0n`, and the update is `rev * 10n + d`. A `BigInt` and a normal `Number` cannot be mixed in one sum.

## Testing / Reflection

Let us dry-run the code on the first sample, `907100`.

[[visual:reverse-dry-run]]

| Round | n before | d = n % 10 | rev after | n after `/ 10` |
|---|---|---|---|---|
| 1 | 907100 | 0 | 0 | 90710 |
| 2 | 90710 | 0 | 0 | 9071 |
| 3 | 9071 | 1 | 1 | 907 |
| 4 | 907 | 7 | 17 | 90 |
| 5 | 90 | 0 | 170 | 9 |
| 6 | 9 | 9 | 1709 | 0 |

Now `n` is 0, and the loop stops. The program prints 1709. Look at rounds 1 and 2: the digit was 0 and `rev` was 0, so nothing changed. Round 5 is different: `rev` was 17, so the 0 really went in and made 170.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds.

**What is the space complexity?** O(1): just `n`, `d` and `rev`.

**Interesting observations.**

- Reversing twice does not always give back `n`. 907100 → 1709 → 9071. The zeros at the end are lost on the first trip.
- A zero inside the number, like the 0 in 1709, is kept. Only the zeros at the end of `n` disappear.
- The same line, `rev * 10 + d`, is how you build any number from its digits, left to right. Here the digits just arrive in the opposite order.

**Common mistakes.**

- Keeping `rev` in an `int`, so long reverses overflow.
- Printing digits one by one, so zeros show up at the front.
- Writing `rev = rev + d * 10`, which mixes up the shift.
- Starting `rev` at 1, so every answer gets an extra digit.
- Writing `while (n > 9)`, so the first digit of `n` is never added.

> **Note:** A good test for reversing is a number like 1000000009. It fits in an `int` itself, but its reverse does not. Tests like this catch a 32-bit `rev` even when `n` is 64-bit.

**Related problems.** `largest-and-smallest-digit` uses the same loop, but keeps two digits instead of building a number. `palindrome-number-check` builds this same reverse, then compares it with a saved copy of `n`.

**Interview follow-up.** Suppose `n` could be any number up to 9223372036854775807, the largest 64-bit value. Its reverse, 7085774586302733229, still fits, but the reverse of 1000000000000000099 does not. How could you check, before the line `rev * 10 + d`, that the next step would overflow?

**Reverse a number with `rev = rev * 10 + n % 10` while `n > 0`; keep `rev` 64-bit as well, and build a number instead of printing digits.**
