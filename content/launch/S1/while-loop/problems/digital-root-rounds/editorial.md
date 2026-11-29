## Problem

**A whole number `n` from 0 to 10^18. Replace `n` by the sum of its digits until it has 1 digit. Print the number of rounds and the final digit.**

```text
Input:  9875
Output: 3 2
```

You already know the digit loop: `% 10` takes the last digit and `/ 10` removes it. This problem repeats that whole loop, so we get a `while` inside a `while`. The inner loop does one digit sum. The outer loop decides if another round is needed and counts the rounds. Nested loops look scary at first, but each loop here has its own simple job, and you can test each job on its own.

## Understand The Problem

**Input.** One number `n`. The starter has already read it into a 64-bit variable.

- Can `n` be 0? **Yes.** 0 has 1 digit, so the answer is `0 0`.
- Can `n` have 1 digit from the start? **Yes.** Then there are 0 rounds, and the digit is `n`.
- How many rounds can there be? At most 3. A number up to 10^18 has at most 19 digits, so its digit sum is at most 162 (for 18 nines). A number up to 162 needs at most 2 more rounds.

**Output.** 2 numbers on one line: the rounds, a space, and the final digit.

**Process.** While `n` has 2 or more digits, that is `n >= 10`: add up its digits into `s`, put `s` back into `n`, and count the round. When the loop stops, `n` is the final digit.

> **Note:** "Has 2 or more digits" is the same as `n >= 10`. Turning words into a simple comparison like this is often the first step of a good loop condition.

## Coming Up With The Solution

Let us play Aleena's ticket game on paper.

**Example 1:** `9875` → `3 2`

9875 → 29 → 11 → 2.

Why this example? It is the first sample, and it needs all 3 rounds. Code with only 1 digit sum stops at 29. Code with 2 stops at 11.

**Example 2:** `7` → `0 7`

Why this example? It is the second sample. The outer test `7 >= 10` is false at once, so no round runs. Code that always does a first sum prints `1 7`.

**Example 3:** `100` → `1 1`

Why this example? The zeros add nothing, and the result 1 has 1 digit after just 1 round. It also checks that the inner loop handles zeros in the middle and at the end of `n`.

**Example 4:** `1000000000000000000` → `1 1`

Why this example? It is the largest input, 10^18. It does not fit in a 32-bit `int`, so a program that reads it into an `int` works on a different number.

**Observations.**

- The inner loop destroys `n`: after it, `n` is 0. That is fine here, because we put the sum `s` back into `n` right after.
- `s` must start at 0 in **every** round. If it starts once, before the outer loop, the second round adds to the first round's sum.
- After round 1, `n` is at most 162, so the later rounds are tiny.

### Brute force

Treat the number as text. While the text is longer than 1 character, add its characters as digits, and turn the sum back into text:

```text
READ n as text t
rounds ← 0
WHILE length of t > 1:
    t ← text of (sum of the digits in t)
    rounds ← rounds + 1
PRINT rounds, t
```

This is a different way to see the same game, and it is a good checker. But it needs strings and turning numbers into text, which we have not covered yet.

### Optimal

```text
READ n
rounds ← 0
WHILE n ≥ 10:                 (outer: 1 round per digit sum)
    s ← 0
    WHILE n > 0:              (inner: add up the digits)
        s ← s + n % 10
        n ← n / 10
    n ← s
    rounds ← rounds + 1
PRINT rounds, n
```

Each loop has its 3 parts. The outer loop: the start is `rounds ← 0`, the condition is `n ≥ 10`, and the change is `n ← s`, a smaller number. The inner loop: the start is `s ← 0`, the condition is `n > 0`, and the change is `n ← n / 10`.

**A wrong turn: `if` instead of the outer `while`.** "Add the digits, and if the result has 2 digits, we are done" sounds close. But `if` runs only once. For 9875 it prints `1 29`, and 29 is not 1 digit.

**Another wrong turn: a round for a small `n`.** Doing the first sum before the loop, and only then checking, counts a round that never was needed. `7` gives `1 7` instead of `0 7`.

**A third wrong turn: `int`.** The input can be 10^18, so `n` must be `long long` / `long`. With `int`, the input is cut to 32 bits and often turns negative. A negative `n` fails `n >= 10`, so the program prints 0 rounds and a strange negative digit.

> **Note:** Put the condition first, as a `while`, so that the "nothing to do" case falls out for free. Checking only after doing the work is the usual way to count 1 round too many.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++), `long` (Java) or `BigInt` (JavaScript)?
- Is the outer condition `n >= 10`?
- Does `s` start at 0 **inside** the outer loop?
- Is the inner condition `n > 0`, with `s += n % 10` and `n /= 10`?
- After the inner loop, do you set `n = s` and add 1 to `rounds`?
- Do you print `rounds`, a space, then `n`?

[[code-tabs]]

In JavaScript the starter uses `BigInt`, so write the constants as `10n` and `0n`.

## Testing / Reflection

Let us dry-run the code on the first sample, `9875`.

[[visual:digital-root-rounds-dry-run]]

| Round | n before | digits added | s | rounds after |
|---|---|---|---|---|
| 1 | 9875 | 5, 7, 8, 9 | 29 | 1 |
| 2 | 29 | 9, 2 | 11 | 2 |
| 3 | 11 | 1, 1 | 2 | 3 |
| check | 2 | – | – | stop |

Now `n` is 2, the outer test `2 >= 10` is false, and `3 2` is printed. Notice that the inner loop takes the digits from the right.

**What is the time complexity?** O(digits of n): the first round reads at most 19 digits, and the next rounds read at most 3 and then 2. That is O(log n), and in practice about 25 steps.

**What is the space complexity?** O(1): `n`, `s` and `rounds`.

**Interesting observations.**

- The final digit has a shortcut: for `n > 0` it is `1 + (n - 1) % 9`, because a number and its digit sum leave the same remainder when divided by 9. But the shortcut does not give the number of rounds, so the loop is still needed here.
- The answer has 3 rounds only when the first sum itself needs 2 rounds, like 19, 29 or 159.

**Common mistakes.**

- `if` instead of the outer `while`, so only 1 round is done.
- A round counted for `n < 10`.
- `s = 0` written once, before the outer loop.
- `int` for `n`, which cannot hold 10^18.
- `while (n > 9)` is fine, but `while (n > 10)` stops at 10, which still has 2 digits.

> **Note:** For nested loops, test the inner loop alone first: does it give 29 for 9875? Then test the outer loop on top of it. Small checks on each loop find bugs faster than one big test.

**Related problems.** `first-power-over-limit` also runs until a value crosses a line, there from below with care for overflow. `collatz-steps` counts rounds of a rule until a value reaches 1, just like `rounds` here.

**Interview follow-up.** Return only the final digit for `n` up to 10^18, as fast as possible. Use `0` for `n = 0`, and `1 + (n - 1) % 9` otherwise. Explain why: each round keeps the remainder by 9 the same, and the last digit 1 to 9 is that remainder, with 9 in place of 0.

**An outer `while (n >= 10)` counts the rounds, an inner `while (n > 0)` adds the digits with a fresh `s`, and a 64-bit `n` holds the start.**
