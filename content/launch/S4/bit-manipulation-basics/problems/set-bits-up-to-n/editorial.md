## Problem

**Given `q` values of `N` up to `10^15`, print for each one the total number of 1 bits in the binary forms of all the numbers `1, 2, ..., N`.**

```
Input:
2
5
10

Output:
7
17
```

Pages 1 to 5 are `1`, `10`, `11`, `100`, `101` in binary. They hold `1 + 1 + 2 + 1 + 2 = 7` ones, so they need 7 ink dots. Pages 6 to 10 add `2 + 3 + 1 + 2 + 2 = 10` more, so `N = 10` needs 17.

## Understand The Problem

Let's not jump to code. Counting the 1 bits of 1 number is a one-liner, and that makes this problem look easier than it is. The catch is in the size of `N`. So let's read it slowly.

- **The input is many booklet sizes `N`.** Each one is answered on its own.
- **For each `N`, we add the popcount of every page number from 1 to `N`.** The popcount of a number is how many 1 bits it has. Bits are numbered from 0, the lowest bit.
- **`N` can be as large as `10^15`.** That is a million billion pages. We cannot look at them one by one.
- **There are up to `5 · 10^4` queries.** So each one must be answered in a few dozen steps.

> **Note:** In an interview, ask "does the count start at 1 or at 0?" and "how large can `N` be?" before anything else. Page 0 has no 1 bits, so starting at 0 or 1 gives the same total here, but the formulas below count from 0, and mixing the two is the most common off-by-one in this problem.

The shape of the solution, before we know it:

```
read q -> for each N: count the 1 bits of 1..N without visiting the pages -> print q lines
```

### Questions about the input

- How many queries? **From 1 to 5 · 10^4.**
- How small can `N` be? **1.** Then the only page is 1, with 1 dot.
- How large? **Up to `10^15`.** That needs 50 bits, since `2^49 < 10^15 < 2^50`, so `N` itself needs a 64-bit type.
- Are the queries related? **No.** The same `N` can even come twice.

### Questions about the output

- How many lines? **1 per query, `q` lines.**
- How large can an answer be? A number below `2^50` has at most 50 bits, and on average about half of them are 1. So the total is close to `N · 50 / 2`, about `2.5 · 10^16` for `N = 10^15`. **That needs 64 bits:** `long long` in C++, `long` in Java. It is even past `2^53`, so JavaScript needs a `BigInt` for it.
- Can the answer be 0? **No.** Page 1 alone gives 1.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some small cases by hand.

**Example 1:** `N = 5` → `7`.

**Why this example?** It is the sample, small enough to list every page. Its pages have different lengths in binary: 1 bit, 2 bits and 3 bits.

**Example 2:** `N = 7` → `12`.

**Why this example?** 7 is `2^3 - 1`, so the pages 0 to 7 are every 3-bit pattern exactly once. Each of the 3 bits is 1 on exactly half of the 8 patterns, so the total is `3 · 4 = 12`. A clean special case that any formula must agree with.

**Example 3:** `N = 8` → `13`.

**Why this example?** 8 is `2^3`: one more page than Example 2, and that page, `1000`, adds just 1 dot. A formula that is off by one page fails here at once.

**Example 4:** `N = 1` → `1`.

**Why this example?** The smallest case. Several wrong formulas give 0 here.

**Example 5:** `N = 10^15` → `24784747400675348`.

**Why this example?** It is the real size. Nothing that walks the pages can reach it, and the answer does not fit in 32 bits.

Let's start from page 1 and count Example 1 the plain way.

- Page 1 = `1`: 1 dot. Total 1.
- Page 2 = `10`: 1 dot. Total 2.
- Page 3 = `11`: 2 dots. Total 4.
- Page 4 = `100`: 1 dot. Total 5.
- Page 5 = `101`: 2 dots. **Total 7.**

That is our brute force, and it is correct. Let's see what it costs.

### Brute force

Walk the pages and add the popcount of each one. In C++ `__builtin_popcountll(x)` counts the 1 bits of a 64-bit `x`; in Java `Long.bitCount(x)` does the same.

```
total = 0
for x = 1 .. N:
    total = total + popcount(x)
print total
```

It is clearly correct: it adds exactly what the statement asks for.

