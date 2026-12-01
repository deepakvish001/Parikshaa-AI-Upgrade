## Problem

**Given `q` questions, each with 2 dates whose years go up to 10^9, print for each question how many days apart the 2 dates are. The Gregorian leap rule holds for every year: divisible by 4 is leap, except divisible by 100, unless also divisible by 400.**

```
Input:
3
15 8 1947 26 1 1950
1 1 2001 1 1 2025
28 2 2024 1 3 2024

Output:
895
8766
2
```

From 15 August 1947 it is 895 days to 26 January 1950. From 1 January 2001 to 1 January 2025 is 24 years with 6 leap days, so `24 · 365 + 6 = 8766`. And 2024 is a leap year, so from 28 February to 1 March is 2 days.

This problem sits in the stress testing chapter for a reason. A date formula has 3 or 4 small parts, and each part has a tempting wrong version that **passes all 3 samples**. The samples above use years between 1901 and 2099 and small numbers, and inside that window the wrong versions agree with the right one. The hidden tests do not stay inside that window. So we will solve the problem, and then we will catch every tempting wrong version with a brute force and random small tests, the way you would in a contest after a WA.

## Understand The Problem

Let's not jump to code. First let's pin down what "days apart" means. **It is the number of steps of 1 day you take to walk from the earlier date to the later date.** The same date twice is 0. Today and tomorrow are 1. 31 December 2023 and 1 January 2024 are 1. The order inside the question does not matter: the answer is never negative.

The calendar is ours, with 1 twist: the rule is used for **every** year from year 1, also for the years before the calendar was really adopted. A computer person calls this the proleptic Gregorian calendar. It just means 1 rule, no exceptions:

- A year divisible by 4 is leap: 2024, 1996, 8.
- But a year divisible by 100 is not leap: 1900, 2100, 1700.
- Unless it is also divisible by 400: 2000, 1600, 10^9 are leap.

So in 400 years there are `100 - 4 + 1 = 97` leap years, and 400 years have `400 · 365 + 97 = 146097` days. That number will come back as a check.

The shape of the solution, before we know it:

```
read q -> for each question: turn each date into 1 number -> print the difference
```

> **Note:** The years go up to 10^9. A billion years is about `3.65 · 10^11` days. That does not fit in a 32-bit `int`, whose largest value is 2147483647. Every day count must be `long long` in C++ and `long` in Java. The samples are far too small to show this.

### Questions about the input

- How many questions? **From 1 to 2 · 10^4.**
- How big is a year? **From 1 to 10^9.** There is no year 0.
- Is every date real? **Yes.** 29 February appears only in a leap year, and 31 April never appears.
- Can the 2 dates be the same? **Yes,** and then the answer is 0.
- Can the later date come first? **Yes.** We print the absolute difference.

### Questions about the output

- How many lines? **1 per question.**
- How large can an answer be? From 1 January of year 1 to 31 December of year 10^9 is `365242499999` days. **64 bits are needed.**
- Can it be negative? **No.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `28 2 2024 1 3 2024` → `2`.

**Why this example?** It crosses 29 February of a leap year. If your code thinks February always has 28 days, it prints 1.

**Example 2:** `31 12 1999 1 1 2001` → `367`.

**Why this example?** It crosses the whole year 2000, which is divisible by 100 but also by 400, so it is leap. A rule that says "century years are never leap" prints 366.

**Example 3:** `1 1 1900 1 1 1901` → `365`.

**Why this example?** 1900 is divisible by 4 but not leap. The most common tempting rule, "every 4th year", prints 366. Notice this example is **not** in the samples. That is on purpose: a learner who knows only the "every 4th year" rule passes all 3 samples.

**Example 4:** `31 12 2023 1 1 2024` → `1`.

**Why this example?** 2 neighbouring days, but only the second one is in a leap year. It catches a formula that puts the leap day of a year in the wrong place.

