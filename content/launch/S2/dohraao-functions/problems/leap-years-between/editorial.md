## Problem

**For each order, count how many years from `y1` to `y2` (both included) are leap years. Write `isLeap(y)` for one year, and `countLeapYears(y1, y2)` that calls it for every year of the range.**

```text
Input          Output
3              2
2020 2024      0
1899 1901      1
2000 2000
```

From 2020 to 2024 the leap years are 2020 and 2024, so the answer is `2`. From 1899 to 1901 there are none: 1900 is divisible by 100 but not by 400. The range 2000 to 2000 is one year, and 2000 is a leap year.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the loop bounds and the data type, and they show that you think about the whole input.

Let's break the statement into its **key parts**:

- We get `t` **orders**. Each order is one range `y1 y2`.
- For each order we print **one number: the count of leap years** in the range.
- **Both ends are included.** If `y2` is a leap year, it must be counted. This is the detail that is easiest to lose.
- The rule has **three levels**: 400, then 100, then 4. The order of the checks matters.
- Two functions: `isLeap` answers yes or no for one year, and `countLeapYears` uses it many times. This is the revision idea of the chapter: one small tool, called inside another.

Before any logic, let's write the shape of the code:

```cpp
bool isLeap(long long y) {
    // true if y is a leap year
}

long long countLeapYears(long long y1, long long y2) {
    // count the years from y1 to y2 where isLeap is true
}
```

We know what goes in (two years), what comes out (one count), and who calls whom.

### Questions about the input

- Can `y1` be equal to `y2`? **Yes.** Then the range is one year.
- Can `y1` be bigger than `y2`? **No.**
- How big can a year be? **Up to 10^9.** This fits in a 32-bit `int`, but we use `long long` (C++) and `long` (Java) to keep the habit safe.
- How long can a range be? **At most 10^5 years more than `y1`.** So a loop over every year is fast enough.

> **Note:** "How long can the range be?" decides the method. With a range of 10^5 years and at most 10 orders, a loop does about 10^6 checks. That is small.

### Questions about the output

- One line per order, in input order.
- The answer can be `0`, for example from 2101 to 2103.

## Coming Up With The Solution

Let's look at some examples first.

```text
2020 2024  ->  2
```

**Why this example?** It is the simple case. The leap years are at both ends, so a loop that forgets the last year prints `1`.

```text
1899 1901  ->  0
```

**Why this example?** 1900 is divisible by 4, but it is a century and not divisible by 400. Code that only checks `% 4` prints `1` here.

```text
2000 2000  ->  1
```

**Why this example?** It is a one-year range, and 2000 is a century that is a leap year after all. It checks the 400 rule and the "both ends included" rule together.

Some observations:

- Every year in the range must be looked at once, so the work grows with the length of the range.
- Each check is three `%` operations at most, so one year costs `O(1)`.
- The answer never depends on other orders. Each order is a fresh count.

### Brute force

The most direct idea is to ask a library. Python has `calendar.isleap(y)`, and we can count with it:

```python
import calendar

def count_leap_years(y1, y2):
    return sum(1 for y in range(y1, y2 + 1) if calendar.isleap(y))
```

This is correct, but it hides the rule we must know. In an interview you are asked to write the rule yourself, and in C++ or Java there is no such ready function.

### Optimal

Let's write the rule as a function, checking from the strongest rule to the weakest:

```python
def is_leap(y):
    if y % 400 == 0:
        return True
    if y % 100 == 0:
        return False
    return y % 4 == 0
```

Why this order? If we check `% 4` first, 1900 says "yes" and we never reach the century rule. **The most special case goes first.**

Now the counter. It calls `is_leap` for every year and adds one when the answer is true:

```python
def count_leap_years(y1, y2):
    count = 0
    for y in range(y1, y2 + 1):
        if is_leap(y):
            count += 1
    return count
```

Let's run it by hand on the order `1899 1901`, starting from the first year:

- `y = 1899`: `1899 % 400` is not 0, `1899 % 100` is not 0, `1899 % 4 = 3`. Not leap. `count = 0`.
- `y = 1900`: `1900 % 400 = 300`, not 0. `1900 % 100 = 0`, so return false. `count = 0`.
- `y = 1901`: `1901 % 4 = 1`. Not leap. `count = 0`.
- The loop ends after `y2 = 1901`, because `range` stops before `y2 + 1`. We print `0`.

> **Note:** In Python, `range(a, b)` stops **before** `b`. To include `y2` we write `range(y1, y2 + 1)`. In C++ and Java the same idea is `y <= y2`, not `y < y2`.

A wrong turn worth seeing: a quick first try is `return y % 4 == 0`. It passes 2020, 2024 and 2000, and many people stop testing there. Then 1900 comes and the answer is wrong. **Lesson: when a rule has exceptions, test one value for each exception.**

A follow-up idea: the number of leap years in `1..y` is `y / 4 - y / 100 + y / 400` (integer division). The answer for a range is that value for `y2` minus that value for `y1 - 1`. It works in `O(1)` for any range, but the `y1 - 1` is easy to get wrong: subtract the value for `y1` and the first year is lost.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isLeap` check 400 before 100, and 100 before 4? Yes.
- Does the loop include `y2`? Yes: `y <= y2`, or `range(y1, y2 + 1)`.
- Is `count` set to 0 inside the function, so every order starts fresh? Yes.
- Do we print one line per order? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every leap year found, and every answer printed.

[[visual:leap-years-between-dry-run]]

### What is the time complexity?

Each year costs `O(1)`, so one order costs `O(y2 - y1 + 1)`. Over all orders the time complexity is `O(t · L)`, where `L` is the longest range, at most about 10^6 checks here.

### What is the space complexity?

`O(1)` extra. We only keep `count` and the loop year.

### Interesting observations

- `isLeap` is the same tool as in an earlier chapter. We did not change it; we only called it in a loop. That is why small functions are worth writing well once.
- The order of `if` checks is part of the logic. Most special case first.
- The formula `y / 4 - y / 100 + y / 400` counts the same thing without a loop, which matters when ranges are huge.

### Common mistakes

- Checking only `y % 4 == 0`, so 1900 and 2100 count as leap years.
- Writing `y < y2`, so the last year is never checked.
- Using the formula with `y1` instead of `y1 - 1`, so a leap year at `y1` is lost.
- Forgetting to reset `count` for the next order.

### Edge cases our tests check

One-year ranges, ranges with no leap year, centuries like 1900 and 2100, the leap centuries 2000 and 400, the year 10^9, a leap year at each end of a range, and ranges of exactly 10^5 years.

### Interview follow-ups

- "Ranges can now be up to 10^9 years long. What changes?" Use the formula, because a loop would be too slow.
- "How many days are there from `y1` to `y2`?" It is `365` per year plus one for each leap year, so the same count helps.

**Reflection links a new idea to an old one: a count over a range is just a yes-or-no function called once for every value.**