How slow is it? It does `N` steps for 1 query. For `N = 10^15`, at about `10^9` steps per second, that is `10^6` seconds: more than 11 days, for a single query. We have up to `5 · 10^4` of them. Even `N = 2^31`, about `2 · 10^9`, takes 2 seconds on its own. So the brute force is fine for checking `N` up to a few thousand, and useless beyond.

A faster popcount does not save it. `__builtin_popcountll` is a single machine instruction on most CPUs, and the chapter's loop `x = x & (x - 1)` touches only the set bits of a page. But both still visit every page. The cost is in the number of pages, not in counting 1 page, so any idea that visits all `N` pages is `O(N)` and too slow. The fix must count many pages at once.

Where is the waste? The brute force looks at each page as a whole. But we do not need to know which page has which bits. We only need the totals. So let's turn the table around and count **1 bit position at a time**.

**Look at the columns.** Write the numbers 0 to 10 in binary, one per row, and look down each column. We add page 0 on purpose: it has no 1 bits, so it changes nothing, and it makes the patterns start cleanly.

| x | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 2 | 0 | 0 | 1 | 0 |
| 3 | 0 | 0 | 1 | 1 |
| 4 | 0 | 1 | 0 | 0 |
| 5 | 0 | 1 | 0 | 1 |
| 6 | 0 | 1 | 1 | 0 |
| 7 | 0 | 1 | 1 | 1 |
| 8 | 1 | 0 | 0 | 0 |
| 9 | 1 | 0 | 0 | 1 |
| 10 | 1 | 0 | 1 | 0 |
| **ones** | 3 | 4 | 5 | 5 |

The column totals are `5 + 5 + 4 + 3 = 17`, the answer for `N = 10`. And each column has a pattern:

- **Bit 0** goes `0 1 0 1 0 1 ...`: a cycle of length 2, with 1 zero then 1 one.
- **Bit 1** goes `0 0 1 1 0 0 1 1 ...`: a cycle of length 4, with 2 zeros then 2 ones.
- **Bit 2** goes `0 0 0 0 1 1 1 1 ...`: a cycle of length 8, with 4 zeros then 4 ones.
- **Bit `b`** in general: a cycle of length `2^(b + 1)`, with `2^b` zeros then `2^b` ones.

Why? Counting up by 1 is like a car's odometer in base 2. Bit `b` flips every time the bits below it roll over from all 1s to all 0s, which happens every `2^b` steps. So it stays 0 for `2^b` numbers, then 1 for `2^b` numbers, and repeats.

Observations:

- **Each column can be counted alone.** The total is the sum of the column counts.
- **Each column is a repeating cycle.** We only need to know how many whole cycles fit in `0..N`, and how far into the next cycle we get.
- **Only about 50 columns matter.** Bit `b` is 0 on every page if `2^b > N`, so we stop there.
- **Counting from 0 makes the cycles line up.** The rows `0..N` are `N + 1` numbers, and every cycle starts at a multiple of `2^(b + 1)`.

### Optimal

For bit `b`, let `half = 2^b` and `period = 2^(b + 1)`. The numbers `0, 1, ..., N` are `N + 1` numbers. Split them into cycles:

- **Whole cycles:** `full = (N + 1) / period` (integer division). Each one holds exactly `half` ones. They give `full · half` ones.
- **The part cycle:** `rem = (N + 1) % period` numbers are left over at the end. They start at the beginning of a cycle, so the first `half` of them are zeros and only the ones after that are 1s. They give `max(0, rem - half)` ones.

So

```
ones(b) = full · half + max(0, rem - half)
answer  = ones(0) + ones(1) + ... while 2^b <= N
```

Let's check it on `N = 10`, so `N + 1 = 11`:

| b | half | period | full | rem | full · half | max(0, rem - half) | ones |
|---|---|---|---|---|---|---|---|
| 0 | 1 | 2 | 5 | 1 | 5 | 0 | 5 |
| 1 | 2 | 4 | 2 | 3 | 4 | 1 | 5 |
| 2 | 4 | 8 | 1 | 3 | 4 | 0 | 4 |
| 3 | 8 | 16 | 0 | 11 | 0 | 3 | 3 |

The column `ones` is `5, 5, 4, 3`, exactly the column totals of the table above, and the sum is 17. Look at bit 1: 2 whole cycles `0011 0011` give 4 ones, and the 3 numbers left, `0 0 1`, give 1 more. Look at bit 3: no whole cycle fits, and of the 11 numbers, the first 8 are zeros and the last 3 are ones.

