## Problem

**A library book has the code `n` (0 ≤ n ≤ 10^9). Print its last digit, a space, and the number you get when you remove that last digit.**

```text
Input:  4729
Output: 9 472
```

This is the most used digit trick in all of programming. You will use it again in every problem that breaks a number into its digits.

## Understand The Problem

Look at what each part of the output means and how big it can be.

**Input.** One whole number `n`, already read for you, from 0 up to 1000000000.

- Does it fit in an `int`? **Yes.** 1000000000 is less than 2147483647.
- Can `n` have only one digit? **Yes.** Then the rest is 0.
- Can the last digit be 0? **Yes**, as in 4720. We must still print that `0`.

**Output.** 2 numbers with one space: first the last digit (always from 0 to 9), then the rest of the number.

**Process.** Our numbers are written in base 10. Every place is worth 10 times the place on its right. So 4729 is 472 tens and 9 ones: 4729 = 472 × 10 + 9.

> **Note:** This is the same idea as hours and minutes, with a group size of 10 instead of 60. The rest is how many full tens fit in `n`, and the last digit is what is left over.

Once you see `n` as "full tens plus a leftover", both parts come straight from the 2 operators you just learned. The quotient by 10 is the rest, and the remainder by 10 is the last digit.

## Coming Up With The Solution

Let us try a few codes by hand.

**Example 1:** `4729` → `9 472`

Why this example? It is the first sample. 4729 / 10 = 472.9, and integer division cuts it to 472. The remainder is 9.

**Example 2:** `7` → `7 0`

Why this example? It is the second sample. One digit only: 7 = 0 × 10 + 7. So the rest is 0, and we print it.

**Example 3:** `4720` → `0 472`

Why this example? The last digit is 0. A program that prints only non-zero digits would skip it. It also catches the `n - d` mistake, which would print `0 4720`.

**Example 4:** `100` → `0 10`

Why this example? The rest is 10, not 1. Integer division removes exactly one digit, and the zeros in the middle stay.

**Observations.**

- `n % 10` is always between 0 and 9, so it is always one digit.
- `n / 10` has one digit less than `n`, or it is 0 when `n` has one digit.
- Nothing here changes for big numbers. The trick works the same for 7 and for 999999999.

### Brute force

A very literal way is to treat the code as text, like reading it off the book's label.

```text
code ← the input as text
last ← the last character of code
rest ← all characters before the last one
IF rest is empty: rest ← "0"
PRINT last, rest
```

This is correct and easy to picture. But it works on characters, not numbers, and it needs a special case for one-digit codes. It also needs text tools you have not met. The arithmetic way needs no special case at all.

### Optimal

Division by 10 shifts the number one place to the right. The remainder catches the digit that falls off.

```text
READ n
d ← n % 10     (last digit)
r ← n / 10     (whole-number division)
PRINT d, " ", r
```

**A wrong turn.** `d = n / 10` and `r = n % 10`. The operators are swapped, and `4729` prints `472 9`. A quick check saves you here: the first number must be a single digit.

**Another wrong turn.** `r = n - d`. This takes away the value of the last digit, so 4729 becomes 4720. The digit is now 0, but it is still there. The number did not get shorter. Only division by 10 removes a place.

**A third wrong turn.** In Python, `r = n / 10` prints `472.9`. Python's `/` always gives a decimal. Use `//`.

> **Note:** `%` needs 2 numbers. `n % 10` means "the remainder when `n` is divided by 10". It has nothing to do with percent. A percentage is written `value * p / 100`.

## Writing The Solution

Two lines of work. Before you submit, check:

- Is the first number `n % 10`?
- Is the second number `n / 10` (C, C++, Java), `n // 10` (Python) or `Math.trunc(n / 10)` (JavaScript)?
- Do I print the last digit first and the rest second?
- Do I print `0` for the rest when `n` has one digit?
- Did I test `0`, `7`, `4720` and `1000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `4729`.

[[visual:book-code-dry-run]]

| Step | n | d | r | printed |
|---|---|---|---|---|
| read | 4729 | – | – | – |
| last | 4729 | 9 | – | – |
| rest | 4729 | 9 | 472 | – |
| print | 4729 | 9 | 472 | `9 472` |

Check it backwards: 472 × 10 + 9 = 4729. The answer is right. Now run `1000000000` in your head. The last digit is 0, and the rest is 100000000, one zero fewer.

**What is the time complexity?** O(1). One remainder, one division and one print. The text brute force is O(D), where D is the number of digits, at most 10.

**What is the space complexity?** O(1): 3 boxes, `n`, `d` and `r`.

**Interesting observations.**

- `n == (n / 10) * 10 + n % 10` is true for every non-negative `n`.
- Doing it again on `r` gives the next digit: 472 % 10 = 2. With a loop, which comes later in the course, you can walk through all the digits one by one.
- `n % 100` gives the last 2 digits and `n / 100` removes 2 digits. The group size decides how much you cut.

**Common mistakes.**

- Swapping `/` and `%`.
- Writing `n - d` and thinking the digit is gone.
- Using `/` in Python or JavaScript, which keeps the decimal part.
- Forgetting the `0` when `n` has one digit or ends in 0.

> **Note:** For negative numbers, C++ and Java give a negative last digit: `-47 % 10` is `-7`. In this problem `n` is never negative, so you do not need to worry, but keep it in mind for later.

**Related problems.** `minutes-to-hours` uses the same pair of operators with 60. `digit-sum-three-digit` uses this trick 3 times to add the digits of a 3-digit number.

**Interview follow-up.** How do you get the first digit of a 4-digit number? Divide by 1000: `4729 / 1000` is 4. And how do you get the middle digit 7? `(4729 / 100) % 10`: first cut off 2 digits, then take the last one. These 2 steps answer most digit questions.

**`n % 10` gives the last digit and `n / 10` removes it: these 2 operators are the key to every digit problem.**
