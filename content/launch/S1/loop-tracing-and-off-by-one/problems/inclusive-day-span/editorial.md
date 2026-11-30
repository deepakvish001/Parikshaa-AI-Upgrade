## Problem

**Read 2 day numbers `d1` and `d2`, each from 1 to 365. Count the days of leave from `d1` to `d2`, with both ends included. If `d2 < d1`, the leave crosses New Year: count from `d1` up to 365, then from 1 up to `d2`.**

```text
Input:  10 14
Output: 5
```

This looks like a subtraction, and that is the trap. 14 - 10 is 4, but the student is away on 5 days: 10, 11, 12, 13 and 14. The chapter calls this the fence-post idea. A fence 4 metres long with a post every metre has 5 posts. In this problem you count the days with a loop, and you check the loop with a formula.

## Understand The Problem

**Input.** 2 whole numbers on one line. The starter has already read them into `d1` and `d2`.

- Can `d1` and `d2` be the same day? **Yes.** Then the leave is that 1 day. The answer is 1, not 0.
- Can `d2` be smaller than `d1`? **Yes.** Then the leave crosses New Year, like `360 3`.
- Is day 365 a real day? **Yes.** It is 31 December, and it is part of every leave that crosses New Year.
- Is there a day 0 or a day 366? **No.** After day 365 comes day 1 of the next year.

**Output.** 1 whole number: the count of days, both ends included.

**Process.** If there is no wrap, walk from `d1` to `d2` and count each day. If there is a wrap, walk from `d1` to 365, then from 1 to `d2`, and count each day on both walks.

> **Note:** "Both ends included" is the key phrase. Each time you read it, ask yourself: does my loop really visit the first value, and does it really visit the last value?

## Coming Up With The Solution

Let us fill Pema ma'am's register by hand first.

**Example 1:** `10 14` → `5`

Why this example? It is the first sample. The days are 10, 11, 12, 13 and 14. Subtraction gives 4, so it shows at once that subtraction alone is 1 short.

**Example 2:** `360 3` → `9`

Why this example? It is the New Year case. Days 360, 361, 362, 363, 364 and 365 are 6 days. Days 1, 2 and 3 are 3 days. In all, 9 days. Day 365 must be in the first part, or the answer is 8.

**Example 3:** `100 100` → `1`

Why this example? It is the smallest leave. The loop must run exactly 1 round. A loop with `d < d2` runs 0 rounds here and prints 0, which is clearly wrong: the student did miss that day.

**Example 4:** `2 1` → `365`

Why this example? It is the longest wrap. From day 2 to day 365 is 364 days, then day 1 is 1 more. The student is away on every day of the year: all 365 days.

**Observations.**

- From `a` to `b`, both included, there are `b - a + 1` values. Here that is `d2 - d1 + 1`.
- With a wrap, the first part has `365 - d1 + 1` days and the second part has `d2` days.
- So the wrap answer is `366 - d1 + d2`. For `360 3` that is 366 - 360 + 3 = 9.
- Off-by-one mistakes show up on the smallest cases: the same day, 2 days in a row, and a wrap of 2 days like `365 1`.

### Brute force

A very literal way is to look at all 365 days of the year and ask about each one: is this day inside the leave?

```text
READ d1, d2
count ← 0
FOR day FROM 1 TO 365:
    IF d2 >= d1: inside ← (d1 <= day AND day <= d2)
    ELSE:        inside ← (day >= d1 OR day <= d2)
    IF inside: count ← count + 1
PRINT count
```

It always does 365 checks, even for a 1-day leave. It is correct, and it is a good second opinion, because it does not depend on where a loop starts or stops.

### Optimal

Walk only over the days of the leave. Each round of a loop is one day, so the number of rounds is the answer.

```text
READ d1, d2
count ← 0
IF d2 >= d1:
    FOR d FROM d1 TO d2 (both included): count ← count + 1
ELSE:
    FOR d FROM d1 TO 365 (both included): count ← count + 1
    FOR d FROM 1 TO d2 (both included):   count ← count + 1
PRINT count
```

**A wrong turn: `d < d2`.** Many loops in this course use `<`, so the hand types it by habit. But `for (d = d1; d < d2; d++)` stops before `d2`. For `10 14` it visits 10, 11, 12 and 13, and prints 4.

**Another wrong turn: the wrap formula `365 - d1 + d2`.** It looks right, but it counts the days from `d1` to 365 as `365 - d1`. That is the same fence-post mistake again. For `360 3` it gives 365 - 360 + 3 = 8. In Python, `range(d1, 365)` makes the same mistake, because a `range` stops before its second number.

> **Note:** A trace of the smallest case catches both wrong turns. Try `100 100` for the first part and `365 1` for the wrap. If either gives a different count than your fingers, the loop limit is wrong.

## Writing The Solution

Check these before you submit:

- Is the no-wrap condition `d <= d2`, with the `=`?
- Does the first wrap loop go up to 365 (in Python, `range(d1, 366)`)?
- Does the second wrap loop start at 1, not at 0?
- Is the `if` test `d2 >= d1`, so that the same day goes to the simple case?
- Do you print the count once, after the loops?

[[code-tabs]]

The code uses 2 loops for the wrap case. You could also use one `while` loop that steps from `d1` and jumps from 365 back to 1. The 2 loops are easier to trace, and each one has a clear first and last value.

## Testing / Reflection

Let us dry-run the code on the first sample, `10 14`.

[[visual:day-span-dry-run]]

| Round | d | count after |
|---|---|---|
| 1 | 10 | 1 |
| 2 | 11 | 2 |
| 3 | 12 | 3 |
| 4 | 13 | 4 |
| 5 | 14 | 5 |

After round 5, `d` becomes 15, and `15 <= 14` is false. The loop ends and 5 is printed. The formula `14 - 10 + 1` also gives 5, so the loop and the formula agree.

**What is the time complexity?** O(span): the loops run once for each day of the leave, at most 365 rounds. The brute always does 365 checks. Both are tiny.

**What is the space complexity?** O(1): only a few whole numbers.

**Interesting observations.**

- The value of `d` after the no-wrap loop is `d2 + 1`. A loop stops on the first value that breaks the condition.
- The number of rounds of `for (d = a; d <= b; d++)` is always `b - a + 1`. Learn this rule once and use it to check any counting loop.
- The wrap case is 2 ordinary ranges glued together. Splitting a hard range into easy ranges is a habit that helps in many problems.

**Common mistakes.**

- Printing `d2 - d1`, which is 1 short.
- Using `d < d2` in the loop, which is the same mistake in loop form.
- Stopping the first wrap loop at 364, or writing `365 - d1 + d2`.
- Starting the second wrap loop at 0, which adds a day that does not exist.
- Writing `d2 > d1` in the `if`, so the same day falls into the wrap case and prints 366.

> **Note:** Before you trust a formula, run it on the smallest input and on the largest. `1 1` must give 1, and `2 1` must give 365.

**Related problems.** `running-minimum-print` asks you to keep a value correct after every round of a loop, and to trace it row by row. `fix-the-average-loop` gives you a loop that runs 1 round too few, and asks you to find it.

**Interview follow-up.** What changes in a leap year, where the year has 366 days? Only the number 365 in the wrap loop and in the formula. A good follow-up question is: where else in your code does the length of the year hide? Name it once as a variable, like `yearDays`, and the change is in one place.

**Count a range with both ends included as last minus first plus 1, and check the loop on the smallest case before you trust it.**
