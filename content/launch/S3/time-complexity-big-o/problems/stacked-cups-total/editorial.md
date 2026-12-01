## Problem

**Raju builds a pyramid of cups. Layer `k` is a triangle whose rows hold 1, 2, ..., `k` cups. Print the total number of cups in layers 1 to `n`.**

```
Input:
3

Output:
10
```

Layer 1 has 1 cup. Layer 2 has 1 + 2 = 3 cups. Layer 3 has 1 + 2 + 3 = 6 cups. Together that is 1 + 3 + 6 = 10 cups.

This problem has 3 correct solutions with 3 very different speeds: a double loop, a single loop and a formula. It also has a size trap: for `n = 2 · 10^6` the answer is above 10^18. We will look at all 3 speeds, prove the formula, and then compute it without any risk of overflow.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** Before you write any code, estimate the size of the answer. Here a rough guess is enough: about `n` layers, each with up to about `n^2 / 2` cups, so the total is somewhere below `n^3 / 2`. For `n = 2 · 10^6` that already says "around 10^18", which rules out a 32-bit `int` at once.

Break the statement into parts:

- **Layer `k` holds 1 + 2 + ... + `k` cups.** This is the `k`-th triangular number. It equals `k(k + 1) / 2`.
- **We add layers 1 to `n`.** So the answer is T(1) + T(2) + ... + T(n), where T(k) = `k(k + 1) / 2`.
- **One number in, one number out.** There are no queries and no list.

The shape of the solution, before we know it:

```
answer = sum over k = 1..n of (1 + 2 + ... + k)
```

### Questions about the input

- How large can `n` be? **Up to 2 · 10^6.** `n` itself fits in an `int`.
- How large can the answer be? **About 1.33 · 10^18.** That needs `long long` in C++ and `long` in Java. A signed 64-bit type holds up to 2^63 − 1, about 9.22 · 10^18, so it fits. In JavaScript the answer passes 2^53 from `n = 378077`, so it needs `BigInt`.
- Is `n` ever 0? **No.** It is at least 1, and the answer is at least 1.
- Is there 1 `n` per test? **Yes.** So the time limit is for 1 computation.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 1` → 1 cup.

**Why this example?** It is the smallest input. Any formula must give 1 here. It is a quick check for a formula that is off by one layer.

**Example 2:** `n = 2` → 4 cups (1 + 3).

**Why this example?** It is the first case where 2 layers add up. It is still small enough to draw.

**Example 3:** `n = 3` → 10 cups (1 + 3 + 6).

**Why this example?** It is the first sample. Draw the 3 layers stacked: 6 cups at the bottom, 3 above them, 1 on top. It looks like a real pyramid.

**Example 4:** `n = 4` → 20 cups (1 + 3 + 6 + 10).

**Why this example?** This is the example that breaks a careless division, as we will see. Keep it in mind.

**Example 5:** `n = 10` → 220 cups.

**Why this example?** The layers are 1, 3, 6, 10, 15, 21, 28, 36, 45, 55, and their sum is 220. It is big enough that you do not want to add it by hand twice, which is exactly why a formula helps.

### Brute force

Count every cup in every row of every layer:

```
total = 0
for k = 1 to n:
    for row = 1 to k:
        total += row
```

This is clearly correct. How many times does the inner line run? For layer `k` it runs `k` times. In all it runs 1 + 2 + ... + n = `n(n + 1) / 2` times. For `n = 2 · 10^6` that is about 2 · 10^12 additions. At about 10^8 simple steps per second that is about 20000 seconds, more than 5 hours. The brute force is O(n^2), and it gives TLE.

### Better: one loop

The inner loop recomputes 1 + 2 + ... + k from scratch for every layer. But layer `k` is just layer `k − 1` plus `k` more cups. So keep the size of the current layer in a variable:

```
layer = 0
total = 0
for k = 1 to n:
    layer += k        // now layer = 1 + 2 + ... + k
    total += layer