Let's count Example 2 by hand, starting from the first date. From 31 December 1999 we take 1 step and reach 1 January 2000. The year 2000 has 366 days, so 366 more steps reach 1 January 2001. In total `1 + 366 = 367`.

Now Sample 1, question 1, by hand. From 15 August 1947: August has 31 days, so 16 steps reach 31 August, and then September, October, November and December add `30 + 31 + 30 + 31 = 122`. That is 138 steps to 31 December, and 1 more to 1 January 1948: 139. 1948 is leap: 366 more steps to 1 January 1949. 1949 is not: 365 more to 1 January 1950. Then 25 steps to 26 January. In total `139 + 366 + 365 + 25 = 895`.

Observations:

- **A date is a position on 1 long line of days.** If we number every day from a fixed start, the answer is just the difference of 2 numbers.
- **A full year adds 365 or 366,** and which one depends only on the year.
- **Inside a year, a date is "days of the months before it, plus the day".** Only February changes length.
- **The leap day of year `y` sits between 28 February and 1 March of year `y`.** A date in January or February of a leap year has not reached it yet.

**A wrong turn first.** The first thing that comes to mind is a loop that walks: "start at the earlier date, add 1 day at a time until we reach the later date". On Sample 1 it gives the right answers. **But this is far too slow!** The years go up to 10^9, so 1 question can take `3.65 · 10^11` steps. Even walking 1 year at a time, it is up to 10^9 steps per question, and there are `2 · 10^4` questions. **Lesson: when a quantity can be 10^9, you need a formula for it, not a loop over it.**

### Brute force

The brute force is the walk, done 1 year at a time instead of 1 day at a time, because that is still simple and clearly correct:

```
put the 2 dates in order: (y1, m1, d1) <= (y2, m2, d2)
days = 0
for y = y1 .. y2 - 1: days += (leap(y) ? 366 : 365)
days += dayOfYear(d2, m2, y2) - dayOfYear(d1, m1, y1)
```

Why the last line? The loop counts from 1 January of `y1` to 1 January of `y2`. The first date is `dayOfYear(d1, m1, y1) - 1` days after 1 January of `y1`, and the second date is `dayOfYear(d2, m2, y2) - 1` days after 1 January of `y2`. The `-1`s cancel. `dayOfYear` adds the lengths of the months before `m`, with February 29 long in a leap year, and then adds `d`.

How slow is it? The loop runs `y2 - y1` times, so the time complexity is O(q · Y), where Y is the gap in years. For a question from year 50 to year `9.5 · 10^8` that is about `10^9` steps, and the hidden tests have `2 · 10^4` such questions: `2 · 10^13` steps. In C++ at about `10^9` simple steps per second that is hours, against a 1 second limit.

But for years from 1 to 2500 it is instant, and it is so plain that we can trust it. **That makes it the perfect brute for a stress test.** Keep that in mind; we will use it in a moment.

### Optimal

Let's give every day a number. **Day 1 is 1 January of year 1.** For a date `(d, m, y)`:

1. **The full years before it.** Years 1 to `y - 1` are full. Call `p = y - 1`. They have `365 · p` days, plus 1 for each leap year among them.
2. **The leap years among years 1 to `p`.** Multiples of 4 up to `p`: `p / 4` (integer division). Minus the multiples of 100: `p / 100`. Plus the multiples of 400, which we just removed but are leap: `p / 400`. So `p / 4 - p / 100 + p / 400`.
3. **The months before `m` in year `y`.** Keep a table `CUM[m]` of the days in months `1..m-1` of a year that is not leap: `CUM = 0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334` for `m = 0..12`.
4. **The day itself:** `+ d`.
5. **The leap day of year `y`:** if `m > 2` and `y` is leap, 29 February is already behind us: `+ 1`.

```
N(d, m, y) = 365 · p + p / 4 - p / 100 + p / 400 + CUM[m] + d + (m > 2 and leap(y) ? 1 : 0),   p = y - 1
answer = |N(second) - N(first)|
```

