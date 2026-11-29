## Problem

**Step `i` of a temple gets `i` diyas. For each question with `n` steps, print 1 + 2 + … + `n`. There can be 10^5 questions and `n` can be 10^9.**

```
Input:
3
1
4
10

Output:
1
10
55
```

1 step needs 1 diya. 4 steps need 1 + 2 + 3 + 4 = 10. 10 steps need 55.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the limits before you write code. Here there are two limits, and each one sets a trap: the number of questions and the size of `n`.

Break the statement into parts:

- **Step `i` gets `i` diyas.** So the answer for `n` is 1 + 2 + … + `n`, the sum of the first `n` whole numbers.
- **Many questions.** Up to 10^5 of them, each with its own `n`. The questions do not depend on each other.
- **One answer per line.**

The shape of the solution, before we know it:

```
stair_sum(n) -> 1 + 2 + ... + n
```

### Questions about the input

- What is the smallest `n`? **1.** The answer is 1.
- How large can `n` be? **Up to 10^9.** That still fits in a 32-bit `int` (at most 2147483647).
- How many questions? **Up to 10^5.** That is 10^5 lines to read, so slow input can cost real time.

### Questions about the output

- How large is the biggest answer? For `n = 10^9` it is 500000000500000000, about 5 · 10^17. It does **not** fit in an `int`. It fits in a 64-bit `long long` (C++) or `long` (Java), which go up to about 9.2 · 10^18.
- In JavaScript, a `Number` is exact only up to 2^53, about 9 · 10^15. So the answer needs a `BigInt` there.

Now we know both traps: time and size. Let's find the solution.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 1` → 1.

**Why this example?** It is the smallest input. A formula that is off by one step shows up here at once.

**Example 2:** `n = 4` → 1 + 2 + 3 + 4 = 10.

**Why this example?** It is small enough to add in your head, so we can check any formula against it.

**Example 3:** `n = 10` → 55.

**Why this example?** It is the classic one for finding the trick. Write the sum forwards, and under it the same sum backwards:

```
 1 +  2 +  3 +  4 +  5 +  6 +  7 +  8 +  9 + 10
10 +  9 +  8 +  7 +  6 +  5 +  4 +  3 +  2 +  1
--------------------------------------------------
11 + 11 + 11 + 11 + 11 + 11 + 11 + 11 + 11 + 11
```

Every column adds up to 11, and there are 10 columns. So the two rows together are 10 · 11 = 110. Each row is the sum we want, so the sum is 110 / 2 = 55.

The same works for every `n`. Column `i` has `i` on top and `n + 1 − i` below. Together they make `n + 1`, whatever `i` is. There are `n` columns, so the two rows add up to `n · (n + 1)`. One row is half of that:

**1 + 2 + … + n = n · (n + 1) / 2.**

Check it: `n = 4` gives 4 · 5 / 2 = 10. `n = 1` gives 1 · 2 / 2 = 1. Both match.

Observations:

- The division by 2 is always exact. Of `n` and `n + 1`, one is even, so the product is even.
- The answer grows like `n^2 / 2`. When `n` is 10 times bigger, the answer is about 100 times bigger.
- The formula costs the same for `n = 4` and for `n = 10^9`: one multiplication and one division.

### Brute force

Add the steps one by one:

```
total = 0
for step from 1 to n:
    total = total + step
print total
```

This is correct, but count the work. One question with `n = 10^9` is 10^9 additions. 10^5 such questions would be 10^14. A computer does about 10^8 simple steps per second in C++, and Python is many times slower. So the loop is far too slow: even one large `n` in Python takes over a minute. This is the whole point of the problem: `O(n)` per question times `t` questions is too much, while `O(1)` per question is instant.

### Optimal

Use the formula `n · (n + 1) / 2` for each question. Now the danger is size, not time.

A tempting way to write it in C++ or Java is `int n; ... long long total = n * (n + 1) / 2;`. The result is stored in a `long long`, so it looks safe. **But this gives the wrong answer!** `n` is an `int`, so `n * (n + 1)` is computed in 32 bits first, and only then turned into a `long long`. For `n = 46341`, the true product is 2147534622, just above 2147483647. The 32-bit product wraps round to a negative number, and the program prints -1073716337 instead of 1073767311.

The fix is to make `n` 64-bit before multiplying: read it as `long long` (C++) or `long` (Java), or write `1LL * n * (n + 1) / 2`. Then the product, at most about 10^18, fits comfortably.

> **Note:** In C++ and Java the type of `n * (n + 1)` is decided by `n`, not by the variable that receives the result. Make one side of the multiplication 64-bit, or the overflow happens before the assignment.

Another common slip is `n / 2 * (n + 1)`. It never overflows early, but for odd `n` the `n / 2` throws away a half. For `n = 3` it gives 1 · 4 = 4 instead of 6. Multiply first, then divide.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is the product done in **64 bits** (`long long`, `long`)? In JavaScript, is it a `BigInt`?
- Is it multiply first, then divide by 2?
- Is the input read fast? In C++, `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. In Java, `BufferedReader` with a `StreamTokenizer`, never `Scanner`.
- Is the output built in one string (`string` or `StringBuilder`) and printed once?

[[code-tabs]]

> **Note:** With 10^5 lines, slow I/O can cost more time than the actual work. Printing line by line with `endl` flushes every time; build the output first and print it once.

## Testing / Reflection

Let's run the code on three questions, `n = 1`, `n = 4` and `n = 100`, and watch the product and its half.

[[visual:stair-sum-dry-run]]

**Time complexity:** O(1) per question, so O(t) in all, plus reading the input.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **A formula turns a loop into one step.** The loop is O(n); the formula is O(1). For `n = 10^9` that is the difference between a minute and a microsecond.
- **Fast is not the same as safe.** Once the time trap was gone, the size trap was still there.
- **This sum is everywhere.** A double loop `for i, for j < i` runs `n · (n − 1) / 2` times, the same kind of sum. That is why such loops are called O(n^2).

Common mistakes:

- Looping from 1 to `n` for every question.
- Computing `n * (n + 1)` in a 32-bit `int`.
- Writing `n / 2 * (n + 1)`, which is wrong for odd `n`.
- Slow input and output for 10^5 lines.

Related problems in this chapter: `ticket-range-sums` (the sum of a range `a` to `b`, which is the sum to `b` minus the sum to `a − 1`) and `jar-of-doubling-coins` (another sum with a short formula, this time of powers of two).

Interview follow-ups:

- Sum from `a` to `b`? It is `b · (b + 1) / 2 − (a − 1) · a / 2`.
- What if the answer is needed modulo 10^9 + 7 for `n` up to 10^18? Then `n · (n + 1)` does not fit even in 64 bits. Take `n` and `n + 1` modulo the prime first, multiply, and multiply by the inverse of 2 (which is 500000004) instead of dividing.

**Revision card:** 1 + 2 + … + n = n · (n + 1) / 2, from pairing the first step with the last; do the product in 64 bits; one O(1) step per question.

**When the loop is too slow, look for a pattern you can pair up, and then check that the answer still fits.**
