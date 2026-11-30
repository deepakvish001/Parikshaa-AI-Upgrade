## Problem

**Kavya says a number `n`. Chintu replaces it with half of it, rounded down, again and again, until it becomes 1. For each `n`, print how many replacements he makes.**

```
Input:
4
1
13
64
1000

Output:
0
3
6
9
```

13 becomes 6, then 3, then 1: that is 3 replacements. 64 halves cleanly 6 times. 1000 needs 9 steps.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. Here the two questions that matter are "how large can n be?" and "what does rounded down mean for odd numbers?"

Break the statement into parts:

- **Half, rounded down.** 13 becomes 6, not 6.5 and not 7. This is plain integer division: `n / 2` in C++ and Java, `n // 2` in Python.
- **Until it becomes 1.** We stop at 1, not at 0. The step from 1 to 0 is never made.
- **If `n` is 1, nothing happens.** The answer is 0.
- **Answer for each `n`.** There are `t` questions, one answer per line.

The shape of the solution, before we know it:

```
halvings(n) -> how many times n is halved before it is 1
```

### Questions about the input

- What is the smallest `n`? **1.** The answer is 0.
- How large can `n` be? **Up to 10^18.** That does not fit in a 32-bit `int` (at most 2147483647). It fits in a 64-bit `long long` (C++) or `long` (Java), which go up to about 9.2 · 10^18.
- How many questions? **1 to 100.**

### Questions about the output

- How large can the answer be? Each halving makes the number at least 2 times smaller. 2^60 is about 1.15 · 10^18, which is already above 10^18. So the answer is **at most 59**. A tiny number, even though `n` is huge.

Now we know the input, the output and the danger: `n` is big. Let's find the solution.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 1` → 0.

**Why this example?** It is the smallest input. A loop that runs "until n is 0" gives 1 here, which is wrong.

**Example 2:** `n = 8` → 8 → 4 → 2 → 1. That is 3 replacements.

**Why this example?** 8 is 2^3, and the answer is exactly 3. For a power of two, the answer is the power.

**Example 3:** `n = 13` → 13 → 6 → 3 → 1. That is 3 replacements again.

**Why this example?** 13 is not a power of two. It sits between 8 = 2^3 and 16 = 2^4, and its answer is the same as for 8. Rounding down throws the extra part away at every step.

**Example 4:** `n = 15` → 15 → 7 → 3 → 1. Still 3. And `n = 16` → 16 → 8 → 4 → 2 → 1 is 4.

**Why this example?** It shows exactly where the answer changes: it stays 3 for every `n` from 8 to 15, and jumps to 4 at 16.

Observations:

- The answer is the largest `k` with **2^k ≤ n**.
- That is the definition of the base-2 logarithm, rounded down: **floor(log2 n)**. So "log2 of n" really means "how many times can you halve n before you reach 1".
- This is why an algorithm that halves its work at each step (binary search is the famous one) takes about log2 n steps. For n = 10^18 that is only 59 steps.

Why is the answer the largest `k` with 2^k ≤ n? Say 2^k ≤ n < 2^(k+1). After 1 halving, 2^(k−1) ≤ n < 2^k, because rounding down a number in that range keeps it inside the halved range. After `k` halvings, 1 ≤ n < 2, so `n` is exactly 1. It took `k` steps.

### Brute force

Halve while the number is above 1, and count:

```
steps = 0
while n > 1:
    n = n / 2        (integer division)
    steps = steps + 1
print steps
```

Each question takes at most 59 steps. With 100 questions that is under 6,000 divisions: nothing for a computer. Use a 64-bit type for `n`.

A tempting shortcut is the library logarithm. In C++ you might write `(int)log2((double)n)`. It looks right and passes small tests. **But this gives the wrong answer!** Take `n = 2^50 − 1 = 1125899906842623`. The true value of log2 is 49.9999999999999987..., a hair below 50. A `double` cannot store that hair; the closest `double` is exactly 50.0. The cast then gives 50, but the correct answer is 49. The same thing happens for every `n = 2^k − 1` with `k` from 49 up. Java's `Math.log(n) / Math.log(2)` has the same problem, and also rounding errors of its own.

> **Note:** A `double` keeps about 15 to 16 correct digits. When the exact answer depends on a tiny difference, like 49.9999999999999987 against 50, a `double` can land on the wrong side. Count with integers when the answer must be exact.

### Optimal

The loop is already fast enough. For the integer log in one step, use the bits of `n`. The answer is the position of the highest 1 bit of `n` (counting from 0). For a 64-bit value:

- C++: `63 - __builtin_clzll(n)`. `clz` means "count leading zeros". For a small `int` value GCC also has `__lg(n)`; for `long long`, use the `clzll` form.
- Java: `63 - Long.numberOfLeadingZeros(n)`.

Both are pure integer work, so there is no rounding. Both need `n ≥ 1`: for `n = 0` there is no highest bit. The reference code uses the loop because it is easier to follow in the dry run.

## Writing The Solution

If the examples and the pseudocode are clear, this part is easy. Sanity checks first:

- Is `n` read into a **64-bit** type (`long long`, `long`)? In Java, is it `Long.parseLong`, not `Integer.parseInt`? In JavaScript, is it a `BigInt`, since 10^18 is above 2^53?
- Does the loop stop at **1** (`n > 1`), not at 0?
- Is the division an integer division, with no `double` anywhere?
- Is there one line of output per question?

[[code-tabs]]

> **Note:** In Java, `Integer.parseInt("2147483648")` throws a `NumberFormatException` and the program crashes. Reading a long value as an `int` is a runtime error, not just a wrong number.

## Testing / Reflection

Let's run the code on two questions, `n = 1` and `n = 13`, and watch `n` and `steps`.

[[visual:halving-dry-run]]

**Time complexity:** O(log n) per question with the loop, O(1) with the leading-zeros trick; at most 59 · 100 steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **Halving is the reverse of doubling.** Doubling 1 for `k` days gives 2^k. Halving 2^k for `k` steps gives back 1.
- **Logarithms grow very slowly.** 10^3 needs about 10 halvings, 10^9 about 30, 10^18 about 60. Every 3 digits add about 10 steps.
- **Exact answers want integer tools.** A `double` is fine for "about how many", not for "exactly how many".

Common mistakes:

- Looping until `n` is 0 (every answer is 1 too big).
- Reading `n` as a 32-bit `int`.
- Using `log2` on a `double` and trusting the cast.

Related problems in this chapter: `rumour-doubling` (the same powers of two, built up instead of cut down) and `knockout-rounds` (a tournament that halves its players every round).

Interview follow-ups:

- What if the number is cut into 3 parts each time instead of 2? Then count divisions by 3 until it is below 3; the answer is floor(log3 n). The loop works the same way, with `n / 3`.
- What if we round up instead of down, so 13 becomes 7? Then the answer is the smallest `k` with 2^k ≥ n, which is ceil(log2 n). For 13 that is 4: 13 → 7 → 4 → 2 → 1.

**Revision card:** the answer is floor(log2 n), at most 59 for n ≤ 10^18; loop while `n > 1` or use the leading-zeros count; never trust `log2` on a `double` for an exact answer.

**A logarithm is just a count of halvings, and a count is best done with integers.**
