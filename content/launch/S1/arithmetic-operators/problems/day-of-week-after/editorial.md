## Problem

**Days are numbered 0 (Monday) to 6 (Sunday). Today is day `d`. Print the day number after `n` more days, where `n` can be as large as 10^9.**

```text
Input:  2 10
Output: 5
```

This looks like the clock problem with a smaller wheel. It is, but it has 2 traps of its own: the number that goes after `%`, and where the brackets go.

## Understand The Problem

**Input.** One line with 2 whole numbers: `d` (0 to 6) and `n` (0 to 10^9). The starter has already read them into `int` variables.

- Can `n` be 0? **Yes.** Then the answer is `d` itself.
- Can `n` be huge? **Yes**, up to 10^9 days, which is more than 2 million years. Nobody can count that on a calendar.
- Is overflow a risk? The biggest sum is 10^9 + 6 = 1000000006. The largest `int` is 2147483647, so `d + n` fits. No `long long` is needed here.

**Output.** One whole number from 0 to 6.

**Process.** Move forward `n` days on a wheel that has 7 places.

> **Note:** The day numbers go from 0 to 6, but there are **7** of them. The number that goes after `%` is always the size of the wheel (how many places), not the last label on it.

Why do the numbers start at 0? Because then "day number" and "days since Monday" are the same thing. Monday is 0 days after Monday, Wednesday is 2 days after Monday. That makes the maths clean, as we will see.

## Coming Up With The Solution

Let us try some days by hand.

**Example 1:** `2 10` → `5`

Why this example? It is the first sample. Today is Wednesday (2). Count 10 days: Thursday, Friday, ..., and after Sunday the week starts again. Counting from Monday, we are 2 + 10 = 12 days in. One full week is 7 days, and 12 − 7 = 5 are left, so it is Saturday (5). In one step: 12 % 7 = 5.

**Example 2:** `6 1` → `0`

Why this example? Sunday plus 1 day is Monday. 6 + 1 = 7, and 7 % 7 = 0. Without `% 7` we would print 7, a day that does not exist.

**Example 3:** `0 7` → `0`

Why this example? Exactly 1 week later it is the same day. This is the test that tells `% 7` apart from `% 6`: 7 % 6 = 1 would wrongly say Tuesday.

**Example 4:** `5 1000000000` → `4`

Why this example? It is the second sample and the size of the real tests. 5 + 1000000000 = 1000000005, and 1000000005 % 7 = 4, so it is Friday. `%` does in 1 step what a calendar never could.

**Observations.**

- Every full week brings us back to the same day. So only the leftover days, `n % 7`, really move us.
- Day `d` is `d` days after a Monday. So "`n` days after day `d`" is "`d + n` days after a Monday".
- Taking `% 7` of "days after Monday" gives the day number directly, because the numbering starts at 0.

### Brute force

Skip the weeks, then walk the rest by hand:

```text
weeks ← n / 7
left ← n − weeks × 7          (at most 6 days)
day ← d
REPEAT left times:
    day ← day + 1
    IF day = 7: day ← 0
PRINT day
```

Walking all `n` days one by one would take up to 10^9 steps, which is far too slow. Even this smarter walk needs a loop and an `if`, which you have not met yet. One `%` does the whole job.

### Optimal

```text
READ d, n
s ← d + n          (days after a Monday)
PRINT s % 7
```

In one line of code it is `(d + n) % 7`, and the brackets are not optional.

**A wrong turn.** "The last day is 6, so I will use `% 6`." For `2 10` that gives 12 % 6 = 0, Monday, but the right answer is Saturday. A wheel with labels 0 to 6 has 7 places. `% 6` would make a week of 6 days, with no Sunday at all.

**Another wrong turn.** Leaving out the brackets: `d + n % 7`. Precedence says `%` runs before `+`, so the computer works out `d + (n % 7)`. For `2 10` that is 2 + 3 = 5, which is right by luck! But for `4 5` it is 4 + 5 = 9, a day number past Sunday. The first sample hides this bug; the second sample catches it (5 + 6 = 11).

> **Note:** A wrong formula can pass a sample by luck. When you check by hand, pick an input where the leftover days carry you past Sunday, like `4 5` or `6 6`.

**A third wrong turn.** No `% 7` at all: printing `d + n`. That prints 12 for the first sample. It is the same mistake as the clock without `% 24`.

## Writing The Solution

The work is 1 line. Check these before you submit:

- Do I use `% 7`, not `% 6`?
- Are there brackets: `(d + n) % 7`?
- Is the answer always from 0 to 6?
- Did I try `6 1` (Sunday to Monday) and `0 7` (one full week)?
- Do I print only the number?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `2 10`.

[[visual:mess-day-dry-run]]

| Step | d | n | s | day | printed |
|---|---|---|---|---|---|
| read | 2 | 10 | – | – | – |
| sum | 2 | 10 | 12 | – | – |
| day | 2 | 10 | 12 | 5 | – |
| print | 2 | 10 | 12 | 5 | `5` |

Now try `6 1000000000` on paper. s = 1000000006. You do not need to divide that by hand: 10^9 % 7 = 6 (check it once with a calculator), so the answer is (6 + 6) % 7 = 12 % 7 = 5. The program gets the same 5.

**What is the time complexity?** O(1). One addition and one remainder, whatever `n` is.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- `(d + n) % 7` and `(d + n % 7) % 7` give the same answer. You may shrink `n` first and wrap again at the end. That trick matters when `d + n` could overflow.
- The answer repeats every 7 values of `n`. If you list the answers for n = 0, 1, 2, ..., you see 7 numbers again and again.
- The same pattern solves "which seat after `n` turns", "which colour of a 3-colour light", and many more. Only the wheel size changes.

**Common mistakes.**

- `% 6` instead of `% 7`.
- `d + n % 7` without brackets.
- No `%` at all.
- Trusting the first sample, which `d + n % 7` passes by luck.

> **Note:** Here `int` is safe because 10^9 + 6 is below 2147483647. If `n` could reach 2 × 10^9, the sum would overflow. Then you would take `n % 7` first, or use `long long` / `long`.

**Related problems.** `clock-after-minutes` wraps hours with `% 24` after carrying minutes. `four-digit-sum-and-reverse` uses `/` and `%` to pull a number apart instead of wrapping it.

**Interview follow-up.** What if the question asked for the day `n` days **before** today? Then you need `d − n`, which can be negative, and C++ and Java give a negative remainder. A safe form is `((d - n % 7) + 7) % 7`: shrink `n` first, add 7 so the value is never negative, then wrap.

**A wheel with labels 0 to k − 1 has k places: move with `+`, wrap with `% k`, and keep the brackets.**