Now Example 3, `N = 8`, so `N + 1 = 9`. Bit 0: `full = 4`, `rem = 1`, ones `4 + 0 = 4`. Bit 1: `full = 2`, `rem = 1`, ones `4 + 0 = 4`. Bit 2: `full = 1`, `rem = 1`, ones `4 + 0 = 4`. Bit 3: `full = 0`, `rem = 9`, ones `0 + 1 = 1`. The total is `4 + 4 + 4 + 1 = 13`. The last page, 8, is the 1 in the last column.

And Example 1, `N = 5`, so `N + 1 = 6`. Bit 0: `full = 3`, `rem = 0`, ones `3 + max(0, 0 - 1) = 3`. Bit 1: `full = 1`, `rem = 2`, ones `2 + max(0, 2 - 2) = 2`. Bit 2: `full = 0`, `rem = 6`, ones `0 + max(0, 6 - 4) = 2`. Bit 3 is not needed, because `2^3 = 8 > 5`. The total is `3 + 2 + 2 = 7`, the sample answer. Notice bit 0: its part cycle is empty, so `rem - half` is `-1`, and only the `max` keeps it from lowering the total. Bit 1 stops exactly at the end of its block of zeros, so it adds 0 too. Bit 2 is the opposite case: there is no whole cycle at all, and every one of its ones comes from the part cycle.

**A wrong turn first.** The pages are `1..N`, so it is tempting to cut `N` numbers into cycles: `full = N / period`, `rem = N % period`. Try Example 4, `N = 1`: bit 0 gives `full = 0`, `rem = 1`, ones `max(0, 1 - 1) = 0`. The total is 0. **But this gives the wrong answer!** The answer is 1. Cutting `N` numbers into cycles that start at 0 counts the numbers `0..N - 1`, so it silently drops page `N`. For `N = 8` it prints 12, the count of `0..7`, and misses the 1 dot of page 8. **Lesson: decide exactly which numbers you are cutting into cycles. The cycles start at 0, so cut the `N + 1` numbers `0..N`, and page 0 costs nothing because it has no 1 bits.**

**A second wrong turn.** Someone writes the part cycle as `rem - half` and forgets the `max(0, ...)`. When fewer than `half` numbers are left over, all of them are zeros, and `rem - half` is negative. For `N = 5` and bit 0: `N + 1 = 6`, `full = 3`, `rem = 0`, and `rem - half = -1`. The total comes out too small. **Lesson: the part cycle can stop inside its block of zeros, and then it adds nothing, never a negative count.**

**Why is it correct?** For a fixed bit `b`, the numbers `0..N` run through cycles of length `2^(b + 1)` that start at 0. Each whole cycle has exactly `2^b` numbers with bit `b` set. The leftover numbers form the start of one more cycle, whose first `2^b` numbers have bit `b` clear and whose next numbers have it set. So the count of numbers with bit `b` set is exactly `full · half + max(0, rem - half)`. Adding over every bit counts every 1 bit of every page exactly once, which is the total popcount. Page 0 adds nothing to any column.

**Which bits do we need?** Bit `b` can be 1 only on numbers of at least `2^b`. So we loop while `2^b ≤ N`. For `N = 10^15` that is bits 0 to 49: 50 steps.

**The shift trap.** Here `half = 2^b` reaches `2^49`. In C++ and Java the literal `1` is a 32-bit `int`, so `1 << b` is an `int` shift.

- In C++, `1 << 31` overflows a signed `int` and `1 << 32` or more is undefined behaviour. We must write `1LL << b`.
- In Java the result is defined but wrong: an `int` shift uses only `b % 32`, so `1 << 40` is `1 << 8 = 256`. And `1 << 31` is the negative number `-2147483648`. We must write `1L << b`.

The loop condition has the same trap: `(1 << b) <= n` would go wrong at `b = 31`. Our code writes `(1LL << b) <= n` in C++ and `(1L << b) <= n` in Java. The other shifts, `(n + 1) >> (b + 1)` and `half << 1`, are safe because `n + 1` and `half` are already 64-bit variables: the type of the left operand decides the width.

> **Note:** A wrong shift literal passes every test with `N` below `2^31`, because no bit above 30 is ever touched. That is why a stress test with small random `N` will not find it. Always add a test with `N` past `2^31` and past `2^32` to the list.