Let's check it on Example 2. For 31 December 1999: `p = 1998`, `365 · 1998 = 729270`, `1998 / 4 = 499`, `1998 / 100 = 19`, `1998 / 400 = 4`, so the full years give `729270 + 499 - 19 + 4 = 729754`. `CUM[12] = 334`, `d = 31`, and 1999 is not leap: `N = 729754 + 334 + 31 = 730119`. For 1 January 2001: `p = 2000`, `730000 + 500 - 20 + 5 = 730485`, `CUM[1] = 0`, `d = 1`: `N = 730486`. The difference is `730486 - 730119 = 367`. It matches.

And the 400-year check: 1 January 1600 has `p = 1599`, so `365 · 1599 = 583635` and `N = 583635 + 399 - 15 + 3 + 1 = 584023`. 1 January 2000 has `p = 1999`, so `365 · 1999 = 729635` and `N = 729635 + 499 - 19 + 4 + 1 = 730120`. The difference is `730120 - 584023 = 146097`, exactly the 400-year count. By hand this takes care: 1 slip in a 6-digit product and the check fails. That is a good reminder of why we will not trust hand arithmetic, or our own formula, without a machine check.

**Why is it correct?** `N` counts, for a date, every day from 1 January of year 1 up to and including that date. Parts 1 and 2 count the days of all full years before `y` (each year gives 365, each leap year 1 more). Parts 3 and 4 count the days of year `y` up to the date, as if February had 28 days. Part 5 adds 29 February exactly when the date is after it in a leap year. So `N(date)` is the position of the date on the line of days, and the number of steps between 2 positions is their difference.

**How big does it get?** For `y = 10^9`, `365 · p` is about `3.65 · 10^11`. `long long` holds up to about `9.2 · 10^18`, so there is plenty of room. Note that the multiplication `365 * p` must happen in 64 bits: in C++ `p` is `long long`, so `365 * p` is too.

### How a stress test finds it

The formula has 5 parts. Each part has a version that looks right, and the samples cannot tell. Here are the 3 tempting versions that come up most:

- **(A) Every 4th year is leap.** `N = 365 · p + p / 4 + ...` and `leap(y) = (y % 4 == 0)`. In the years 1901 to 2099 this is right, because 2000 is a multiple of 400 anyway.
- **(B) Leap years counted through `y`, not `y - 1`.** `N = 365 · (y - 1) + y / 4 - y / 100 + y / 400 + ...`. It also counts the leap day of year `y` itself, even for a date in January. Every date of a leap year comes out 1 day late. If both dates of a question are in leap years, or both are not, the 2 errors cancel.
- **(C) `int` instead of `long long`.** Perfect on small years, garbage from about year `5.9 · 10^6` on.

All 3 pass the 3 samples. A contest judge would say WA, and you would stare at your code. Instead, you build a stress test: **3 parts, a brute that is surely right, the fast solution you doubt, and a generator of small random tests with a seed.** Then a loop runs them until they disagree.

Here is the whole stress program in C++. `fast` is version (A), copied in as it is:

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MONTH[13] = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

int daysIn(int m, long long y) { return MONTH[m] + (m == 2 && isLeap(y) ? 1 : 0); }

// brute: put the dates in order and walk the years, 1 at a time
long long brute(long long d1, int m1, long long y1, long long d2, int m2, long long y2) {
    if (make_tuple(y1, m1, d1) > make_tuple(y2, m2, d2)) { swap(d1, d2); swap(m1, m2); swap(y1, y2); }
    long long days = 0;
    for (long long y = y1; y < y2; y++) days += isLeap(y) ? 366 : 365;
    for (int k = 1; k < m2; k++) days += daysIn(k, y2);
    for (int k = 1; k < m1; k++) days -= daysIn(k, y1);
    return days + d2 - d1;
}

// fast: the solution under test (here the "every 4th year is leap" version)
long long dayNumber(long long d, int m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 + CUM[m] + d;
    if (m > 2 && y % 4 == 0) n += 1;
    return n;
}

