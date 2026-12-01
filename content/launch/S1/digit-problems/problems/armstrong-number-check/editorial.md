## Problem

**Read a whole number `n` from 1 to 10^9. Let `k` be its number of digits. Print `YES` if the sum of its digits, each to the power `k`, equals `n`; otherwise print `NO`.**

```text
Input:  1634
Output: YES
```

This is the "special number" check from the lesson. It needs the digit loop twice: once to count the digits, and once to add the powers. Between the two, you must protect `n`, because a digit loop turns its number into 0. And the power itself is built with a small loop that multiplies, not with `pow`.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a variable called `n`.

- What is `k`? The number of digits of `n`. For 1634, `k` = 4.
- Is every 1-digit number an Armstrong number? **Yes.** With `k` = 1, the sum is just the digit, which is `n` itself.
- Can `n` be 10^9? **Yes.** It has 10 digits: a 1 and 9 zeros. The total is 1, so the answer is `NO`.
- How big can the total get? For 999999999 it is 9 · 9^9 = 3486784401. That is more than 2147483647, so the total needs `long long` or `long`.

**Output.** One word: `YES` or `NO`, in capital letters.

**Process.** Count the digits of a copy of `n` to get `k`. Then, on a fresh copy, take each digit, raise it to the power `k`, and add it to a total. At the end, compare the total with `n`.

> **Note:** You cannot add any power until you know `k`, and you only know `k` after you have seen every digit. That is why the work needs 2 separate passes over the digits.

## Coming Up With The Solution

Let us check some numbers by hand.

**Example 1:** `1634` → `YES`

Why this example? It is the first sample, with 4 digits, so `k` = 4. 1^4 + 6^4 + 3^4 + 4^4 = 1 + 1296 + 81 + 256 = 1634. It shows that the power is not always 3.

**Example 2:** `2024` → `NO`

Why this example? It is the second sample. 16 + 0 + 16 + 256 = 288, far from 2024. Most numbers are like this: the answer is `NO`. Also, the digit 0 adds 0^4 = 0.

**Example 3:** `5` → `YES`

Why this example? With 1 digit, `k` = 1, and 5^1 = 5. Every 1-digit number is an Armstrong number. A program that always cubes would get 125 and say `NO`.

**Example 4:** `999999999` → `NO`

Why this example? It gives the biggest total: 9 nines, each 9^9 = 387420489, so the total is 3486784401. Each power fits in an `int`, but the total does not. It must be 64-bit.

**Observations.**

- There are very few Armstrong numbers. Up to 10^9 there are only 31 of them, from 1 to 912985153.
- Each digit's power is at most 9^10, which fits in 64 bits easily.
- The power `k` is the same for every digit of one number.
- A digit 0 adds nothing, and a digit 1 adds 1.

### Brute force

Python can treat the number as text, so the length of the text is `k`, and `**` gives the power:

```text
READ n as text
k ← length of the text
total ← sum of (digit ** k) for each character
PRINT YES if total == n, else NO
```

Our test tool uses this as a checker. It works because Python's whole numbers are exact. But it skips the two skills of this chapter: counting digits with a loop, and building a power by multiplying.

### Optimal

```text
READ n
t ← n, k ← 0
WHILE t > 0:  k ← k + 1,  t ← t / 10
t ← n, total ← 0            (64-bit)
WHILE t > 0:
    d ← t mod 10
    p ← 1
    REPEAT k times: p ← p × d
    total ← total + p
    t ← t / 10
PRINT YES if total == n, else NO
```

The inner loop runs `k` times, so `p` becomes `d` × `d` × ... × `d`, with `k` copies of `d`. That is `d` to the power `k`, using only whole numbers.

**A wrong turn: always cubing.** The well-known example is 153 = 1 + 125 + 27, with cubes. It is easy to remember "cube the digits" and forget why. But the power is the digit count. For 1634, cubes give 1 + 216 + 27 + 64 = 308, and the program says `NO` to a real Armstrong number. Even 5 gets `NO`.

**Another wrong turn: no copy.** The first loop counts digits with `n = n / 10`. After it, `n` is 0. The second loop then has nothing to work on, the total stays 0, and `total == n` compares 0 with 0. Every number prints `YES`.

**Why not `pow`?** `pow(d, k)` works with `double`, a number type with a fraction part. On most compilers it gives the exact answer for small cases, but it does not promise to. If it returns 124.99999 instead of 125, casting to an `int` cuts it to 124, and the check fails. A multiplying loop is always exact.

> **Note:** When the same number is needed twice, work on a copy. The digit loop always ends with its variable at 0, so the original value must live somewhere else.

## Writing The Solution

Check these before you submit:

- Does the counting loop work on a copy, not on `n`?
- Does the second pass start from a fresh copy of `n`?
- Does `p` start at 1 for every digit?
- Does the inner loop run exactly `k` times?
- Is the total a `long long` (C, C++) or `long` (Java)?
- Is the answer `YES` or `NO` in capital letters?

[[code-tabs]]

In JavaScript, `n` is at most 10^9 and the total at most about 3.5 · 10^9, so a plain `Number` holds both exactly. To drop a digit, use `Math.floor(t / 10)`, because `/` alone gives a fraction.

## Testing / Reflection

Let us dry-run the code on the first sample, `1634`.

[[visual:armstrong-dry-run]]

Pass 1 counts 4 digits, so `k` = 4. Pass 2 then works on a fresh copy:

| Round | t before | d | p = d^4 | total after |
|---|---|---|---|---|
| 1 | 1634 | 4 | 256 | 256 |
| 2 | 163 | 3 | 81 | 337 |
| 3 | 16 | 6 | 1296 | 1633 |
| 4 | 1 | 1 | 1 | 1634 |

Now `t` is 0, and the loop stops. The total 1634 equals `n`, so the program prints `YES`.

**What is the time complexity?** O(d^2), where `d` is the number of digits: each of the `d` digits needs a power loop of `d` rounds. With at most 10 digits, that is at most about 100 multiplications.

**What is the space complexity?** O(1): a few variables.

**Interesting observations.**

- 370 and 371 are both Armstrong numbers, side by side. The digit 0 adds nothing and the digit 1 adds 1, so they differ by exactly 1 on both sides.
- There are only a limited number of them. With `d` digits the total is at most `d` · 9^d, and from 61 digits on, that is smaller than the smallest `d`-digit number. The longest Armstrong number has 39 digits.
- The tests hold many real Armstrong numbers and their neighbours, because random numbers almost always give `NO`.

**Common mistakes.**

- Always using the power 3.
- Counting digits on `n` itself, so the second pass sees 0.
- Starting `p` at 0, so every power is 0.
- Putting `p = 1` outside the digit loop, so the powers keep growing.
- Keeping the total in an `int`.
- Printing `Yes` or `yes` instead of `YES`.

> **Note:** For a check that is almost always `NO`, a wrong program that always prints `NO` passes most random tests. Good tests must include the rare `YES` cases on purpose.

**Related problems.** `even-odd-digit-count` uses one pass of the same digit loop with a test inside. `decimal-to-octal` also builds powers by multiplying, there to find the biggest power of 8.

**Interview follow-up.** How would you print every Armstrong number from 1 to a limit `m`? Put this whole check inside a `for` loop over `i` from 1 to `m`. Then ask: how slow is that for `m` = 10^9, and can the power of each digit be stored once instead of rebuilt?

**Count the digits on a copy to get `k`, then add each digit to the power `k` on a fresh copy with a multiplying loop, and compare the 64-bit total with `n`.**
