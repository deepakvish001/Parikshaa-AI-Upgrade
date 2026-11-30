## Problem

**Read a whole number `n` from 0 to 10^18. Print `YES` if it reads the same from left to right and from right to left, and `NO` otherwise.**

```text
Input:  12321
Output: YES
```

A number that reads the same both ways is called a palindrome. The test is simple: a palindrome is equal to its own reverse. You already know how to build the reverse with a digit loop. The new idea in this problem is that the loop destroys `n`, so you must keep a copy of it before the loop, to have something to compare with at the end.

## Understand The Problem

**Input.** One whole number `n`, the ticket number. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** Its reverse is 0, so the answer is `YES`.
- Is every 1-digit number a palindrome? **Yes.** 7 read backwards is still 7.
- Can `n` end in 0? **Yes.** Then the answer is always `NO` (except for 0 itself), because the reverse loses that 0. The reverse of 1210 is 121.
- Does the reverse fit in an `int`? **No.** The reverse of 9999999999 is 9999999999, above 2147483647.

**Output.** One line: `YES` or `NO`, in capital letters.

**Process.** Save `original = n`. Build `rev` from the digits of `n`. After the loop, print `YES` if `rev` equals `original`.

> **Note:** After a digit loop, `n` is always 0. Every value you still need after the loop must be saved before it starts. Here that value is the number itself.

## Coming Up With The Solution

Let us check some tickets by hand.

**Example 1:** `12321` → `YES`

Why this example? It is the first sample. The digits move into `rev` as 1, 12, 123, 1232, 12321. The reverse is the same as the saved number, so the rider wins the poha.

**Example 2:** `1210` → `NO`

Why this example? It is the second sample. The first digit out is 0, and `rev` stays 0. Then `rev` grows 1, 12, 121. The reverse 121 is shorter than 1210, so they are not equal. Any number that ends in 0 behaves like this.

**Example 3:** `0` → `YES`

Why this example? It is the special value. The loop runs 0 rounds, `rev` stays 0, and `original` is 0. They are equal, so the answer is `YES` with no extra `if`.

**Example 4:** `9999999999` → `YES`

Why this example? It has 10 digits and is above 2147483647. The reverse is the same number, so it must be stored in 64 bits. An `int` `rev` overflows and turns into a different value, and the program wrongly says `NO`.

**Observations.**

- The loop runs once per digit, at most 19 times.
- The comparison happens once, after the loop. Inside the loop you cannot tell yet, because `rev` is only half built.
- A palindrome can have an odd number of digits (12321) or an even number (1221). The reverse method does not care which.
- A palindrome never ends in 0, except 0 itself, because no number starts with 0.

### Brute force

Write `n` as text. Compare the first character with the last, the second with the second last, and keep moving inwards. If any pair differs, it is not a palindrome:

```text
READ n as text
i ← first position, j ← last position
same ← true
WHILE i < j:
    IF character i ≠ character j: same ← false
    i ← i + 1, j ← j - 1
PRINT YES if same, else NO
```

This is how a person checks a palindrome by eye, and our test tool uses it as a second opinion. But it needs text tools you have not met yet. The method below uses only the digit loop you already know.

### Optimal

```text
READ n          (64-bit)
original ← n
rev ← 0         (64-bit)
WHILE n > 0:
    rev ← rev * 10 + n % 10
    n ← n / 10
IF rev == original: PRINT YES
ELSE: PRINT NO
```

**A wrong turn: comparing with `n`.** The most common bug is to build the reverse and then write `if (rev == n)`. It looks right, because "we want to know if `n` equals its reverse". But by then the loop has divided `n` down to 0. So the check really asks "is the reverse 0?", and the answer is `YES` only for the input 0. For 12321 the program prints `NO`. The fix is one line before the loop: `original = n`.

**Another wrong turn: an `int` reverse.** Some learners keep `n` as a `long long` but build `rev` in an `int`. For 9999999999, `rev` passes 2147483647 during the loop. In Java it wraps to a wrong value, and in C and C++ signed overflow is not allowed at all. The wrong `rev` never equals `original`, so a real palindrome gets `NO`.

> **Note:** Do not try to use the reverse to save the number. Keep a separate variable, `original`, that the loop never touches. Copying takes one line and makes the comparison obvious.

## Writing The Solution

Check these before you submit:

- Are `n`, `original` and `rev` all `long long` (C, C++) or `long` (Java)?
- Is `original = n` written before the loop, not after it?
- Is the update `rev = rev * 10 + n % 10`, then `n = n / 10`?
- Is the comparison `rev == original`, and is it after the loop?
- Does `0` print `YES`, and `10` print `NO`?
- Are `YES` and `NO` in capital letters, with nothing else on the line?

[[code-tabs]]

In JavaScript, `n`, `original` and `rev` are all `BigInt`. Two `BigInt` values with the same digits are equal under `===`, so `rev === original` works as the comparison.

## Testing / Reflection

Let us dry-run the code on the first sample, `12321`.

[[visual:palindrome-dry-run]]

| Round | n before | n % 10 | rev after | n after `/ 10` |
|---|---|---|---|---|
| 1 | 12321 | 1 | 1 | 1232 |
| 2 | 1232 | 2 | 12 | 123 |
| 3 | 123 | 3 | 123 | 12 |
| 4 | 12 | 2 | 1232 | 1 |
| 5 | 1 | 1 | 12321 | 0 |

Now `n` is 0, and the loop stops. `original` still holds 12321, so `rev == original` is true and the program prints `YES`. If we had compared `rev` with `n`, we would have compared 12321 with 0.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds, plus one comparison.

**What is the space complexity?** O(1): just `n`, `original` and `rev`.

**Interesting observations.**

- In round 3 of the table, `rev` and `n` were 123 and 12. For an odd number of digits, the middle digit is the point where `rev` passes `n`. For an even number, like 1221, they meet as 12 and 12.
- Every 1-digit number, and 0, is a palindrome. There are 9 two-digit palindromes: 11, 22 and so on up to 99.
- The largest reverse in this problem is 999999999999999999, the reverse of 18 nines. It is far below the 64-bit limit, so a 64-bit `rev` never overflows here.

**Common mistakes.**

- Comparing `rev` with `n` after the loop, when `n` is already 0.
- Saving the copy after the loop instead of before it.
- Keeping `rev` in an `int`, so long palindromes get `NO`.
- Printing `Yes` or `yes` instead of `YES`.
- Printing the answer inside the loop, so the output has many lines.

> **Note:** When a loop changes a variable, ask yourself before you write it: "will I need the old value after the loop?" If the answer is yes, save it first.

**Related problems.** `reverse-number-long` builds the same reverse and prints it. `sum-of-digits-big` uses the same digit loop with a running sum.

**Interview follow-up.** You only need half of the reverse. Stop the loop as soon as `rev` is greater than or equal to `n`, then check `n == rev` or `n == rev / 10`. Why does this work for both odd and even lengths, and why must numbers that end in 0 be handled first?

**A number is a palindrome when it equals its reverse; save `original = n` before the loop, build `rev` in 64 bits, and compare `rev` with the copy, never with the destroyed `n`.**