long long fast(long long d1, int m1, long long y1, long long d2, int m2, long long y2) {
    return llabs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1));
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        auto pick = [&](long long lo, long long hi) { return lo + (long long)(rng() % (hi - lo + 1)); };
        long long y1 = pick(1, 2500), y2 = pick(1, 2500);
        int m1 = pick(1, 12), m2 = pick(1, 12);
        long long d1 = pick(1, daysIn(m1, y1)), d2 = pick(1, daysIn(m2, y2));
        long long want = brute(d1, m1, y1, d2, m2, y2), got = fast(d1, m1, y1, d2, m2, y2);
        if (want != got) {
            printf("seed %d\n1\n%lld %d %lld %lld %d %lld\nbrute %lld, fast %lld\n", seed, d1, m1, y1, d2, m2, y2, want, got);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

The same program in Java. It uses `java.util.Random` with the seed, so its random dates differ from the C++ ones, but the idea is identical:

```java
import java.util.*;

public class Main {
    static final int[] MONTH = {0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
    static final long[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

    static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

    static int daysIn(int m, long y) { return MONTH[m] + (m == 2 && isLeap(y) ? 1 : 0); }

    // brute: put the dates in order and walk the years, 1 at a time
    static long brute(long d1, int m1, long y1, long d2, int m2, long y2) {
        if (y1 > y2 || (y1 == y2 && (m1 > m2 || (m1 == m2 && d1 > d2)))) {
            long td = d1; d1 = d2; d2 = td;
            int tm = m1; m1 = m2; m2 = tm;
            long ty = y1; y1 = y2; y2 = ty;
        }
        long days = 0;
        for (long y = y1; y < y2; y++) days += isLeap(y) ? 366 : 365;
        for (int k = 1; k < m2; k++) days += daysIn(k, y2);
        for (int k = 1; k < m1; k++) days -= daysIn(k, y1);
        return days + d2 - d1;
    }

    // fast: the solution under test (here the "every 4th year is leap" version)
    static long dayNumber(long d, int m, long y) {
        long p = y - 1;
        long n = 365 * p + p / 4 + CUM[m] + d;
        if (m > 2 && y % 4 == 0) n += 1;
        return n;
    }

    static long fast(long d1, int m1, long y1, long d2, int m2, long y2) {
        return Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1));
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            long y1 = 1 + rng.nextInt(2500), y2 = 1 + rng.nextInt(2500);
            int m1 = 1 + rng.nextInt(12), m2 = 1 + rng.nextInt(12);
            long d1 = 1 + rng.nextInt(daysIn(m1, y1)), d2 = 1 + rng.nextInt(daysIn(m2, y2));
            long want = brute(d1, m1, y1, d2, m2, y2), got = fast(d1, m1, y1, d2, m2, y2);
            if (want != got) {
                System.out.printf("seed %d%n1%n%d %d %d %d %d %d%nbrute %d, fast %d%n", seed, d1, m1, y1, d2, m2, y2, want, got);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

A few choices in it are worth copying into your own stress tests:

- **The seed is the loop counter.** Every test can be made again from its seed, so a failure is never "random luck you cannot repeat".
- **Small ranges.** Years only up to 2500. The brute stays fast, and a failing test stays small enough to read.
- **1 question per test.** A test with 1 question that fails is already almost minimal.
- **Print the test in the input format.** You can paste it straight into your real program.

**What the loop finds for (A).** The C++ loop stops at once, on seed 1:

```
seed 1
1
7 1 846 14 9 1140
brute 107631, fast 107634
```

The fast version is 3 days too many. The Java loop also stops on seed 1, with `16 8 1486 7 10 2089`, brute `220294`, fast `220298`. **Now shrink it.** A test with years 846 and 1140 is hard to check by hand, so we make it smaller while it still fails. Move both dates to 1 January: still 3 too many. Bring the years closer: 1 January 1100 to 1 January 1101 still fails (brute 365, fast 366), and 1 January 1101 to 1 January 1102 does not. So the bug lives in the year 1100, a multiple of 100 that is not a multiple of 400. The smallest clean failing test is `1 1 1900 1 1 1901`: brute 365, fast 366. Now the fix is obvious: subtract `p / 100`, add `p / 400`, and use the full leap rule in part 5. The 3 extra days in the first test are the years 900, 1000 and 1100.

**What the loop finds for (B).** Replace `fast` with version (B) and run again. The C++ loop again stops on seed 1, with the same dates: brute `107631`, fast `107632`, 1 day too many. (In Java it stops on seed 5: `28 3 1988 6 9 93`, brute `691972`, fast `691973`.) Shrink: put the first date in a year that is not leap and the second in a leap year, as close as possible. The smallest is `31 12 2023 1 1 2024`: brute 1, fast 2. Reading the formula with this test in hand shows the slip: `y / 4` counts 2024 itself, but on 1 January 2024 its leap day is still 2 months away. The fix is `p = y - 1` in all 3 divisions.

**Shrinking, step by step.** The rule is simple: change 1 thing, run both programs, and keep the change only if they still disagree. Good things to try, in this order: make the numbers closer (years nearer to each other), make them rounder (day 1, month 1), and remove parts (here a question always has 2 dates, but in a problem with arrays you delete elements). Stop when no single change keeps the failure. What is left is the smallest failing test, and it usually points at 1 line of the code. You can also let the loop do the shrinking: run it with years up to 10, then up to 100, then up to 2500, and keep the first failure from the smallest range. For version (A) the ranges up to 10 and up to 100 find nothing, because the first year where it goes wrong is 100 itself. Even that silence is a clue: the bug needs a year of 3 digits, so it is about centuries.

**What the loop cannot find: (C).** With years up to 2500, the `int` version never fails, because every day number is below `10^6`. That is a real limit of stress testing: **small random tests find wrong logic, not wrong sizes.** For sizes you add 1 test at the largest limits on purpose, and you know its answer by reasoning: from 1 January of year 1 to 31 December of year 10^9 is `10^9 / 400 = 2.5 · 10^6` full 400-year blocks of 146097 days, minus 1, which is `365242499999`. The `int` version prints garbage there. Its first failure is at `1 1 1 1 1 5879612`, where the true answer 2147483820 has just passed `2^31 - 1`.

> **Note:** A stress test is only as good as its brute and its generator. The brute must be so simple that you believe it without testing. The generator must reach the cases that matter. Here, years up to 2500 cross 1700, 1800, 1900, 2100 and so on, which is why it found (A) on the first try. With years only from 1901 to 2099 it would have run 100000 tests and found nothing.

## Writing The Solution

Sanity checks before the code:

- Is `p = y - 1` used in all 4 parts of the full-year count?
- Is the leap test the full rule, `y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)`?
- Is the extra day added only when `m > 2` and `y` is leap?
- Are all day numbers, and `365 * p`, 64-bit?
- Is the answer the absolute difference, so that the order of the dates does not matter?
- Is the output built in 1 string, since there can be `2 · 10^4` lines?

**C++.**

```cpp
const long long CUM[13] = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

