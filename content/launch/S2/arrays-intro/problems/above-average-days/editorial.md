## Problem

**We get the step counts of `n` days. Count how many days are at or above the average of all days, using a function `countAtOrAbove(a)`, with no floating point and no overflow.**

```text
Input                       Output
5                           3
4000 9000 6000 3000 8000
```

The total is `30000`, so the average is `6000`. The days `9000`, `6000` and `8000` are at or above it, so the answer is `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is the average a whole number?" and "how big can the total get?" are the two questions that decide this problem.

Let's break the statement into its **key parts**:

- We get `n` **step counts**, one per day.
- The **average** is the total divided by `n`.
- We count the days that are **at or above** the average. A day equal to the average counts.
- We print **one number**: how many days, not which days.

Before any logic, let's write the shape of the code:

```cpp
int countAtOrAbove(const vector<int>& a) {
    // find the total, then count days at or above total / n
}
```

We don't know the body yet. But we know what goes in (the array) and what comes out (a count between `1` and `n`).

### Questions about the step counts

- Can a step count be zero? **Yes**.
- How big can one be? **Up to 10^9.** One value fits in an `int`.
- How big can the total be? **Up to `5·10^4 × 10^9 = 5·10^13`.** That does **not** fit in an `int`. We need `long long` (C++) or `long` (Java).

### Questions about the average

- Is the average always a whole number? **No.** For `7000 7001 7001` it is `21002 / 3`, a bit more than `7000`.
- Does a day equal to the average count? **Yes**, "at or above".

> **Note:** One answer here changes the whole plan. If the average could be rounded, `total / n` would be fine. It cannot, so we must compare with the exact average.

### Questions about the output

- Is there always an answer? **Yes.** The biggest day is never below the average, so the count is at least `1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4000 9000 6000 3000 8000   ->  3
```

**Why this example?** The average `6000` is a whole number and one day is exactly `6000`, so it checks the "at" part of "at or above".

```text
7000 7001 7001   ->  2
```

**Why this example?** The average is not whole. The day with `7000` is just below it. Any code that rounds the average down will count this day by mistake.

```text
1000000000 1000000000 0   ->  2
```

**Why this example?** The total is `2·10^9`, more than `2^31 - 1`. Code that keeps the total in an `int` gets a wrong, even negative, total.

We will use the first example for the hand run. It has a day at the average, days above and days below, and the numbers are easy to add.

Some observations:

- We need every value **twice**: once for the total, then once to compare with the average. So we **store** them and use **two loops**.
- We cannot compare during the first loop, because the average is not known until every day is added.
- Comparing with a fraction is the hard part. Let's find a way to avoid it.

### Brute force

The most direct idea: compute the average as a decimal and compare.

```python
average = total / n
count = 0
for v in a:
    if v >= average:
        count += 1
```

This works on most inputs. But a decimal (`double`) has limited precision. With a total near `5·10^13`, `total / n` can be rounded, and a day **exactly** at the average might look slightly below it. An exact fraction fixes that, but most languages have no simple fraction type.

### Optimal

Let's get rid of the division. The test is `a[i] >= total / n`. Both sides can be multiplied by `n`, because `n` is positive, and the test does not change:

**`a[i] >= total / n` is the same as `a[i] * n >= total`.**

Now there are only whole numbers. No rounding can happen.

```python
def count_at_or_above(a):
    n = len(a)
    total = 0
    count = 0
    for i in range(n):
        total += a[i]
    for i in range(n):
        if a[i] * n >= total:
            count += 1
    return count
```

Let's run it by hand on `4000 9000 6000 3000 8000`, starting from index 0. Here `n = 5`.

- Loop 1: `total` becomes `4000`, `13000`, `19000`, `22000`, `30000`.
- `i = 0`: `4000 × 5 = 20000 >= 30000`? No.
- `i = 1`: `9000 × 5 = 45000 >= 30000`? Yes, `count = 1`.
- `i = 2`: `6000 × 5 = 30000 >= 30000`? Yes, equal counts, `count = 2`.
- `i = 3`: `3000 × 5 = 15000 >= 30000`? No.
- `i = 4`: `8000 × 5 = 40000 >= 30000`? Yes, `count = 3`.

Now the second example, `7000 7001 7001`: `total = 21002`, and `7000 × 3 = 21000 < 21002`, so day 1 is not counted. The answer is `2`. Correct.

A wrong turn worth seeing: a first try often writes `average = total / n` with integer division and then `a[i] >= average`. On `7000 7001 7001`, `21002 / 3` gives `7000`, so the day with `7000` passes the test and the answer becomes `3`. **But that is the wrong answer!** Integer division throws away the `.67`. **Lesson: when a comparison has a division in it, multiply it away.**

> **Note:** In C++ and Java, `a[i] * n` with `int a[i]` and `int n` is computed in `int` and can overflow before it is compared. Write `(long long)a[i] * n` in C++ and `(long) a[i] * n` in Java. In Python, integers never overflow.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `total` a 64-bit number? Yes, `long long` / `long`.
- Is the product `a[i] * n` done in 64 bits? Yes, we cast `a[i]` first.
- Do we use `>=`, not `>`? Yes, a day at the average counts.
- Does `count` start at `0`, and does loop 2 start only after loop 1 ends? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: loop 1 grows `total`, then loop 2 compares each day times `n` with `total`.

[[visual:above-average-dry-run]]

### What is the time complexity?

Two loops over `n` days, `O(1)` work per step, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the array. We cannot avoid it: the values are needed again after the total is known.

### Interesting observations

- Multiplying both sides of `a[i] >= total / n` by `n` removed the division and every rounding problem with it.
- This is the "store it because you need it twice" pattern: a single loop cannot compare with an average it does not know yet.
- Two different traps hide in one line: the type of `total` and the type of `a[i] * n`. Both need 64 bits.

### Common mistakes

- Using integer division `total / n`, which fails when the average is not whole.
- Keeping `total` in an `int`, which overflows past `2^31 - 1`.
- Writing `a[i] * n` in `int` even when `total` is 64-bit.
- Using `>` instead of `>=`, so a day exactly at the average is not counted.

### Edge cases our tests check

One day, all days zero, all days equal, one big day and many zero days, averages like `5.75` and `10.33` with days just below them, totals far above `2^31 - 1`, and long inputs of `5·10^4` days with values near `10^9`.

### Interview follow-ups

- "Print the days themselves, not just the count." Same second loop, but print `i + 1` when the test passes.
- "Count the days strictly above the median instead." Now you need the values in sorted order, which is a later chapter.

**Reflection links a new idea to an old one: storing values in an array lets us read them twice, and the old overflow habit (64-bit totals) still applies inside the new loop.**