```

Let's trace it for `n = 4`:

| k | layer | total |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 3 | 4 |
| 3 | 6 | 10 |
| 4 | 10 | 20 |

The `layer` column is the triangle numbers, and the `total` column is our answers for `n` = 1 to 4. Now each layer costs 2 additions. That is 2 · 2 · 10^6 = 4 · 10^6 steps, a few milliseconds. This O(n) solution is fast enough for this problem. It is also a good habit: when an inner loop recomputes something that only changes a little, carry it forward instead.

> **Note:** `layer` and `total` must both be 64-bit. `layer` alone reaches about 2 · 10^12 at `k = 2 · 10^6`, which is already far above 2^31 − 1.

So why go further? Because the formula is O(1), it works for any `n` whose answer fits, and deriving it shows a useful trick for sums.

### Optimal

**Find the pattern.** Here are the totals for `n` = 1 to 5, and the same numbers multiplied by 6:

| n | total | 6 · total | n(n + 1)(n + 2) |
|---|---|---|---|
| 1 | 1 | 6 | 1 · 2 · 3 = 6 |
| 2 | 4 | 24 | 2 · 3 · 4 = 24 |
| 3 | 10 | 60 | 3 · 4 · 5 = 60 |
| 4 | 20 | 120 | 4 · 5 · 6 = 120 |
| 5 | 35 | 210 | 5 · 6 · 7 = 210 |

The last 2 columns are equal. So it looks like:

`total(n) = n(n + 1)(n + 2) / 6`

**Prove it.** A pattern on 5 rows is a guess, not a proof. Let's prove it for every `n` by induction.

- For `n = 1`: 1 · 2 · 3 / 6 = 1. Correct.
- Suppose it is true for `n − 1`, so total(n − 1) = (n − 1)n(n + 1) / 6. Adding layer `n` gives:

total(n) = (n − 1)n(n + 1) / 6 + n(n + 1) / 2

Write the second part with 6 below: n(n + 1) / 2 = 3n(n + 1) / 6. Now both parts have the factor n(n + 1) / 6:

total(n) = n(n + 1) · ((n − 1) + 3) / 6 = n(n + 1)(n + 2) / 6.

That is the formula for `n`. So it holds for every `n ≥ 1`. Check it on `n = 10`: 10 · 11 · 12 / 6 = 1320 / 6 = 220. It matches Example 5.

**A second proof, by counting.** Number the positions 1 to n + 2 and pick 3 different positions, a < b < c. How many ways are there? Count by the largest one, `c`. If `c = k + 2`, then `a` and `b` are 2 different numbers from 1 to k + 1, and there are (k + 1)k / 2 ways to pick them. That is exactly T(k), the cups in layer `k`. So adding layers 1 to `n` counts all the ways to pick 3 positions from n + 2, which is (n + 2)(n + 1)n / 6. This also shows why the division by 6 is always exact: the result counts something, so it must be a whole number.

**How large does it get?** At `n = 2 · 10^6` the product is 2000000 · 2000001 · 2000002 = 8000012000004000000. The limit of a signed 64-bit type is 2^63 − 1 = 9223372036854775807. So the product fits, with about 1.2 · 10^18 to spare. Then dividing by 6 gives 1333335333334000000.

That margin is smaller than it looks. The product fits only up to `n = 2097151`. If the limit were 2.1 · 10^6 instead of 2 · 10^6, the plain product would overflow, even though the final answer would still fit easily. A good solution should not depend on that luck.

**The idea: divide before you multiply.** If we divide early, the numbers stay smaller. But we must divide in a way that is exact.

Here is the tempting way. "n(n + 1) is always even, so let's divide it by 6 now, then multiply by n + 2."

**But this gives the wrong answer!** Take `n = 4`. Then n(n + 1) = 20, and 20 / 6 is 3 with integer division, because the remainder 2 is thrown away. Then 3 · 6 = 18. The true answer is 20. The problem is that n(n + 1) is always a multiple of 2, but it is a multiple of 3 only when `n` or `n + 1` is. For `n = 4`, the multiple of 3 is `n + 2 = 6`, and we divided before it joined the product.

> **Note:** With integers, `a / b * c` and `a * c / b` are not the same when `b` does not divide `a`. Division throws away the remainder, and multiplying later cannot bring it back. Only divide a number by `b` when you know it is a multiple of `b`.

**The safe way.** Look at the 3 factors `n`, `n + 1`, `n + 2`. They are 3 numbers in a row, so:

- Exactly 1 of them is a multiple of 3.
- At least 1 of them is even.

So we divide the multiple of 3 by 3. Then we divide an even factor by 2. Is there still an even factor after the first division? Yes. If the multiple of 3 was odd, it was not the even one, so the even one is untouched. If the multiple of 3 was even, it was a multiple of 6, and dividing it by 3 leaves an even number. Either way an even factor is left. Both divisions are exact, so the product of the 3 new factors is exactly the answer.

Let's try it:

- `n = 3`: factors 3, 4, 5. 3 is the multiple of 3 and becomes 1. 4 is even and becomes 2. Product 1 · 2 · 5 = 10. Correct.
- `n = 4`: factors 4, 5, 6. 6 is the multiple of 3 and becomes 2. 4 is even and becomes 2. Product 2 · 5 · 2 = 20. Correct, where the careless way gave 18.
- `n = 10`: factors 10, 11, 12. 12 is the multiple of 3 and becomes 4. 10 is even and becomes 5. Product 5 · 11 · 4 = 220. Correct.

Now the largest value we ever compute is the answer itself, about 1.33 · 10^18. The same code works for any `n` up to 3810777, where the answer itself stops fitting in 64 bits.

**The `int` trap.** In C++ and Java, the type of `n * (n + 1) * (n + 2)` comes from `n`, not from the variable you store it in. If `n` is an `int`, the whole product is computed in 32 bits and overflows from `n = 1290`. Writing `long long total = n * (n + 1) * (n + 2) / 6;` does not help: the overflow has already happened before the value is stored. Read `n` into a `long long` (C++) or `long` (Java), or write `1LL * n` (C++) or `1L * n` (Java) at the start of the product.

## Writing The Solution

If the formula and the safe division are clear, this part is easy. Sanity checks first:

- Is `n` a **64-bit** variable, so that every product is done in 64 bits?
- Is the multiple of 3 divided by 3, and an even factor divided by 2, **before** multiplying?
- Is the answer printed as a 64-bit number (`%lld` in C, `long` in Java)?
- In JavaScript, are `n` and the result `BigInt`? Above 2^53 a `Number` cannot hold every integer.
- Does `n = 1` give 1 and `n = 4` give 20?

[[code-tabs]]

Two small points in the code. The factors are kept in a small array of 3, so the same 2 loops find the multiple of 3 and the even factor, whichever position they are in. And the JavaScript version simply computes `n(n + 1)(n + 2) / 6n` with `BigInt`: a `BigInt` never overflows, and its division is exact here because the product is always a multiple of 6.

## Testing / Reflection

Let's run the code on the second sample, `n = 10`, and watch the factors change.

[[visual:cups-dry-run]]

The 3 factors start as 10, 11 and 12. The first loop finds 12, the multiple of 3, and makes it 4. The second loop finds 10, the first even factor, and makes it 5. The product 5 · 11 · 4 is 220, which is printed.

Now think about the largest input, `n = 2 · 10^6`, without the visual. The factors are 2000000, 2000001 and 2000002. The digit sum of 2000001 is 3, so it is the multiple of 3 and becomes 666667. 2000000 is even and becomes 1000000. The product is 1000000 · 666667 · 2000002 = 1333335333334000000. The largest intermediate value is the answer itself, about 1.33 · 10^18, never the 8 · 10^18 of the plain product.

Here is how the 3 approaches compare at the largest input, `n = 2 · 10^6`:

| approach | steps | time |
|---|---|---|
| double loop, O(n^2) | about 2 · 10^12 | more than 5 hours |
| single loop, O(n) | about 4 · 10^6 | a few milliseconds |
| formula, O(1) | about 10 | nothing measurable |

If you test your own code, pick inputs that each break one idea. Take 1 and 2 for the smallest pyramids. Take 4 and 7, where `n(n + 1)` is not a multiple of 3, to catch an early division in the wrong place. Take 1290 for a 32-bit product. Take 2 · 10^6 for the largest answer and the double loop. The expected answers for 1, 2, 4 and 7 are 1, 4, 20 and 84.

**Time complexity:** O(1) for the formula: 2 tiny loops over 3 numbers and 2 multiplications. The single loop is O(n), and the double loop is O(n^2).

**Space complexity:** O(1).

Interesting observations:

- **3 speeds for the same answer.** O(n^2) takes hours, O(n) takes milliseconds, O(1) takes nothing. The single loop is already enough here; the formula is enough for any `n`.
- **Carrying a running value removes a whole loop.** The step from the double loop to the single loop is the most common speed-up in this chapter.
- **Each sum adds 1 factor.** Adding 1s gives `n`. Adding `k` gives n(n + 1) / 2. Adding triangles gives n(n + 1)(n + 2) / 6. Each new level of summing multiplies by the next number and divides by the next count: 1, then 2, then 3. If Raju ever stacked whole pyramids, the total would be n(n + 1)(n + 2)(n + 3) / 24.
- **The answer is a choice count.** n(n + 1)(n + 2) / 6 is the number of ways to choose 3 items from n + 2. That is why it is always a whole number.

Common mistakes:

- The double loop. It is correct, and it is a TLE.
- `int n` with the product written directly. It overflows from `n = 1290`, even if the result goes into a `long long`.
- Dividing `n(n + 1)` by 6 before multiplying by `n + 2`. It loses the remainder; `n = 4` gives 18.
- An `int` for `layer` or `total` in the single loop.
- A plain `Number` in JavaScript. The answer passes 2^53 from `n = 378077`.

Related problems in this chapter: `divisor-count-sqrt` (another case where a smarter loop bound replaces a slow loop) and `even-sum-pairs` (counting with a formula instead of checking every pair).

Interview follow-ups:

- **What if `n` could be 10^7?** The answer is then about 1.67 · 10^20, which does not fit in 64 bits at all. Use `__int128` in C++ (and print it digit by digit), `BigInteger` in Java, or Python, which has big integers built in. Dividing first no longer saves you, because the answer itself is too big.
- **What if the answer is asked modulo 10^9 + 7?** Divide first, exactly as above, while the factors are still true numbers. Then take each factor modulo 10^9 + 7 and multiply with a modulo after each step. Do not take the modulo first and divide later: a remainder is not a multiple of 3 any more. (Another way is to multiply by the modular inverse of 6.)
- **What if layer `k` were a square of `k · k` cups?** The total is 1^2 + 2^2 + ... + n^2 = n(n + 1)(2n + 1) / 6. The same safe division works: among `n` and `n + 1` one is even, and one of `n`, `n + 1`, `2n + 1` is a multiple of 3.
- **Raju has `C` cups. How many full layers can he build?** The total grows like `n^3 / 6`, so `n` is near the cube root of `6C`. Binary search on `n` with the formula as the check: about 60 steps, each O(1).

**Revision card:** total = n(n + 1)(n + 2) / 6, about 1.33 · 10^18 at `n = 2 · 10^6`, so use `long long` / `long` / `BigInt`. The plain product 8.000012 · 10^18 still fits below 2^63 − 1, but divide first anyway: the multiple of 3 by 3, an even factor by 2, then multiply. Never `n(n + 1) / 6` before the last factor.

**When a formula has a division, divide the factor that you know is a multiple, and do it before the numbers grow.**
