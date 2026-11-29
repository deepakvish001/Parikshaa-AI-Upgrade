## Problem

**Sheetal has the account book for `T` days (1 ≤ T ≤ 10^4). Day `i` has `n` amounts (1 ≤ n ≤ 2 × 10^5), each from −10^9 to 10^9: a sale is positive and a refund is negative. The sum of all the `n` values is at most 2 × 10^5. For each day, print the sum of its amounts on its own line.**

```text
Input:  3
        3
        500 -200 1000
        2
        70 30
        1
        -45
Output: 1300
        100
        -45
```

Each case now has its own list. That brings in the most common bug of this chapter: a total that is not set back to 0 when a new case starts.

## Understand The Problem

**Input.** Line 1 has `T`. Each day then takes 2 lines: one with `n`, and one with the `n` amounts. The starter is empty, so you read all of it.

- Can a day's total be negative? **Yes.** A day with more refunds than sales ends below 0. The third day of the first sample is just `-45`.
- Can a day's total pass 2^31 − 1? **Yes.** Up to 2 × 10^5 amounts of 10^9 make 2 × 10^14. So the total needs 64 bits. One amount alone fits in an `int`.
- What does "the sum of `n` over all days is at most 2 × 10^5" mean? The **whole input** has at most 2 × 10^5 amounts. It can be one huge day or 10^4 small days, but never 10^4 huge days.
- Is every day separate? **Yes.** Day 2's answer must not include anything from day 1.

**Output.** `T` lines; line `i` is the total of day `i`.

> **Note:** The sum-of-`n` line is a promise about the whole file. It tells you that reading every number once is fast enough. Your loop for one day must run `n` times for that day, never up to the largest `n` the bounds allow.

## Coming Up With The Solution

For one day, this is the running total from the loops chapter: start `total = 0`, read `n` numbers, and add each one. Put that inside the `T` loop. The one new rule: `total = 0` must happen **at the start of every day**, inside the outer loop. The easy way to be sure is to declare `total` there, not above the loop.

**Example 1:** days `500 -200 1000`, `70 30`, `-45` → `1300`, `100`, `-45`

Why this example? It is the first sample. If `total` is made once before the loop, day 1 is still right (`1300`). But day 2 then prints `1400` and day 3 prints `1355`. A sample with one day can never show this bug.

**Example 2:** days `1000000000 1000000000 1000000000` and `-1000000000 -1000000000` → `3000000000` and `-2000000000`

Why this example? It is the second sample. The first total is more than 2^31 − 1, so an `int` total wraps to `-1294967296`. The second total, −2000000000, still fits in an `int`, so only the first line goes wrong.

**Example 3:** one day with `n = 4`: `5 -5 5 -5` → `0`

Why this example? Sales and refunds cancel out. The answer 0 is a normal answer, not "no answer", and it must still be printed.

| Day | Amounts | Right total | Total not reset |
|---|---|---|---|
| 1 | 500 -200 1000 | 1300 | 1300 |
| 2 | 70 30 | 100 | 1400 |
| 3 | -45 | -45 | 1355 |

**Observations.**

- The bug in the last column grows from day 2 on. It never shows on day 1.
- The amounts of one day are all on one line, but `cin >> x` and the `In` class do not care about lines. They read the next number wherever it is.
- The total work is the number of amounts in the whole input, at most 2 × 10^5, plus `T`.

### Brute force

Read the input line by line. For each day, split the line of amounts into a list and let the language add the list (Python's `sum`).

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line and split it into a list of n numbers
    PRINT the sum of the list
```

It is correct, and the list is made fresh for every day, so there is no reset bug. But it keeps a whole day in memory, and it depends on each day being on exactly one line.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    total ← 0               (64-bit, a fresh one for this day)
    REPEAT n TIMES:
        READ x
        total ← total + x
    PRINT total
```

**A wrong turn: `long long total = 0;` above the `while (t--)` loop.** It compiles, and it passes any test with one day. From day 2 on, every answer also carries all the earlier days. This is exactly the lesson's "right on test 1, wrong on test 2" bug.

**Another wrong turn: `int total = 0;` inside the loop.** The reset is right now, but 3 amounts of 10^9 already pass 2^31 − 1. The second sample prints `-1294967296` on line 1.

> **Note:** For every variable, ask: "does it belong to one case, or to the whole program?" `t` belongs to the program. `n`, `x` and `total` belong to one case, so they are declared inside the case loop.

## Writing The Solution

Check these before you submit:

- Is `total` declared inside the `T` loop, with `= 0`?
- Is `total` 64-bit (`long long`, `long`)? In C, do you print it with `%lld`?
- Does the inner loop run `n` times, using this day's `n`?
- Is there exactly one output line per day, printed after that day's inner loop?
- Did you test with 2 or more days, as in the first sample?
- Do the samples print `1300 100 -45` and `3000000000 -2000000000`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:day-total-dry-run]]

| tc | n | x read | total after |
|---|---|---|---|
| 1 | 3 | 500, -200, 1000 | 1300 |
| 2 | 2 | 70, 30 | 100 |
| 3 | 1 | -45 | -45 |

At the start of each row, `total` is 0 again. That is the whole point.

**What is the time complexity?** O(T + sum of n): every amount is read and added once, and each day costs one more step to print. With the bounds that is at most about 2.1 × 10^5 steps. The brute force has the same time but keeps up to 2 × 10^5 numbers in a list.

**What is the space complexity?** O(1) for the optimal code: one `total`, one `x`, one `n`.

**Interesting observations.**

- If the statement had no sum-of-`n` line, `T = 10^4` days of `n = 2 × 10^5` each would mean 2 × 10^9 numbers, far too big to read in time. The promise is what makes the simple loop fast enough.
- A negative total prints with its minus sign. There is nothing special to do.

**Common mistakes.**

- Declaring `total` above the case loop.
- Keeping `total` in an `int`.
- Printing the total inside the inner loop, which gives `n` lines for a day instead of 1.
- Testing only with a 1-day input.

> **Note:** When you test a multi-case program by hand, always use at least 2 cases, and make the second answer smaller than the first. A missing reset then shows at once.

**Related problems.** `running-total-print` is the one-list running total from the loops chapter. `t-cases-count-passes` resets a counter per case in the same way. `t-cases-rectangle-area` is the simpler `T` shape with one product per case.

**Interview follow-up.** What if you had to print the running total after every amount, not just at the end of each day? Then the print moves inside the inner loop, and the output has `sum of n` lines. That is up to 2 × 10^5 lines, so fast output (`"\n"`, not `endl`) starts to matter.

**Declare the per-day `total` inside the case loop, start it at 0, keep it in 64 bits, and test with at least 2 cases.**
