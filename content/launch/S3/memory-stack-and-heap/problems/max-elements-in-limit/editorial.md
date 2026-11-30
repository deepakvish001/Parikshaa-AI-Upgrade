## Problem

**You have `M` MB of memory, with 1 MB = 2^20 bytes. A value of type `char` takes 1 byte, `int` 4 bytes, `long` and `double` 8 bytes each. For each question, print the largest number of values of the given type that fit in `M` MB.**

```
Input:
3
256 int
1 char
64 double

Output:
67108864
1048576
8388608
```

256 MB is 256 · 2^20 = 268435456 bytes, and 268435456 / 4 = 67108864 `int` values. 1 MB holds 1048576 `char` values. 64 MB is 67108864 bytes, which holds 67108864 / 8 = 8388608 `double` values.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** This is the question you ask before you declare any big array: "how many values can I afford?" Knowing the answer for 256 MB by heart saves time in every contest.

Break the statement into parts:

- **The budget.** `M` MB is M · 2^20 bytes.
- **The cost of one value.** 1, 4, 8 or 8 bytes, by type.
- **The answer.** The largest whole number `k` with k · size ≤ budget. That is floor(budget / size).

The shape of the solution, before we know it:

```
capacity(M, type) -> largest k with k * size <= M * 2^20
```

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How large is `M`? **From 1 to 4096.** Some judges really do give 1 GB or more.
- Is the budget always a whole number of values? **Yes.** 2^20 is divisible by 1, 4 and 8, so the division is always exact. The floor is still the right rule to remember.

### Questions about the output

- How large can the answer get? **4096 · 2^20 / 1 = 2^12 · 2^20 = 2^32 = 4294967296.**
- Does that fit in a 32-bit `int`? **No.** An `int` stops at 2^31 − 1 = 2147483647. Even an `unsigned int` stops at 2^32 − 1, one below our largest answer. We need `long long` in C++ and `long` in Java.

## Coming Up With The Solution

Let's try a few questions by hand.

**Example 1:** `256 int` → 268435456 / 4 = 67108864.

**Why this example?** It is the most common contest limit. Remember it as "about 6.7 · 10^7 `int` values in 256 MB".

**Example 2:** `1 char` → 1048576.

**Why this example?** It is the smallest budget, and it shows that 1 MB is 1048576 bytes, not 1000000.

**Example 3:** `2048 int` → 2048 · 2^20 / 4 = 2^31 / 4 = 536870912.

**Why this example?** The answer fits in an `int` easily, but the budget 2^31 does not. A program that computes the budget in `int` breaks here, even though the final answer is small.

**Example 4:** `4096 char` → 2^32 = 4294967296.

**Why this example?** It is the largest answer. Only a 64-bit type holds it.

Observations:

- Every budget is a power of two times `M`, and every size is a power of two. So the answer is M · 2^20, M · 2^18 or M · 2^17.
- The answer can be small while the budget in bytes is large. So the type of the **middle step** matters, not only the type of the answer.
- 1 MB = 10^6 is a fine rough guess, and it errs on the safe side. But it is not exact: 2^20 is about 4.9% more.

### Brute force

We can search for `k` directly. The largest `k` with k · size ≤ budget can be found by binary search: try the middle, keep the half that still contains the answer. Python's big integers make this safe. It takes about 33 steps per question, and it follows the definition word for word, so it is a good checker.

### Optimal

One division does it:

```
budget = M * 1048576       (64-bit)
answer = budget / size     (whole-number division)
```

That is O(1) per question.

Now the tempting wrong turn. In C++ you read `M` as an `int` and write `int total = M * 1024 * 1024;`. For M = 256 that is fine. **But this gives the wrong answer!** For M = 2048 the product is 2^31, one more than the largest `int`. It wraps to −2147483648, and the program prints −536870912 for Example 3.

> **Note:** Java has the same trap in a shorter form: `long total = m << 20;` with `int m`. The shift happens in 32 bits first, and only the wrong result is widened to `long`. Write `(long) m << 20` or read `m` as a `long`.

The second wrong turn is 1 MB = 10^6. For `256 int` it gives 64000000 instead of 67108864. The answer is off by more than 3 million values.

Why does this matter in practice? Suppose a problem needs 6.5 · 10^7 `int` values and the limit is 256 MB. With 1 MB = 10^6 you would think only 6.4 · 10^7 fit and look for another idea. With the exact rule you see that 6.7 · 10^7 fit, so the simple array works. The exact number is a little more generous than the rough one.

## Writing The Solution

Sanity checks first:

- Is the budget computed in 64-bit **before** anything else touches it?
- Is the constant `1024LL * 1024` in C++ or `1024L * 1024` in Java, or is `M` itself 64-bit?
- Is `long` 8 bytes? In this problem, yes, as in Java. In C++ on Windows `long` is 4 bytes, so contest code uses `long long`.
- In JavaScript, 2^32 is far below 2^53, so a plain `Number` is exact.

[[code-tabs]]

> **Note:** The C++ and Java code is the same line by line. The only real choice is `long long` in C++ and `long` in Java for the budget.

## Testing / Reflection

Let's run the code on the first sample and watch the budget and the count.

[[visual:capacity-dry-run]]

**Time complexity:** O(1) per question, O(t) in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **256 MB holds about 6.7 · 10^7 `int` or 3.3 · 10^7 `long long`.** These two numbers answer most "will my array fit?" questions.
- **A small answer can hide a large middle step.** Example 3 prints 536870912, but the budget on the way there is 2^31.
- **Leave room.** The judge counts all memory your program uses, not only your array. Plan for about 90% of the limit for your big arrays.

How we tested it:

- Every type at M = 1 and M = 4096.
- M = 2047 and M = 2048, on both sides of the 32-bit border for the budget.
- Many questions with M from 2048 to 4096, to catch `int` budgets and `int` shifts.

Common mistakes:

- Computing `M * 1024 * 1024` in `int`.
- Writing `m << 20` with an `int` `m` in Java or C++.
- Using 10^6 bytes per MB in an exact answer.

Related problems in this chapter: `grid-memory-check` (the forward question: bytes for a grid) and `memory-plan-pick` (pick a layout that fits).

Interview follow-ups:

- What if a value took 12 bytes, like a small `struct` of 3 `int`? Then the division is no longer exact, and the floor matters: 1 MB holds floor(1048576 / 12) = 87381 such values.
- How many `vector<int>` of 100 values each fit in 1 MB? Each needs 400 bytes of values plus about 24 bytes for the vector itself, so about 1048576 / 424 ≈ 2473.

**Revision card:** values = floor(M · 2^20 / size); budget in 64-bit; 256 MB ≈ 6.7 · 10^7 `int`.

**Know your budget in values, not only in MB. Then every array size is a quick comparison.**
