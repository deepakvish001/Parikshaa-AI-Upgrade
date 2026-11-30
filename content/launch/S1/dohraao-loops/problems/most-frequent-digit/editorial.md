## Problem

**Rehana has a ticket number `n` (0 ≤ n ≤ 10^18). Print the digit that appears most often in `n`, and how many times it appears. On a tie, print the smaller digit. The number 0 has one digit, so `n = 0` gives `0 1`.**

```text
Input:  5155121
Output: 1 3
```

This problem puts 2 loops from the module together: a `for` loop over the 10 digits, and a digit loop with `% 10` and `/ 10` inside it. The new idea is small but easy to miss: the inner loop eats its number, so every outer pass needs a fresh copy.

## Understand The Problem

**Input.** One whole number `n`, already read in the starter.

- Can `n` be bigger than an `int`? **Yes.** 10^18 is far above 2^31 − 1. Keep `n` in `long long` (C, C++) or `long` (Java). In JavaScript it is a `BigInt`.
- Does a digit that does not appear matter? **No.** It has a count of 0, so it never wins, unless every count is 0, and that cannot happen.
- What about `n = 0`? It is written with one digit, `0`. A plain `while (m > 0)` loop runs 0 times for it and counts nothing. The answer must be `0 1`.
- What is a tie? 2 or more digits with the same, biggest count. Then the smaller digit is printed.

**Output.** One line: the digit, a space, and its count.

> **Note:** You have not met lists yet, and you do not need one. 10 separate counters would work, but the code would be long and easy to break. One counter, used again for each digit, is enough.

## Coming Up With The Solution

Think of how Rehana would do it by hand. She would not keep 10 tallies at once. She would first look for 0s in the ticket, then for 1s, then for 2s, and so on, and remember the best digit so far. That is an outer loop over `d` from 0 to 9, and inside it the "count one digit" loop from the digit chapter.

**Example 1:** `n = 5155121` → `1 3`

Why this example? It is the first sample. Digits 1 and 5 both appear 3 times. The loop meets 1 before 5, so with a strict `>` the 1 stays. With `>=` the 5 takes over and the answer turns into `5 3`.

**Example 2:** `n = 1000000000000000000` → `0 18`

Why this example? It is the second sample and the largest input. It needs 64 bits. It also shows that zeros inside and at the end of the number are counted like any other digit.

**Example 3:** `n = 0` → `0 1`

Why this example? It is the smallest input. With `while (m > 0)` the inner loop never runs, every count is 0, and the code prints `0 0`. A do-while loop looks at the last digit first and tests later, so 0 gets its one digit.

**Example 4:** `n = 7070707` → `7 4`

Why this example? Digit 0 is counted first and appears 3 times. If the copy `m` is made only once, the loop for 0 turns it into 0, and no later digit can be found. The answer would wrongly stay `0 3`.

| d | count in 5155121 | best after this d |
|---|---|---|
| 0 | 0 | 0, 0 |
| 1 | 3 | 1, 3 |
| 2 | 1 | 1, 3 |
| 5 | 3 | 1, 3 (a tie, not more) |

**Observations.**

- The inner loop runs once per digit of `n`, so at most 19 times. The outer loop runs 10 times. That is under 200 steps in all.
- The outer loop goes up from 0, so "keep the first best" and "keep the smaller digit" mean the same thing.
- Starting `best_c` at `-1` lets digit 0 become the first best even when its count is 0.

### Brute force

Turn `n` into text, and for each of the characters `0` to `9` count how often it appears with the language's count function. Keep the best one with a strict `>`.

```text
s ← n written as text
best ← none
FOR each character ch from "0" to "9":
    c ← how many times ch appears in s
    IF best is none OR c > count of best:
        best ← (ch, c)
PRINT best
```

It is correct and short. But it uses text tools, which come later in the course. We use it only to check the real solution.

### Optimal

```text
best_d ← 0
best_c ← -1
FOR d FROM 0 TO 9:
    m ← n                    (a fresh copy for this digit)
    c ← 0
    DO:
        IF m % 10 = d: c ← c + 1
        m ← m / 10
    WHILE m > 0
    IF c > best_c:
        best_d ← d
        best_c ← c
PRINT best_d, best_c
```

**A wrong turn: `m = n` above the `for` loop.** The first pass, for digit 0, is right. But it leaves `m` at 0. From then on the do-while looks at 0 once and finds nothing. The program then prints 0 and the number of zeros. A ticket with no zeros, like the first sample, gives `0 0`.

> **Note:** Ask of each variable: "does it belong to one pass of the outer loop, or to the whole program?" `m` and `c` belong to one pass, so they are set at the start of that pass. `best_d` and `best_c` belong to the whole program, so they are set once, above the loop.

## Writing The Solution

Check these before you submit:

- Are `n` and `m` 64-bit (`long long`, `long`, `BigInt` in JavaScript)?
- Is `m = n` written inside the `d` loop, next to `c = 0`?
- Is the inner loop a do-while, so that `n = 0` counts one digit?
- Is the update `c > best_c`, not `c >= best_c`?
- Does `best_c` start at `-1`?
- Do the samples print `1 3` and `0 18`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:lucky-digit-dry-run]]

| d | m at the start | c at the end | best_d, best_c |
|---|---|---|---|
| 0 | 5155121 | 0 | 0, 0 |
| 1 | 5155121 | 3 | 1, 3 |
| 5 | 5155121 | 3 | 1, 3 |
| 9 | 5155121 | 0 | 1, 3 |

The column "m at the start" is the same in every row. That is the fresh copy at work.

**What is the time complexity?** O(10 × digits): for each of the 10 digits, the inner loop walks over every digit of `n` once. With at most 19 digits that is about 190 steps. The space is O(1): only `m`, `c`, `best_d` and `best_c`.

**Interesting observations.**

- Counting from the right end of the number (with `% 10`) does not change any count. The order of digits does not matter here.
- The answer count is always at least 1, because the lucky digit appears in `n`.
- For a ticket where every digit is different, like 9876543210, every count is 1 and the tie rule gives 0.

**Common mistakes.**

- Making the copy `m = n` only once.
- Using `>=` and letting a larger digit win a tie.
- Using `while (m > 0)` and printing `0 0` for `n = 0`.
- Reading `n` into an `int`, which cannot hold 3000000000.

> **Note:** When a loop changes a variable, such as `m /= 10`, ask what that variable holds when the loop ends. Here it is 0. Any later code that needs the number again must start from `n`, not from `m`.

**Related problems.** `count-a-digit` counts one given digit, which is our inner loop. `largest-and-smallest-digit` keeps a best value while walking the digits. `digits-last-to-first` shows the `% 10` and `/ 10` walk on its own.

**Interview follow-up.** What if the ticket were given as text with up to 10^5 digits? Then it no longer fits in any number type. You would walk the characters instead, and keep one counter per digit, which is exactly what a list of 10 counters is for. You will meet lists soon.

**One counter per pass, a fresh copy `m = n` per pass, a do-while for the number 0, and a strict `>` for the tie rule.**
