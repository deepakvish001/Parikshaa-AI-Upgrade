## Problem

**Read a whole number `n` from 1 to 10^9. Print `YES` if `n` equals the sum of the factorials of its digits, and `NO` if it does not. For example, 145 = 1! + 4! + 5!.**

```text
Input:  145
Output: YES
```

This is a "special number" check from the lesson, like the Armstrong check. The outer loop takes the digits. For each digit, a small inner loop makes its factorial. At the end one comparison gives the answer. The two loops must not get in each other's way.

## Understand The Problem

**Input.** One whole number `n`, the number Ronit calls out. The starter has already read it into a variable called `n`.

- Can `n` be 1 or 2? **Yes.** Both are strong: 1! = 1 and 2! = 2.
- Can `n` have a 0 digit? **Yes.** Then you need `0!`, which is 1.
- Is the sum ever too big for an `int`? **No.** Every digit's factorial is at most 9! = 362880, and there are at most 10 digits, so the sum is at most 3628800.

**Output.** One line, `YES` or `NO`, in capital letters.

**Process.** For each digit `d` of `n`, compute `d!` and add it to `total`. After all digits, compare `total` with the original `n`.

> **Note:** The factorial `d!` is 1 × 2 × ... × `d`. So 3! = 6, 4! = 24, 5! = 120, 9! = 362880. By definition 0! = 1: the product of no numbers at all is 1, the same way a sum of no numbers is 0.

## Coming Up With The Solution

Let us check a few numbers by hand.

**Example 1:** `145` → `YES`

Why this example? It is the first sample. 1! = 1, 4! = 24, 5! = 120, and 1 + 24 + 120 = 145. The sum gives the number back, so it is strong.

**Example 2:** `26` → `NO`

Why this example? It is the second sample. 2! = 2 and 6! = 720, and the sum 722 is far from 26. Most numbers are not strong; a big digit makes the sum jump.

**Example 3:** `40585` → `YES`

Why this example? It has a 0 digit. 4! + 0! + 5! + 8! + 5! = 24 + 1 + 120 + 40320 + 120 = 40585. If your code says `0!` is 0, the sum is 40584 and you print `NO`. This one test decides whether `0!` is right.

**Example 4:** `154` → `NO`

Why this example? It has the same digits as 145, so the sum is again 1 + 120 + 24 = 145. But 145 is not 154. The order of digits does not change the sum, but it does change the number, so you must compare with the original `n`.

**Observations.**

- The digit loop destroys its number, so it must work on a copy `t`. At the end you still need `n`.
- The inner loop runs `d` times, at most 9. It must start fresh for every digit: `fact = 1` goes inside the digit loop.
- For `d` = 0 the inner loop `for i = 1 to 0` runs zero times, and `fact` stays 1. So a correct loop gives `0!` = 1 with no special case.
- Only four numbers are strong: 1, 2, 145 and 40585. The program does not need to know this, but it is a good set of tests.

### Brute force

Treat the number as text and use a ready-made factorial:

```text
READ n
total ← 0
FOR each character c of n written as text:
    total ← total + factorial(value of c)
PRINT YES if total == n, else NO
```

In Python that is `math.factorial` over `str(n)`. Our test tool uses it to check the main solution. It hides both loops that this chapter teaches, so the real solution builds everything by hand.

### Optimal

```text
READ n
total ← 0
t ← n
WHILE t > 0:
    d ← t % 10
    fact ← 1
    FOR i FROM 1 TO d:
        fact ← fact * i
    total ← total + fact
    t ← t / 10
PRINT YES if total == n, else NO
```

Two loops, one inside the other. The outer `while` runs once per digit. The inner `for` runs `d` times and builds `d!` as a running product.

**A wrong turn: `0!` as 0.** One way to write a factorial is "start at `d` and multiply by `d - 1`, `d - 2`, down to 1". It feels natural, but for `d` = 0 it starts at 0, and 0 times anything is 0. Then 40585 sums to 40584 and the program says `NO`. Start the product at 1 and multiply up to `d`; then 0 needs no special case.

**Another wrong turn: the inner loop from 0.** `for (i = 0; i <= d; i++) fact *= i;` multiplies by 0 in its very first round. Every factorial becomes 0, `total` stays 0, and every input prints `NO`, even 145.

**One more trap: `fact = 1` outside the digit loop.** Then `fact` keeps the product of the earlier digits. For 145 the factorials come out as 120, 2880 and 2880, and the sum is 5880. Reset the running product for every digit.

> **Note:** In nested loops, ask where each start value belongs. `total = 0` belongs before the outer loop, because it collects all digits. `fact = 1` belongs inside the outer loop, because each digit needs its own product.

## Writing The Solution

Check these before you submit:

- Does the digit loop work on a copy `t`, and is the comparison with `n`?
- Is `fact = 1` set again for every digit?
- Does the inner loop run `i` from 1 to `d`, not from 0?
- Does `40585` print `YES`?
- Is `total = 0` set once, before the digit loop?
- Is the answer `YES` or `NO` in capital letters, printed once?

[[code-tabs]]

Every value here fits in an `int`, so no 64-bit types are needed. In JavaScript, use `Math.floor(t / 10)` to drop the last digit.

## Testing / Reflection

Let us dry-run the code on the first sample, `145`.

[[visual:strong-dry-run]]

| Round | t | d | d! | total |
|---|---|---|---|---|
| 1 | 145 | 5 | 120 | 120 |
| 2 | 14 | 4 | 24 | 144 |
| 3 | 1 | 1 | 1 | 145 |

Now `t` is 0 and the digit loop stops. `total` = 145 and `n` = 145, so the program prints `YES`. Notice that the digits came out from the right, 5 first; for a sum the order does not matter.

**What is the time complexity?** O(d × 9), which is O(d): one outer round per digit and at most 9 inner rounds each. For 10^9 that is fewer than 100 steps.

**What is the space complexity?** O(1): `n`, `t`, `d`, `fact`, `total` and `i`.

**Interesting observations.**

- A number with a 9 and fewer than 6 digits can never be strong: 9! alone is 362880, already more than any 5-digit number.
- The sum grows slowly with the number of digits, but `n` grows 10 times per digit. For 8 digits the sum is at most 8 × 362880 = 2903040, already smaller than the smallest 8-digit number, 10000000. That is why strong numbers stop so early.
- The structure is the same as the Armstrong check: a digit loop, a small inner loop for a power or a factorial, and one comparison.

**Common mistakes.**

- Treating `0!` as 0, so 40585 prints `NO`.
- Starting the factorial loop at 0, so every factorial is 0.
- Setting `fact = 1` only once, outside the digit loop.
- Running the digit loop on `n` itself and then comparing `total` with 0.
- Using `pow` or a `double`, which is not needed and can round.

> **Note:** Test the special numbers of a problem on purpose. Here 1, 2, 145 and 40585 are the only `YES` cases, and 40585 is the only one with a 0 digit.

**Related problems.** `swap-first-last-digit` also runs a digit loop on a copy and then uses the original `n`. `remove-zero-digits` treats the digit 0 in a special way too, by skipping it instead of turning it into 1.

**Interview follow-up.** How would you print every strong number from 1 to `m`? Put this whole check inside a `for` loop over `n`. Then think: the inner factorial loop repeats the same work many times. How could you compute 0! to 9! only once, with what you know so far?

**Take the digits on a copy, build each `d!` with `fact = 1` reset for every digit and `i` from 1 to `d` (so `0!` = 1), add them, and print `YES` when the total equals `n`.**
