## Problem

**Read a whole number `n` from 0 to 10^18. Print 2 counts on one line: how many of its digits are even, and how many are odd. The number 0 has 1 even digit.**

```text
Input:  52806
Output: 4 1
```

This is the digit loop again, now with a decision inside it. Each round takes the last digit with `n % 10`, asks "even or odd?", adds 1 to the right counter, and drops the digit with `n / 10`. Two traps wait here: the digit 0, which is even, and the number 0, where the loop never runs.

## Understand The Problem

**Input.** One whole number `n`, the shop number Kirti must paint. The starter has already read it into a 64-bit variable called `n`.

- Can `n` be 0? **Yes.** It is painted as one `0`, so the answer is `1 0`.
- Can `n` be 10^18? **Yes.** That is a 1 and 18 zeros: 18 even digits and 1 odd digit.
- Is 0 an even digit? **Yes.** A number is even when it leaves no remainder after division by 2, and 0 / 2 = 0 with remainder 0.
- Does `n` fit in an `int`? **No.** It can have 19 digits, so it needs `long long` or `long`.

**Output.** One line: the even count, one space, the odd count. The 2 counts always add up to the number of digits.

**Process.** If `n` is 0, the answer is 1 even and 0 odd. Otherwise, for each digit `d` from the right, add 1 to `even` when `d % 2 == 0`, and to `odd` when it is not.

> **Note:** The test `d % 2 == 0` is the whole rule for "even". You do not need a list of even digits. The remainder after division by 2 is 0 for 0, 2, 4, 6, 8 and 1 for the others.

## Coming Up With The Solution

Let us paint some numbers by hand, one digit at a time.

**Example 1:** `52806` → `4 1`

Why this example? It is the first sample, and it has a 0 in the middle. The digits from the right are 6, 0, 8, 2, 5. Four of them are even, including the 0. Only 5 is odd.

**Example 2:** `13579` → `0 5`

Why this example? It is the second sample. Every digit is odd, so the even counter never moves. A count of 0 is still printed: the output always has 2 numbers.

**Example 3:** `0` → `1 0`

Why this example? It is the special case. The condition `n > 0` is false at the start, so the loop runs 0 rounds and both counters stay 0. But the wall still shows one `0` in blue paint. So the right answer is `1 0`, not `0 0`.

**Example 4:** `1000000000000000000` → `18 1`

Why this example? It is the largest input. It has 18 zeros, and each one is even. A program that forgets 0 is even would print `0 19`. A program that reads `n` into an `int` gets a completely different number.

**Observations.**

- Each digit goes into exactly one counter, so `even + odd` equals the digit count.
- The order of the digits does not matter; only how many of each kind.
- 0 is the only input where the loop alone is wrong.
- The counts are at most 19, so `even` and `odd` can be `int`. Only `n` must be 64-bit.

### Brute force

Write the number as text and check each character:

```text
READ n as text
even ← 0, odd ← 0
FOR each character ch:
    IF ch is one of "02468": even ← even + 1
    ELSE: odd ← odd + 1
PRINT even, odd
```

In Python, `str(0)` is `"0"`, so 0 gets its one even digit with no special case. Our test tool uses this as a checker. But it hides the digit arithmetic, and in C you do not have strings yet in this course.

### Optimal

```text
READ n          (64-bit)
even ← 0, odd ← 0
IF n == 0: even ← 1
WHILE n > 0:
    d ← n mod 10
    IF d mod 2 == 0: even ← even + 1
    ELSE: odd ← odd + 1
    n ← n / 10
PRINT even, odd
```

The `if` before the loop handles 0. For every other number it is skipped, and the loop sorts each digit into one counter.

**A wrong turn: listing the even digits.** Some people write `if (d == 2 || d == 4 || d == 6 || d == 8)`. It looks complete, because those are the even digits people think of. But 0 is missing, so every 0 goes to `odd`. The sample 52806 then prints `3 2`. The `% 2` test cannot forget a digit, which is why it is better.

**Another wrong turn: forgetting 0.** Without the `if`, the program is right for every positive number. For `n` = 0 it prints `0 0`, as if the wall were empty. A hidden test catches it.

**A third wrong turn: reading into an `int`.** The loop is perfect, but `n` is an `int`. For 10^18 the read fails, `cin` stores 2147483647, and the program counts the digits of that number instead: `6 4`.

> **Note:** When you write a check by listing cases, ask what you left out. A rule like `d % 2 == 0` covers every digit at once, so it is safer than a list.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or `long` (Java)? In C, is it read with `%lld`?
- Does the program print `1 0` for `n` = 0?
- Is the even test `d % 2 == 0`, so that 0 counts as even?
- Does each digit go into exactly one counter?
- Is the even count printed first, then one space, then the odd count?
- Is the line printed once, after the loop?

[[code-tabs]]

In JavaScript the code uses `BigInt`, because 10^18 is beyond the exact range of a `Number`. With `BigInt` every constant needs an `n`: `10n`, `2n` and `0n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `52806`.

[[visual:parity-dry-run]]

| Round | n before | d | even after | odd after | n after |
|---|---|---|---|---|---|
| 1 | 52806 | 6 | 1 | 0 | 5280 |
| 2 | 5280 | 0 | 2 | 0 | 528 |
| 3 | 528 | 8 | 3 | 0 | 52 |
| 4 | 52 | 2 | 4 | 0 | 5 |
| 5 | 5 | 5 | 4 | 1 | 0 |

Now `n` is 0, and the loop stops. The program prints `4 1`. Round 2 is the important one: the 0 went into `even`.

**What is the time complexity?** O(d), where `d` is the number of digits: at most 19 rounds. Each round is one remainder, one test and one division.

**What is the space complexity?** O(1): just `n`, `d` and 2 counters.

**Interesting observations.**

- A quick self-check: `even + odd` must equal the number of digits. For 52806 that is 4 + 1 = 5.
- The tests target the traps: 0 itself, numbers full of zeros, all-even and all-odd numbers, and numbers too big for an `int`.
- The same "test inside the loop" idea counts any kind of digit: digits above 5, digits equal to 7, and so on.

**Common mistakes.**

- Printing `0 0` for `n` = 0.
- Treating the digit 0 as odd, or as neither.
- Printing the odd count first.
- Forgetting the space, so `4 1` becomes `41`.
- Reading `n` into an `int`.
- Doing `n = n / 10` before `d = n % 10`, so the last digit is skipped and a fake 0 is counted at the end.

> **Note:** The order inside the loop matters: first take the digit, then use it, then drop it. If you drop first, round 1 never sees the last digit, and the final round sees a 0 that is not there.

**Related problems.** `product-of-digits` uses the same loop but multiplies the digits. `decimal-to-binary` makes digits that are only 0 or 1, and it also has to treat `n` = 0 with care.

**Interview follow-up.** How would you count the digits that are bigger than the digit to their right? Keep the previous digit in a variable as you go. Then ask: what should a 1-digit number give, and what should 0 give?

**Sort each digit with `d % 2 == 0` inside the digit loop, keep `n` in 64 bits, and print `1 0` for the number 0, where the loop never runs.**
