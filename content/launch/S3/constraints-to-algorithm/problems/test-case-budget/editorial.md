## Problem

**An O(n²) solution does exactly n · n steps on a test of size n. The judge runs every test of the file, one after another, and allows 10^8 steps in all. Print the total number of steps, and then YES if it is at most 10^8, else NO.**

```
Input:
3
100 2000 5000

Output:
29010000
YES
```

The 3 tests cost 100 · 100 = 10000, 2000 · 2000 = 4000000 and 5000 · 5000 = 25000000 steps. Together that is 29010000, well inside 10^8.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** This is the check you should do before you write any O(n²) code. The lesson's table says O(n²) is fine up to about n = 5000 to 10^4. With many tests in one file, you must add up the cost of all of them.

Break the statement into parts:

- **One test costs n · n steps.** A test of size 3000 costs 9000000 steps, not 3000.
- **Every test runs.** The cost of the file is the sum over all tests, not the cost of the largest one.
- **Budget 10^8, and "at most".** A total of exactly 10^8 is still YES.

The shape of the solution, before we know it:

```
budget(n_1, ..., n_t) -> total steps, then YES or NO
```

### Questions about the input

- How many tests? **1 to 10^4.**
- How large is one test? **Up to n = 10^5.** Then n · n = 10^10.
- Can a test be tiny? **Yes, n = 1 costs 1 step.**

### Questions about the output

- What is the largest total? **10^4 · 10^10 = 10^14**, when every test has n = 10^5.
- Does that fit in a 32-bit `int`? **No.** An `int` stops at 2147483647, about 2.1 · 10^9.
- Does one n · n even fit in an `int`? **Only up to n = 46340.** 46341 · 46341 = 2147488281 is already too big.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 10000` → 10^8 → YES.

**Why this example?** It sits exactly on the budget. A program that checks "less than" instead of "at most" prints NO and is wrong.

**Example 2:** `n = 8000, 8000` → 64000000 + 64000000 = 128000000 → NO.

**Why this example?** Each test alone fits in the budget. Together they do not. This catches anyone who looks only at the largest test.

**Example 3:** `n = 65536` → 4294967296 → NO.

**Why this example?** 65536 · 65536 = 2^32. In a 32-bit `int` this wraps around to exactly 0, and a program with `int` prints "0" and YES. A wrong type does not crash; it lies.

Let's walk through 4 tests: 6000, 5000, 4000 and 7000.

- Start: total = 0.
- Size 6000: 36000000 steps, total = 36000000.
- Size 5000: 25000000 steps, total = 61000000.
- Size 4000: 16000000 steps, total = 77000000.
- Size 7000: 49000000 steps, total = 126000000.
- 126000000 is more than 10^8, so the answer is NO.

The largest test, 7000, costs only 49000000 steps. That is under 10^8, but the file as a whole is not.

Observations:

- The cost of the file is **n_1² + n_2² + … + n_t²**.
- We need one multiplication and one addition per test.
- The total must be 64-bit, and so must each square.

### Brute force

The most direct way is to really count the steps: run the double loop of the O(n²) solution and add 1 for every step.

```
total = 0
for each test n:
    repeat n times:
        repeat n times:
            total = total + 1
```

Count its steps first. It does exactly the total number of steps, up to 10^14. At 10^8 steps per second that is 10^6 seconds, about 11 days. Even a smarter count that adds n, n times, is O(n) per test, up to 10^9 steps in all: about 10 seconds. Both are too slow.

> **Note:** Our own program has to pass the same 10^8 rule. With t ≤ 10^4 numbers in the input, O(t) work is the natural target: 10^4 steps is nothing.

### Optimal

Compute each square with one multiplication and add it:

```
total = 0
for each test n:
    total = total + n * n
print total
print YES if total <= 10^8 else NO
```

That is O(1) per test and O(t) in all.

The tempting wrong turn is to look only at the largest test: "the biggest test has n = 8000, and 8000 · 8000 = 6.4 · 10^7 is under 10^8, so it passes". **But this gives the wrong answer!** The judge does not stop after the biggest test. It runs all of them, and their times add up. With 2 tests of 8000 the file costs 1.28 · 10^8 steps.

> **Note:** In Java, `long total` is not enough. If `n` is an `int`, then `n * n` is done in 32 bits and wraps before it is added. Read `n` as `long`, or write `(long) n * n`. In C++ the same rule holds: `1LL * n * n`, or `long long n`.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is `total` 64-bit (`long long` in C++, `long` in Java)?
- Is each square computed in 64 bits, not only stored there?
- Is the check `total <= 10^8`, with "at most", not "less than"?
- Do we print 2 lines: the total first, then the verdict?

[[code-tabs]]

> **Note:** In JavaScript a plain number is exact up to 2^53, about 9 · 10^15. The total here is at most 10^14, so no `BigInt` is needed.

## Testing / Reflection

Let's run the code on the 4 tests from the walk and watch the total grow.

[[visual:budget-dry-run]]

**Time complexity:** O(t), at most 10^4 multiplications and additions. The step-counting brute force was O(n_1² + … + n_t²), up to 10^14 steps.

**Space complexity:** O(1). We never store the sizes; we add each one as it comes.

Interesting observations:

- **The sum can fail even when every test passes.** This is why contest problems say "the sum of n over all tests does not exceed …". That promise is what keeps the total small.
- **Squares grow fast.** Doubling n makes one test 4 times more costly. A test with n = 10^5 alone costs 100 times the whole budget.
- **Sum of squares is at most (sum of n) times (largest n).** If a problem promises that the sum of n is at most 2 · 10^5, the worst case for O(n²) is one single test of 2 · 10^5, which costs 4 · 10^10 steps.

How we tested it:

- A total of exactly 10^8, and one of 10^8 + 1.
- Files where every test fits alone but the sum does not.
- Sizes above 46340, where n · n passes an `int`, and 65536, where it wraps to 0.
- 10^4 tests of size 10^5, the largest total.

Common mistakes:

- Checking only the largest test.
- Storing the total in `int`, or squaring an `int`.
- Using `<` instead of `<=`.

Related problems in this chapter: `operations-to-seconds` (turn a number of operations into seconds) and `many-small-tests` (the sum over test cases in a real problem).

Interview follow-ups:

- What if the solution were O(n log n)? Then each test costs about n · log₂ n steps, and you add those instead. For n = 10^5 that is about 1.7 · 10^6 steps, so even 10^4 such tests cost only 1.7 · 10^10. That is too much for 1 second, but 50 tests of that size, about 8.5 · 10^7 steps, would fit.
- What if the time limit were 2 seconds? Then the budget is about 2 · 10^8, and only the constant in the check changes.

**Revision card:** cost of the file = n_1² + … + n_t²; add every test, not only the largest; 64-bit total and 64-bit squares; YES when the total is at most 10^8.

**The judge counts every test, so count every test before you choose your algorithm.**
