## Problem

**Ananya has 6 programs that take `n`, `n·L`, `n^2`, `n^3`, `2^n` and `n!` steps on an input of size `n`, where `L` is the number of binary digits of `n`. Her laptop can do at most `B` steps. For each pair `n B`, print 6 words: YES if that program needs at most `B` steps, NO if not.**

```
Input:
3
5 100
10 1000
1 1

Output:
YES YES YES NO YES NO
YES YES YES YES NO NO
YES YES YES YES NO YES
```

For `n = 5` the 6 counts are 5, 15, 25, 125, 32 and 120. Only 125 and 120 are above `B = 100`, so the 4th and the 6th words are NO. For `n = 10` the counts are 10, 40, 100, 1000, 1024 and 3628800. The count 1000 is equal to `B`, and "at most" includes equal, so it is a YES. For `n = 1` every count is 1, except 2^1 = 2.

This problem is a small version of the question you ask before every contest problem: "with this `n`, which complexity is fast enough?"

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the input before you write code. Here the most useful question is not "how large is n?" but "how large are the numbers I have to compare?"

Break the statement into parts:

- **6 step counts, always in the same order.** `n`, `n·L`, `n^2`, `n^3`, `2^n`, `n!`.
- **`L` is the number of binary digits of `n`.** For `n = 5` (binary 101) it is 3. For `n = 1024` (binary 10000000000) it is 11. It is `floor(log2 n) + 1`, the same idea as counting decimal digits, but in base 2.
- **"Finishes" means the count is at most `B`.** Equal to `B` is a YES.
- **One line of 6 words per question.**

The shape of the solution, before we know it:

```
fits(f, n, B) -> YES if f(n) <= B, else NO
```

### Questions about the input

- How large can `n` be? **Up to 10^9.** It fits in a 32-bit `int`, but anything we multiply it by may not.
- How large can `B` be? **Up to 10^18.** It needs `long long` (C++) or `long` (Java).
- How many questions? **Up to 10^4.** So each question must be cheap.
- Can `n` or `B` be 0? **No.** Both are at least 1, so we can divide by `n` safely.

### Questions about the size of each count

This is the heart of the problem. Take the largest `n = 10^9` and look at each count:

- `n` = 10^9. Fine.
- `n·L` = 10^9 · 30 = 3 · 10^10. Fine in 64 bits.
- `n^2` = 10^18. Just fits: a signed 64-bit type holds up to about 9.2 · 10^18.
- `n^3` = 10^27. **Does not fit.**
- `2^n` = 2^(10^9), a number with about 300 million decimal digits. **Does not fit, and is not even reasonable to compute.**
- `n!` is even larger. **Same.**