**Overflow check.** `full · half` is at most `N + 1`, about `10^15`, so it fits easily. The total is at most about `2.6 · 10^16`, far below `2^63 ≈ 9.2 · 10^18`. A 64-bit total is enough; an `int` total overflows already for `N` a little above `10^8`.

**C++.**

```cpp
long long total = 0;
for (int b = 0; (1LL << b) <= n; b++) {
    long long half = 1LL << b;
    long long full = (n + 1) >> (b + 1);
    long long rem = (n + 1) & ((half << 1) - 1);
    long long ones = full * half + max(0LL, rem - half);
    total += ones;
}
```

**Java.**

```java
long total = 0;
for (int b = 0; (1L << b) <= n; b++) {
    long half = 1L << b;
    long full = (n + 1) >> (b + 1);
    long rem = (n + 1) & ((half << 1) - 1);
    long ones = full * half + Math.max(0L, rem - half);
    total += ones;
}
```

`(n + 1) >> (b + 1)` is the integer division by `2^(b + 1)`, and `(n + 1) & ((half << 1) - 1)` is the remainder. They are the bit forms of `/` and `%` for a power of two, and both work because `n + 1` is not negative. `max(0LL, ...)` in C++ needs the `0LL` so that both arguments are `long long`.

**Another way: split at the top bit.** There is a second formula that is good to know, and our checker uses it. Let `2^k` be the highest power of two with `2^k ≤ N`.

- The pages `0..2^k - 1` are every `k`-bit pattern once. Each of the `k` bits is 1 on half of them: `k · 2^(k - 1)` ones.
- The pages `2^k..N` all have bit `k` set: that is `N - 2^k + 1` ones. Below bit `k`, they are the numbers `0..N - 2^k` again.

So `f(N) = k · 2^(k - 1) + (N - 2^k + 1) + f(N - 2^k)`, with `f(0) = 0`. On `N = 10`: `k = 3`, so `3 · 4 + 3 + f(2) = 12 + 3 + 2 = 17`, since `f(2) = 1 + 1 = 2`. It takes 1 step per set bit of `N`. Both formulas agree on every test, and they share no code, which makes them a good pair for a stress test.

**Complexity boxes.** The brute force is `O(N)` per query. A sort or a binary search has nothing to offer: there is nothing to search. What we need is a count that does not depend on `N` itself but on its number of bits, `O(log N)`: about 50 steps per query, so about `2.5 · 10^6` steps for `5 · 10^4` queries.

## Writing The Solution

If the column picture is clear, the code is short. Sanity checks first:

- Do `full` and `rem` come from `N + 1`, not `N`?
- Is the part cycle `max(0, rem - half)`, never negative?
- Is every shift that can reach bit 31 done on a 64-bit value (`1LL`, `1L`), the loop condition included?
- Are `n`, `half`, `full`, `rem` and `total` all 64-bit?
- Does the loop stop when `2^b > N`, so it runs about 50 times at most?
- Are the `q` answers collected and printed at the end?

**Test it against the brute force.** For `N` up to a few thousand, the page-by-page walk is quick, and it catches the `N` versus `N + 1` slip and the missing `max` at once. For large `N` use the top-bit formula as the checker. And make sure the tests include `N` around `2^31` and `2^32`, which is where the `int` shift breaks.

**What the int shift looks like when it goes wrong.** Take `N = 2^31 = 2147483648`. The right answer is `33285996545`. In Java, `long half = 1 << b` at `b = 31` gives `half = -2147483648`. Then `rem` and `rem - half` are computed from a negative `half`, and the total comes out wrong, with no crash and no warning. For the bits 32 and up the shift wraps to `1 << (b - 32)`, so even the loop over higher bits counts nonsense.

[[code-tabs]]

The C++ and Java code match step by step: for each query, loop over the bits while `2^b ≤ N`, count the ones of that bit with whole cycles and the part cycle, and add them up. Python does the same with its unlimited integers. The C version is the C++ program with `scanf` and `printf`. In JavaScript, `N ≤ 10^15` is below `2^53`, so `N` and each bit's count are exact as plain `Number`s; the per-bit counts are found with `Math.floor((n + 1) / period)`, which is exact because `period` is a power of two. But the total can pass `2^53`, so it is kept in a `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. We watch each bit of each `N`: the whole cycles, the numbers left over, and the total growing.