bool isLeap(long long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

long long dayNumber(long long d, long long m, long long y) {
    long long p = y - 1;
    long long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && isLeap(y)) n += 1;
    return n;
}
// for each question: llabs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1))
```

**Java.**

```java
static final long[] CUM = {0, 0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334};

static boolean isLeap(long y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }

static long dayNumber(long d, int m, long y) {
    long p = y - 1;
    long n = 365 * p + p / 4 - p / 100 + p / 400 + CUM[m] + d;
    if (m > 2 && isLeap(y)) n += 1;
    return n;
}
// for each question: Math.abs(dayNumber(d2, m2, y2) - dayNumber(d1, m1, y1))
```

In Java, `365 * p` with `p` a `long` is computed in 64 bits. If `p` were an `int`, the product would be computed in 32 bits and wrap, even if you stored it in a `long` afterwards. That is the exact bug of version (C).

All divisions here are on positive numbers (`p ≥ 0`), so C++ and Java integer division, which rounds toward 0, gives the floor we want. In JavaScript there is no integer division, so the reference uses `Math.floor(p / 4)`. JavaScript numbers are 64-bit floats that hold every whole number up to about `9 · 10^15` exactly, and our day numbers stay below `4 · 10^11`, so plain numbers are safe.

[[code-tabs]]

The C++, Java and Python references follow the same steps: read `q`, and for each question compute `n1`, `n2` and their absolute difference. The C version prints with `%lld` into 1 buffer. The Python version uses `//`, which is floor division and also exact for big numbers.

