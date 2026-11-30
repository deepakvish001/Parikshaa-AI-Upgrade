## Problem

**Sukmati's bill number `n` is between 0 and 10^18. Look at every digit of `n`. Add only the even digits (0, 2, 4, 6 and 8) and print the sum. A 0 digit counts as even but adds nothing. If `n` is 0, print 0.**

```text
Input:  4812
Output: 14
```

This problem mixes two loop ideas from the module. The first is the digit loop: `% 10` and `/ 10` inside `while (n > 0)`. The second is a filter inside the loop: an `if` that lets only some digits into the total.

## Understand The Problem

**Input.** One whole number `n`, already read for you into a 64-bit variable.

- Can `n` pass 2^31 − 1? **Yes.** It can be as big as 10^18, which has 19 digits. So `n` must be `long long` (C, C++) or `long` (Java). In JavaScript the starter reads it as a `BigInt`, because 10^18 is more than 2^53.
- Is 0 an even digit? **Yes.** 0 % 2 is 0. But adding 0 does not change the total, so it makes no difference to the answer.
- What if `n` has no even digit at all, like 13579? Then nothing is added and the answer is **0**.
- What if `n` is 0? The loop `while (n > 0)` does not run even once. The total stays 0, and 0 is the right answer. No special `if` is needed.
- How big can the answer be? The biggest is 888888888888888888 (18 eights): 18 × 8 = 144. The total is small, but `n` is not.

**Output.** One whole number: the sum of the even digits.

> **Note:** The order of the digits does not matter for a sum. The loop sees them from right to left (last digit first), and that is fine. You never need to reverse `n`.

## Coming Up With The Solution

The digit loop from the module takes `n` apart one digit at a time:

- `d = n % 10` is the last digit.
- `n = n / 10` drops that digit.
- Repeat while `n > 0`.

Inside that loop we add one `if (d % 2 == 0)`. Only then does `d` go into `total`.

**Example 1:** `n = 4812` → `14`

Why this example? It is the first sample. The loop sees 2, 1, 8, 4. The 1 is odd and is skipped. 2 + 8 + 4 = 14. It also shows that the leftmost digit (4) must be counted.

**Example 2:** `n = 20406` → `12`

Why this example? It is the second sample, with three 0 digits. The 0s pass the even test but add nothing: 6 + 0 + 4 + 0 + 2 = 12. The leftmost digit here is 2, and a loop that stops one step early loses it and prints 10.

**Example 3:** `n = 0` → `0`

Why this example? It is the smallest input. The `while` loop runs zero times, and the total 0 is printed as it is.

**Example 4:** `n = 13579` → `0`

Why this example? Every digit is odd. A program that adds the odd digits by mistake prints 25 here, so this one input shows that mistake clearly.

| Pass | n before | d = n % 10 | even? | total after |
|---|---|---|---|---|
| 1 | 4812 | 2 | yes | 2 |
| 2 | 481 | 1 | no | 2 |
| 3 | 48 | 8 | yes | 10 |
| 4 | 4 | 4 | yes | 14 |

**Observations.**

- The number of passes is the number of digits of `n`: at most 19.
- In the last pass, `n` is a single digit. The condition `n > 0` must still let that pass run.
- `total` is a counter of the "add only some" kind, so it starts at 0 before the loop.

### Brute force

Read `n` as text and walk over its characters from left to right. Turn each character into a digit and add it if it is even.

```text
READ n as text
total ← 0
FOR EACH character ch OF n:
    d ← the digit value of ch
    IF d is 0, 2, 4, 6 or 8:
        total ← total + d
PRINT total
```

It is correct, and the text never overflows. But it uses text, which this module has not taught, and it skips the digit loop that this revision is about.

### Optimal

```text
READ n                      (64-bit)
total ← 0
WHILE n > 0:
    d ← n % 10
    IF d % 2 = 0:
        total ← total + d
    n ← n / 10
PRINT total
```

**A wrong turn: `while (n > 9)`.** Some learners write this because "the loop should stop at the last digit". But when `n` becomes a single digit, the loop stops before that digit is looked at. The leftmost digit is lost. For 4812 this prints 10, and for 8 it prints 0.

**Another wrong turn: `if (d % 2 == 1)`.** The test is turned around, so the odd digits are added. For the first sample this prints 1.

> **Note:** For a digit loop, the safe condition is `n > 0`. Check it on a 1-digit number: `n = 8` must run the body exactly once.

## Writing The Solution

Check these before you submit:

- Is `n` kept in 64 bits (`long long`, `long`, `BigInt` in JavaScript)?
- Does `total` start at 0 before the loop?
- Is the loop condition `n > 0`, not `n > 9` and not `n >= 10`?
- Is the test `d % 2 == 0`?
- Does `n = 0` print `0`?
- Do the samples print `14` and `12`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:even-digit-dry-run]]

| n | d | added? | total |
|---|---|---|---|
| 4812 | 2 | yes | 2 |
| 481 | 1 | no | 2 |
| 48 | 8 | yes | 10 |
| 4 | 4 | yes | 14 |

After the fourth pass, `n / 10` makes `n` equal to 0, the loop stops, and 14 is printed.

**What is the time complexity?** O(number of digits of n). That is at most 19 passes, so it is instant for any allowed `n`. The brute force also takes one step per digit.

**What is the space complexity?** O(1): just `n`, `d` and `total`.

**Interesting observations.**

- The total never needs 64 bits (at most 144), but `n` does. Two variables in one program can need different types.
- 10^18 is the biggest input, and its answer is 0: it has a 1 and eighteen 0s.

**Common mistakes.**

- Using `while (n > 9)` and losing the leftmost digit.
- Turning the test around and adding odd digits.
- Keeping `n` in a 32-bit `int`: a bill number like 9999999999 does not even fit, and the read goes wrong.
- Adding a special case for `n = 0` that prints nothing. The plain loop already prints 0.

> **Note:** Test a digit loop with three inputs: 0, a single digit, and the biggest number. These three catch almost every digit-loop bug in this module.

**Related problems.** `sum-of-digits-big` adds all the digits of a 64-bit number with the same loop. `even-odd-digit-count` counts even and odd digits instead of adding them. `product-of-digits` multiplies the digits, where 0 changes the answer.

**Interview follow-up.** What if you must also print how many even digits there were? Keep a second counter `cnt` next to `total` and add 1 to it inside the same `if`. One loop can fill many counters at once.

**Take the digits with `% 10` and `/ 10` while `n > 0`, add a digit only when `d % 2 == 0`, and keep `n` in 64 bits.**