So the task is really this: answer "is f(n) at most B?" for numbers that we are not allowed to write down. That is a common skill. It appears whenever you check if a product overflows, or if a loop count is too large.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 5, B = 100` → `YES YES YES NO YES NO`.

**Why this example?** It is small enough to compute every count. It also shows that the 6 counts are not always in growing order: for `n = 5`, 2^5 = 32 is smaller than 5^3 = 125. The order of growth only shows itself for large `n`.

**Example 2:** `n = 10, B = 1000` → `YES YES YES YES NO NO`.

**Why this example?** Here 10^3 = 1000 is exactly `B`. A program that uses `<` instead of `≤` prints NO and fails. And 2^10 = 1024 is just above `B`, so the power check must be exact as well.

**Example 3:** `n = 1, B = 1` → `YES YES YES YES NO YES`.

**Why this example?** Both values are at their smallest. Every count is 1 except 2^1 = 2. Note that 1! = 1, so the factorial loop must not run at all when `n = 1`.

**Example 4:** `n = 10^9, B = 10^18` → `YES YES YES NO NO NO`.

**Why this example?** It is the largest input. `n^2 = 10^18` is exactly `B`, so it is a YES. `n^3 = 10^27` is far too big for 64 bits. This is the example that breaks the overflow bug.

**Example 5:** `n = 19, B = 121645100408832000` → all 6 are YES.

**Why this example?** That `B` is exactly 19!. For `n = 19`, every other count is much smaller. It checks that the factorial check stops exactly at `B`, not one step early.

### The growth table

Let's use the problem for what it is really for. A typical judge machine does about 10^8 simple steps per second. So take `B = 10^8` and ask: what is the largest `n` that each program can handle?

| program | largest n with f(n) ≤ 10^8 |
|---|---|
| n | 100000000 |
| n·L | 4347826 |
| n^2 | 10000 |
| n^3 | 464 |
| 2^n | 26 |
| n! | 11 |

Read the table from top to bottom. Each row is a much weaker program than the row above it. Going from `n·L` to `n^2` cuts the largest `n` from about 4 million to 10 thousand. Going from `n^3` to `2^n` cuts it from 464 to 26.

Now read it the other way. A problem says `n ≤ 10^5`. Plug in `n = 10^5, B = 10^8`:

- `n` = 10^5: YES.
- `n·L` = 10^5 · 17 = 1700000: YES.
- `n^2` = 10^10: NO, about 100 times too slow.
- `n^3`, `2^n`, `n!`: NO.

That is the second sample. It is also why so many problems with `n ≤ 10^5` expect an O(n log n) solution: O(n^2) does not finish.

> **Note:** Learn the table as a habit. When you read the constraints, ask: which row of the table does this `n` allow? `n ≤ 20` hints at 2^n, `n ≤ 500` hints at n^3, `n ≤ 5000` hints at n^2, and `n ≤ 10^5` or more hints at n log n or n.

Observations:

- For the first 3 counts, the value is at most 3 · 10^10 or 10^18. They fit in a 64-bit type, so they can be computed directly.
- For `n^3`, the value can be 10^27. It must never be computed in 64 bits.
- For `2^n` and `n!`, the value grows so fast that only a few steps matter. 2^60 is already above 10^18, and so is 20!.

### Brute force

Python integers never overflow. So in Python we can almost write the counts down:

```
values = [n, n*L, n**2, n**3, 2**n, factorial(n)]
```

Almost, because `2**n` with `n = 10^9` is a number with 300 million digits. Building it takes a lot of time and memory. The fix is one fact: `B ≤ 10^18 < 2^64`, so for any `n ≥ 64` the answer for `2^n` is surely NO. In the same way 21! is already above 10^18. So the brute force uses `2**min(n, 64)` and `factorial(min(n, 21))`. That gives the same answers, with small numbers.

This works in Python. In C++ and Java there is no free big integer, so we need a different idea. Let's look at the two natural attempts first.

**Attempt 1: just compute `n * n * n` in a 64-bit type.**

**But this gives the wrong answer!** Take `n = 10^9`. The true cube is 10^27. A `long long` keeps only the value modulo 2^64, read as a signed number. That gives −6930898827444486144. This is negative, so it is smaller than any `B`, and the program prints YES for `n^3`. In C++ signed overflow is undefined behaviour, so the compiler is not even required to give that number. In Java it is defined, but the result is still wrong.

The cube passes 2^63 − 1 from `n = 2097152` (which is 2^21) upwards. So every `n` from about 2 million to 10^9 is a risk. Small tests never catch it.

> **Note:** "It fits in long long" must be checked for every intermediate value, not only for the inputs. `n` fits in 32 bits, `n * n` fits in 64 bits, but `n * n * n` does not fit in 64 bits.

**Attempt 2: build `2^n` and `n!` with a loop of `n` steps.**

To avoid overflow, the loop can cap the value: once it passes `B`, keep it at `B + 1`. The answers are then right. But the loop still runs `n` times. For `n = 10^9` that is 10^9 steps for a single question, about 1 to 3 seconds already. With 10^4 questions it is 10^13 steps, hours of work. This is a TLE.

The fix is to stop the loop as soon as the value passes `B`. Then the loop runs at most about 60 times for `2^n` and about 20 times for `n!`, no matter how large `n` is.

### Optimal

We need two tools.

**Tool 1: compare a product by division.** For positive integers `a`, `b` and `B`:

`a · b ≤ B` is true exactly when `a ≤ floor(B / b)`.

Why? If `a ≤ floor(B / b)`, then `a · b ≤ floor(B / b) · b ≤ B`. If `a > floor(B / b)`, then `a ≥ floor(B / b) + 1`, so `a · b ≥ (floor(B / b) + 1) · b > B`, because `floor(B / b) + 1` is more than `B / b`. Both directions hold, so the two tests always agree. And `B / b` is at most `B`, so it never overflows.

With this tool:

- `n^2 ≤ B` becomes `n ≤ B / n`.
- `n^3 ≤ B` becomes `n · n ≤ B / n`. Here `n · n` is at most 10^18, so it fits in 64 bits. (We use the tool with `a = n · n` and `b = n`.)
- `n·L ≤ B` can be computed directly: it is at most 3 · 10^10.
- `n ≤ B` is a plain comparison.

Let's test Tool 1 on a nasty value: `n = 2642246` and `B = 10^13`. The true cube is about 1.8 · 10^19, far above `B`, so the answer must be NO.

- The overflow way computes `n * n * n` in 64 bits. The true cube is just above 2^64, so it wraps to 1054987151320. That is about 10^12, which is less than `B`, so it prints YES. Wrong.
- The division way computes `n * n` = 6981463924516, which fits easily. Then `B / n` = 10000000000000 / 2642246 = 3784658 (integer division). Is 6981463924516 at most 3784658? No. So it prints NO. Right.

Notice that the division way never handles a number larger than `B` or `n * n`. Every value it touches is at most 10^18.

Now the other side: `n = 10^6` and `B = 10^18`. Here `n^3` is exactly 10^18, so the answer is YES. The division way computes `n * n` = 10^12 and `B / n` = 10^12. They are equal, so `≤` holds and it prints YES. If `B` is 10^18 − 1 instead, then `B / n` is 999999999999 (rounded down), which is less than 10^12, and it prints NO. The rounding down of integer division is exactly what makes the test correct.

**Tool 2: build with an early stop.** For `2^n`:

```
p = 1
repeat n times:
    if p > B / 2: answer NO, stop
    p = p * 2