## Testing / Reflection

Let's run the code on Sample 1. We watch each date turn into its day number, and each answer come out as a difference.

[[visual:far-dates-dry-run]]

15 August 1947 is day 710988 and 26 January 1950 is day 711883: 895 apart. 1 January 2001 and 1 January 2025 are days 730486 and 739252: 8766 apart. 28 February and 1 March 2024 are days 738944 and 738946: 2 apart, because day 738945 is 29 February.

**Time complexity:** O(1) per question, so O(q) in all: a few multiplications and divisions per date. The brute force is O(q · Y) where Y is the gap in years, up to `2 · 10^13` steps at the limits.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A fixed origin turns a "between" question into 2 independent ones.** We never look at both dates together. The same trick works for times of day (seconds since midnight) and for positions on any line.
- **Counting multiples is inclusion and exclusion.** `p / 4 - p / 100 + p / 400` adds the 4s, removes the 100s, and adds back the 400s.
- **The 400-year cycle is 146097 days.** It is a great check value: 1 January 1600 to 1 January 2000 must give exactly that.
- **The leap day has a place inside the year.** It sits after 28 February, so a January date of a leap year has not reached it.
- **The samples sit in the comfortable years.** 1901 to 2099 hides both leap-rule bugs. A test is only useful if it can tell a right program from a wrong one.

How we tested it:

- The year-by-year walk checked every small test, including 300 dates next to century years up to 2500 and 300 dates in January or February of leap years.
- Century questions with years up to `10^9` catch version (A) at full size.
- Questions where only 1 date is in a leap year, early in that year, catch version (B).
- Far years, and the largest answer `365242499999` in both orders, catch `int`.
- `2 · 10^4` questions from years below 100 to years near `10^9` catch the year walk.

Common mistakes:

- Treating every 4th year as leap.
- Treating century years as never leap, which breaks 2000 and 1600.
- Counting leap years through `y` instead of through `y - 1`.
- Adding the leap day for January and February dates of a leap year.
- Keeping day numbers, or the product `365 * p`, in 32 bits.
- Printing a negative answer when the later date comes first.

Interview follow-ups:

- **What if the question gives a date and a number of days, and asks for the new date?** Turn the date into `N`, add, and turn back: find the year by estimating `y ≈ N / 365.2425` and fixing it by 1 up or down, then walk at most 12 months.
- **What weekday is a date?** 1 January of year 1 is a Monday in this calendar, so the weekday is `(N - 1) % 7` counted from Monday.
- **What if the calendar changes rules at some year, as real history did in 1582?** Then the formula needs 2 pieces, and the brute walk is the safest check of the switch.
- **What if `q` is `10^6`?** The formula is still O(1) per question. Only the input reading matters then.

**Revision card:** day number from 1 January of year 1, with `p = y - 1`: `365p + p/4 - p/100 + p/400 + CUM[m] + d`, plus 1 if `m > 2` and `y` is leap; answer `|N2 - N1|` in 64 bits; check it against a year-by-year walk on random years up to 2500.

**When the samples pass and the verdict is WA, do not stare at the code: write the plain brute, let random small tests with a seed find the failing case, and shrink it until the bug is obvious.**