[[visual:ink-dots-dry-run]]

For `N = 5` the bits give 3, 2 and 2 ones, so the total is 7. For `N = 10` they give 5, 5, 4 and 3, so the total is 17. The part cycle adds 0 for bit 0 of `N = 5`, because no number is left over, and 3 for bit 3 of `N = 10`, because 11 numbers are left and only the first 8 of them are zeros.

**Time complexity:** about 50 steps per query, `O(log N)`, so `O(q · log N)` in all. For `q = 5 · 10^4` that is about `2.5 · 10^6` simple steps, against up to `10^15` per query for the brute force.

**Space complexity:** `O(1)` per query, plus the output.

Interesting observations:

- **Bit `b` has a cycle of length `2^(b + 1)`.** This one fact answers many counting questions about ranges of numbers.
- **Counting from 0 is cleaner.** Adding page 0 costs nothing and makes every cycle start at a multiple of its length.
- **The total is about `N · log2(N) / 2`.** Each page has about `log2(N)` bits and about half of them are 1. A quick way to sanity-check a big answer: for `N = 10^15`, `10^15 · 49.8 / 2 ≈ 2.49 · 10^16`, close to the real `2.478 · 10^16`.
- **`2^k - 1` is the easy case.** `f(2^k - 1) = k · 2^(k - 1)`, because every `k`-bit pattern appears once.
- **2 independent formulas** (cycles per bit, and the top-bit split) make a free stress test.
- **Loop over the small thing.** When the items are too many, loop over something smaller that describes them: here 50 bit positions instead of `10^15` pages.

How we tested it:

- The page-by-page walk checked every small `N`, and the top-bit formula checked every test.
- `N = 1, 2, 3` check the smallest cases, where the `N` versus `N + 1` slip gives 0.
- `N = 2^k` and `N = 2^k - 1` check the edges of the cycles.
- `N` like 6, 12 and 100 have part cycles shorter than `half`, which catches the missing `max`.
- `N` around `2^31` and `2^32` catches the Java `int` shift, and also makes the page walk run out of time.
- `N` up to `10^15`, including `5 · 10^4` queries at exactly `10^15`, checks 64-bit totals and the largest output.

Common mistakes:

- Walking the pages, which is `O(N)` per query.
- Cutting `N` numbers into cycles instead of `N + 1`, which drops page `N`.
- Adding `rem - half` without `max(0, ...)`.
- Writing `1 << b` with an `int` literal, in the shift or in the loop condition.
- Keeping the total in an `int`, or in a JavaScript `Number`.
- Stopping the loop at bit 31 instead of while `2^b ≤ N`.

Related problems in this chapter: `highest-bit-of-ids` (the top bit `k` used by the second formula), `flip-count-between-codes` (popcount of 1 number, here summed over a range) and `range-and-of-days` (another question about every number in a huge range, answered from the binary form of its ends).

Interview follow-ups:

- **What is the total for the pages `L..R`?** `f(R) - f(L - 1)`, with the same function.
- **How many pages in `1..N` have bit `b` set?** That is one term of the sum: `ones(b)` alone.
- **What is the total number of 0 bits, without leading zeros?** For each page, its length minus its popcount; sum the lengths by blocks of equal length (`2^(k - 1)` numbers have length `k`), then subtract the answer.
- **How many numbers in `1..N` have exactly `k` set bits?** A different, combinatorial question: walk the bits of `N` from the top and add binomial coefficients `C(remaining bits, k - used)` at each 1 bit.
- **What if `N` were up to `10^18`?** Same loop over about 60 bits; the total, about `3 · 10^19`, passes even the unsigned 64-bit limit of about `1.8 · 10^19`, so use 128-bit integers (`__int128` in C++, `BigInteger` in Java).

**Revision card:** count over `0..N` (`N + 1` numbers); for bit `b`: `full = (N + 1) >> (b + 1)`, `rem = (N + 1) % 2^(b + 1)`, ones `= full · 2^b + max(0, rem - 2^b)`; loop while `2^b ≤ N`; `1LL << b` / `1L << b`; 64-bit total.

**When a count runs over a huge range of numbers, stop looking at the numbers and look at the bit columns: each column is a cycle, and a cycle can be counted with 1 division.**