answer YES
```

Before each doubling, we check with Tool 1 whether `p · 2` would pass `B`. If it would, the answer is NO at once. Otherwise `p · 2 ≤ B`, so `p` never goes above `B` and can never overflow. And because `p` doubles each time and must stay at most 10^18, the loop runs at most 59 full steps before it either finishes or stops. So it is at most about 60 steps, even when `n = 10^9`.

For `n!` it is the same idea, multiplying by `i = 2, 3, 4, ...`:

```
f = 1
for i = 2 to n:
    if f > B / i: answer NO, stop
    f = f * i
answer YES
```

The check `f > B / i` is Tool 1 again: it says `f · i` would pass `B`. Since 19! is about 1.2 · 10^17 and 20! is about 2.4 · 10^18, the loop stops by `i = 20` at the latest.

> **Note:** Stop **before** the multiplication, not after it. If you multiply first and then check `f > B`, then `f · i` may already have overflowed. With `B` near 10^18 and `i = 20`, the product can be near 2 · 10^19, which is above the 64-bit limit.

**The binary digits `L`.** Use an integer way. In C++, `__lg(n) + 1` gives the position of the highest set bit plus 1. In Java, `64 - Long.numberOfLeadingZeros(n)`. In Python, `n.bit_length()`. Do not use `log2` on a `double` here: it is the same rounding risk you saw in the earlier problems of this chapter.

## Writing The Solution

If the two tools are clear, this part is easy. Sanity checks first:

- Is `B` read as **64-bit**? In Java, is it read exactly? `StreamTokenizer` stores numbers as `double` and would round 10^18 values, so the Java reference reads digits by hand.
- Is every comparison `≤`, not `<`?
- Is the `n^3` check `n * n <= B / n`, never `n * n * n <= B`?
- Do the `2^n` and `n!` loops stop **before** a multiplication that would pass `B`?
- Is `L` found with integers?
- Is the output built in one string and printed once? With 10^4 lines that matters.
- In JavaScript, are `n` and `B` both `BigInt`? `B` can be 10^18, far above 2^53.

[[code-tabs]]

Two small points in the code. First, the C++ and Java loops use a 64-bit loop counter. That is not needed for the early-stop loops, but it costs nothing. Second, `n * L` is computed directly; with `n ≤ 10^9` and `L ≤ 30` it is at most 3 · 10^10.

## Testing / Reflection

Let's run the code on one question, `n = 5` and `B = 100`, and watch the two loops.

[[visual:growth-dry-run]]

The power loop doubles 5 times: 2, 4, 8, 16, 32. It never passes 100, so `2^5` is a YES. The factorial loop goes 2, 6, 24. At `i = 5` the check sees that 24 is more than 100 / 5 = 20, so 24 · 5 = 120 would pass `B`. The loop stops and `5!` is a NO.

Now think about the biggest question, `n = 10^9` and `B = 10^18`, without the visual. The power loop doubles `p` up to 2^59 = 576460752303423488. At the next step it sees that 2^59 is more than 10^18 / 2, so it answers NO after 60 checks. The factorial loop reaches 19! = 121645100408832000. At `i = 20` it sees that 19! is more than 10^18 / 20, so it answers NO after 19 checks. Neither loop cares that `n` is 10^9: they stop because the values got big, not because they reached `n`.

**Time complexity:** O(1) per question: 4 direct checks plus at most about 60 steps for `2^n` and about 20 steps for `n!`. For 10^4 questions that is under a million steps in all.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **You can compare a number with `B` without knowing the number.** Division turns `a · b ≤ B` into `a ≤ B / b`, and the left side stays small.
- **Fast-growing functions are cheap to check.** Because `2^n` and `n!` explode, only the first 60 or 20 steps can ever matter. The faster a function grows, the sooner the loop stops.
- **The growth table is a tool for reading constraints.** `n ≤ 10^5` with about 10^8 steps a second rules out `n^2` before you write any code.

Common mistakes:

- Computing `n * n * n` in `long long` or `long`. It wraps from `n = 2097152` up.
- Building `2^n` or `n!` with `n` steps and no early stop. It gives TLE for large `n`.
- Checking after the multiplication instead of before it. The overflow has already happened.
- Using `<` instead of `≤`. The samples have counts exactly equal to `B`.
- Reading `B` with `StreamTokenizer` in Java, or as a plain `Number` in JavaScript.

Related problems in this chapter: `doubling-to-reach` (how many doublings until you pass a number) and `ticket-number-digits` (the decimal version of `L`, and another trap with `double`).

Interview follow-ups:

- **What is the largest `n` with `n^3 ≤ B`?** Binary search on `n` and use the same check `n · n ≤ B / n` inside it. That is how the growth table above was built.
- **What if the counts were `n^k` for any `k`?** Multiply `n` into a running product `k` times, and stop as soon as `product > B / n`. At most about 60 multiplications are ever needed, because each one at least doubles the product when `n ≥ 2`.
- **Can you compare in the log domain instead, like `3 · log(n) ≤ log(B)`?** It works for a rough answer, but not for exact ones. When `n^3` is equal to `B` or very close, a `double` can round the wrong way. Integer division is exact.

**Revision card:** compare by division (`n ≤ B / n`, `n · n ≤ B / n`); build `2^n` and `n!` step by step and stop before a step passes `B`; never `n * n * n` in 64 bits. Growth table at `B = 10^8`: `n` up to 10^8, `n·L` about 4 · 10^6, `n^2` 10^4, `n^3` 464, `2^n` 26, `n!` 11.

**You do not need to know how big a number is to know that it is too big.**
