## Problem

**Answer `q` questions. Each gives `n` and `r` with `0 ≤ r ≤ n ≤ 10^6`; print `C(n, r) = n! / (r! · (n - r)!)` modulo `1000000007`, the number of ways to choose `r` halts out of `n` stations.**

```
Input:
3
5 2
5 5
4 1

Output:
10
1
4
```

From 5 stations, the 2 halts can be chosen in `5! / (2! · 3!) = 120 / 12 = 10` ways: `{1,2}, {1,3}, {1,4}, {1,5}, {2,3}, {2,4}, {2,5}, {3,4}, {3,5}, {4,5}`. Halting at all 5 stations is 1 plan. Halting at 1 of 4 stations is 4 plans.

## Understand The Problem

Let's not jump to code. The formula is in the statement, so the task is not "find the formula". The task is **"evaluate the formula 5 · 10^4 times, for `n` up to 10^6, modulo a prime, without ever dividing"**. That is a question about precomputation and inverses.

Let's read the formula slowly. `C(n, r)` counts the **sets** of `r` stations out of `n`. If the order of choosing mattered, there would be `n · (n − 1) · ... · (n − r + 1)` ordered choices. Every set of `r` stations appears in `r!` different orders, so we divide by `r!`:

```
C(n, r) = n (n - 1) ... (n - r + 1) / r!  =  n! / (r! (n - r)!)
```

The right form uses 3 factorials, and that is the form that makes many questions cheap: if we know every factorial, and something that acts like "1 / factorial", each answer is 2 multiplications.

See it on Sample 1. Picking 2 halts out of 5 in order gives `5 · 4 = 20` choices: first halt, then second. But the plan `{2, 4}` appears 2 times, as "2 then 4" and "4 then 2", and so does every other plan. So there are `20 / 2 = 10` plans, and the `2` we divided by is `2!`, the number of orders of 2 halts. With 3 halts out of 5, it is `5 · 4 · 3 / 3! = 60 / 6 = 10`, the same as 2 halts, because choosing 3 halts is choosing 2 stations to skip.

A few facts we will use:

- `C(n, 0) = C(n, n) = 1`. Choosing nothing, or everything, is 1 plan.
- `C(n, r) = C(n, n − r)`. Choosing the halts is the same as choosing the stations to skip.
- `C(n, 1) = n`.
- The numbers are enormous. `C(1000000, 500000)` has about 300000 digits. Even `C(40, 20) = 137846528820` is too big for a 32-bit `int`. So we only ever hold the answer modulo 1000000007.

> **Note:** In an interview, before you write factorial tables, ask "what is the largest `n`, and is the modulus prime and bigger than `n`?". Here `n ≤ 10^6` and the modulus is a prime of about `10^9`, so every factorial up to `10^6` is not a multiple of it and has an inverse. If `n` could reach the modulus, `n!` would be 0 modulo it, and a different tool (Lucas's theorem, in a later stage) would be needed.

The shape of the solution, before we know it:

```
read all questions -> N = largest n -> fact[0..N], invfact[0..N] in O(N) -> each (n, r): 2 products -> print q lines
```

### Questions about the input

- How many questions? **From 1 to 5 · 10^4.**
- How big is `n`? **From 0 to 10^6.** It can be 0.
- Is `r ≤ n` always? **Yes,** and `r ≥ 0`. So `C(n, r)` is never 0 for a reason like "too many halts".
- Can questions repeat? **Yes.** Each copy gets its own line.

### Questions about the output

- How many lines? **1 per question.**
- What range? **0 to 1000000006.**
- Can the answer be 0? **No, not here.** `C(n, r)` is a product of numbers up to `n` divided by others; since 1000000007 is a prime larger than `n`, it divides none of them, so the count is never a multiple of it.
- When is it 1? When `r = 0` or `r = n`, which includes `n = 0`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `5 2` → `10`, `5 5` → `1`, `4 1` → `4`.

**Why this example?** It is small enough to list every plan by hand, and it has both kinds of easy answer: `r = n` gives 1 and `r = 1` gives `n`. Any formula we use must reproduce these.

**Example 2:** `12 6` → `924`, and `13 6` → `1716`.

**Why this example?** `12! = 479001600` is below 1000000007, but `13! = 6227020800` is above it. So for `n = 12` the factorials modulo 1000000007 are the true factorials, and for `n = 13` they are not. This is exactly the line where shortcuts that "work on small tests" start to fail.

**Example 3:** `1000000 500000` → `996692777`.

**Why this example?** It is the largest and the most expensive question: the middle of the last row. It is what makes the slow ideas too slow.

Let's start from the beginning and build row 5 by hand from the formula. The factorials from index 0 are `0! = 1, 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120`. Then

- `C(5, 0) = 120 / (1 · 120) = 1`
- `C(5, 1) = 120 / (1 · 24) = 5`
- `C(5, 2) = 120 / (2 · 6) = 10`
- `C(5, 3) = 120 / (6 · 2) = 10`
- `C(5, 4) = 5`, `C(5, 5) = 1`

The row `1 5 10 10 5 1` is the 6th row of Pascal's triangle, as it should be, and it is symmetric, as `C(n, r) = C(n, n − r)` says.

Another quick check on any row: its numbers add up to `2^n`, because every station is either a halt or not, which gives `2^n` plans of all sizes together. Row 5 gives `1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5`. Checks like this are worth knowing, because a wrong table often breaks them before it breaks a sample.

### A first wrong turn: dividing remainders

The formula has a division, so the hand writes: compute `fact[i] = i! mod M`, then print `fact[n] / (fact[r] · fact[n − r] mod M)`. On Example 1 it works: `120 / 12 = 10`. On `12 6` it works too, because nothing has wrapped around yet: `479001600 / (720 · 720) = 924`.

Now `13 6`. `13! mod 1000000007 = 6227020800 − 6 · 1000000007 = 227020758`, and `6! · 7! = 720 · 5040 = 3628800`. Integer division gives `227020758 / 3628800 = 62`. **But this gives the wrong answer!** The true count is 1716. The remainder `227020758` is not `13!`; the 6 copies of 1000000007 that the mod took away were part of what `3628800` was supposed to divide. **Lesson: a mod and a division do not commute. In modular arithmetic, divide by multiplying with an inverse.**

The inverse of `x` is the number `x^(-1)` with `x · x^(-1) mod M = 1`. For a prime `M` and `x` not a multiple of `M`, **Fermat's little theorem** gives `x^(M − 1) ≡ 1`, so `x^(-1) = x^(M − 2) mod M`, 1 fast power. So

```
C(n, r) mod M = fact[n] · (fact[r])^(-1) · (fact[n - r])^(-1) mod M
```

### A second wrong turn: 3 numbers, 1 mod

With inverses in hand, the line `fact[n] * invfact[r] * invfact[n - r] % MOD` looks natural. Each of the 3 numbers is below `M ≈ 10^9`. The first product is below `10^18`, which still fits in 64 bits. The second multiplies that by another number near `10^9`: about `10^27`. **But this gives the wrong answer!** A 64-bit integer holds only up to about `9.22 · 10^18`; in Java the product wraps around silently, in C++ it is undefined behaviour. **Lesson: take the mod after every single multiplication. 2 numbers below `M` multiply to below `2^60`; 3 numbers do not fit.**

### Brute force

The plain way builds each answer on its own with the first form of the formula:

```
for each question (n, r):
    r = min(r, n - r)
    num = 1, den = 1
    for i = 0 .. r - 1:
        num = num * (n - i) mod M
        den = den * (i + 1) mod M
    print num * power(den, M - 2) mod M
```

It is correct: `num` is `n (n − 1) ... (n − r + 1)` and `den` is `r!`, both modulo `M`, and 1 Fermat inverse turns the division into a product. The `min(r, n − r)` trick halves the work for large `r`. But the middle of a row is still `5 · 10^5` terms. With `5 · 10^4` questions near `n = 10^6, r = n / 2`, that is about `2.5 · 10^10` loop rounds, each with 2 multiplications. The C++ version takes more than 4 seconds on our largest tests, against a 1 second limit.

Another plain idea is Pascal's triangle: `C(n, r) = C(n − 1, r − 1) + C(n − 1, r)`, only additions, no inverses. It is the right tool for `n ≤ 5000` or so. For `n = 10^6` the triangle has about `5 · 10^11` cells, far too many for time or memory.

Where is the waste in the brute force? Every question rebuilds factorial-like products that the questions before it already built. All questions draw from the same 2 lists, `i!` and `1 / i!`, for `i` up to 10^6. Build those lists once.

### Optimal

**Step 1: read all questions first** and let `N` be the largest `n`. The tables only need to reach `N`. (Using `10^6` always is also fine.)

**Step 2: factorials.** `fact[0] = 1` and `fact[i] = fact[i − 1] · i mod M`.

**Step 3: inverse factorials, with only 1 fast power.** We could call Fermat for every `i`, about `10^6 · 30 = 3 · 10^7` steps. There is a neater way. Since `(i − 1)! = i! / i`, we have

```
1 / (i - 1)!  =  i / i!    so    invfact[i - 1] = invfact[i] · i mod M
```

So compute `invfact[N] = fact[N]^(M − 2) mod M` once, then walk **down**: `invfact[N − 1], invfact[N − 2], ..., invfact[0]`, each with 1 multiplication. At the bottom `invfact[0]` comes out as 1, which is a free self-check: `0! = 1`, and its inverse is 1.

**Step 4: each question.** `C(n, r) = fact[n] · invfact[r] mod M · invfact[n − r] mod M`, with the mod after each product.

Let's walk Sample 1, from index 0. The largest `n` is `N = 5`.

| i | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| fact[i] | 1 | 1 | 2 | 6 | 24 | 120 |
| invfact[i] | 1 | 1 | 500000004 | 166666668 | 41666667 | 808333339 |

- `invfact[5] = 120^(1000000005) mod 1000000007 = 808333339`. Check: `120 · 808333339 = 97000000680`, and `97000000680 − 96 · 1000000007 = 97000000680 − 96000000672 = 1000000008`, which is `1` modulo `M`, so it is right.
- Walking down: `invfact[4] = 808333339 · 5 mod M = 41666667`, `invfact[3] = 41666667 · 4 = 166666668`, `invfact[2] = 166666668 · 3 mod M = 500000004`, `invfact[1] = 500000004 · 2 mod M = 1`, `invfact[0] = 1 · 1 = 1`.
- `C(5, 2) = 120 · invfact[2] · invfact[3]`. First `120 · 500000004 mod M = 60` (that is "120 / 2"). Then `60 · 166666668 mod M = 10` (that is "60 / 6"). The answer is 10.
- `C(5, 5) = 120 · invfact[5] · invfact[0] = 1`, by the check above.
- `C(4, 1) = 24 · invfact[1] · invfact[3] = 24 · 166666668 mod M = 4`.

All 3 match. The numbers in the middle row look random, but each is "1 over a factorial" in disguise: `500000004` is `1/2`, `166666668` is `1/6`, `41666667` is `1/24`.

Now the question that broke the division, `13 6`, done the right way. `fact[13] = 227020758` (the remainder of `13!`), `invfact[6] = 301388891` (the inverse of `720`) and `invfact[7] = 900198419` (the inverse of `5040`). First `227020758 · 301388891 mod M = 8648640`, which is `13! / 6! = 13 · 12 · 11 · 10 · 9 · 8 · 7`: the inverse removed `6!` exactly, even though `227020758` itself is not divisible by 720. Then `8648640 · 900198419 mod M = 1716`. That is the true count. The inverse works on the remainder because it never needs the remainder to be divisible; it only needs `720 · 301388891 ≡ 1`.

**3 ways to get the inverses.** It helps to compare them by the number of loop rounds at the limits:

| way | inverses | rounds |
|---|---|---|
| Fermat per question, for `fact[r]` and `fact[n − r]` | `2q` fast powers | about `5 · 10^4 · 2 · 30 = 3 · 10^6` |
| Fermat for every factorial | `N` fast powers | about `10^6 · 30 = 3 · 10^7` |
| 1 Fermat, then the walk down | 1 fast power | about `10^6 + 30` |

All 3 are fast enough here in C++. The walk down is the one to remember: it costs the same as building `fact` itself, it does not grow with `q`, and it is the standard way to prepare binomials when the questions run into the millions.

**Reading all questions first, or not?** Our references read every question, take the largest `n` as `N`, and build the tables only that far. Building to `10^6` always is just as correct and costs about `2 · 10^6` steps, nothing in C++ and about half a second in Python. Reading first is a small saving that matters most in Python, and it is the habit of "offline" processing: when all questions are known up front, you may prepare exactly what they need.

**Why can no multiplication overflow?** `fact[i − 1] · i`: `fact[i − 1] < M < 2^30` and `i ≤ 10^6 < 2^20`, so the product is below `2^50`. `invfact[i] · i`: the same. Inside the fast power, 2 numbers below `M`: below `2^60`. Each answer is 2 products, each of 2 numbers below `M`, reduced in between: below `2^60` each time. A signed 64-bit integer holds up to about `9.22 · 10^18 ≈ 2^63`, so every step is safe.

**C++.**

```cpp
const long long MOD = 1000000007;

long long power_mod(long long base, long long exp) {
    long long result = 1;
    base %= MOD;
    while (exp > 0) {
        if (exp & 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

// after reading all questions, N = the largest n:
vector<long long> fact(N + 1, 1), invfact(N + 1, 1);
for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
invfact[N] = power_mod(fact[N], MOD - 2);
for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
// for each question (n, r):
long long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
```

The tables are `long long`, so `fact[i - 1] * i` is a 64-bit product even though `i` is an `int`: C++ converts `i` to `long long` first. With `vector<int>` tables, the same line would be an `int` product and overflow. `MOD` is the integer literal `1000000007`, not `1e9 + 7`.

**Java.**

```java
static final long MOD = 1000000007L;

static long powerMod(long base, long exp) {
    long result = 1;
    base %= MOD;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % MOD;
        base = base * base % MOD;
        exp >>= 1;
    }
    return result;
}

// after reading all questions, N = the largest n:
long[] fact = new long[N + 1], invfact = new long[N + 1];
fact[0] = 1;
for (int i = 1; i <= N; i++) fact[i] = fact[i - 1] * i % MOD;
invfact[N] = powerMod(fact[N], MOD - 2);
for (int i = N; i >= 1; i--) invfact[i - 1] = invfact[i] * i % MOD;
// for each question (n, r):
long ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD;
```

`new long[N + 1]` starts with zeros, so `fact[0] = 1` must be set by hand; `invfact[0]` is set by the walk down. In Java, `*` and `%` have the same precedence and go left to right, so `a * b % MOD * c % MOD` means `((a * b) % MOD) * c % MOD`, which is exactly the "mod after every product" we want.

**Why is it correct?** By induction `fact[i] ≡ i!`. `invfact[N]` is the inverse of `N!` by Fermat, which applies because `N ≤ 10^6 < M` and so `N!` has no factor `M`. If `invfact[i] ≡ (i!)^(-1)`, then `invfact[i] · i ≡ i / i! = ((i − 1)!)^(-1)`, so the walk down keeps the invariant all the way to 0. Finally `fact[n] · invfact[r] · invfact[n − r] ≡ n! / (r! (n − r)!) = C(n, r)`, and the mods in between do not change a remainder.

**Complexity boxes.** The brute force is `O(r)` per question. What is better? Preparing 2 tables costs `O(N)` once, plus `O(log M)` for the single inverse, and each question then costs `O(1)`. That is `O(N + log M + q)`, about `2 · 10^6 + 30 + 5 · 10^4` steps. We cannot answer a question without at least reading it, and the tables are what make `O(1)` possible, so this is as good as it gets for this range of `n`.

## Writing The Solution

If the 2 tables are clear, the code is short. Sanity checks first:

- Are all questions read before the tables are built, so `N` is known (or are the tables simply built to `10^6`)?
- Is `fact[0] = 1`, and are both tables 64-bit?
- Is there exactly 1 fast power, for `invfact[N]`, with exponent `M − 2`?
- Does the walk down go from `N` to 1 and fill `invfact[i − 1]` from `invfact[i] · i`?
- Is each answer 2 products with a mod after each?
- Is the index `n − r`, not `r − n`?
- Is the output built in 1 string?

**Test it against the brute force.** For `n ≤ 2000`, the per-question product is fast enough in Python, and Python's `math.comb` gives exact counts for even smaller `n`. A loop that compares the fast tables with either on random `(n, r)` finds a wrong walk-down index or a missing `fact[0]` at once. Make sure the random tests reach `n ≥ 13`, or a division of remainders survives every test; our hidden tests have `12 6` and `13 6` side by side for exactly this.

**What the triple product looks like.** In Java, `fact[n] * invfact[r] * invfact[n - r] % MOD` fails even on `C(5, 2)`: `120 · 500000004 · 166666668` is about `10^19`, already past `9.22 · 10^18`, so the result wraps around and the printed number is wrong. The fix is 1 extra `% MOD` in the middle.

**Memory.** 2 tables of `10^6 + 1` 64-bit numbers are 16 MB, well inside 256 MB. Reading all questions first costs 2 more arrays of `5 · 10^4` numbers.

[[code-tabs]]

The C++, Java and C versions are the same program: read all questions, build `fact`, 1 Fermat inverse, walk down for `invfact`, then 2 products per question. The Python version uses the built-in `pow(fact[N], MOD - 2, MOD)` for the single inverse; its integers never overflow, but the mod after each product still keeps them small and fast. JavaScript numbers are exact only up to `2^53`, so its `mulMod` splits one factor into 2 halves of 15 bits, keeping every partial product below `2^45`; the tables are `Float64Array`s holding values below `2^30`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the factorial table grow, the single Fermat inverse at the top, and each question answered from the 2 tables.

[[visual:halt-plans-dry-run]]

The factorials become 1, 2, 6, 24, 120, the inverse of 120 is 808333339, and the 3 questions print 10, 1 and 4.

**Time complexity:** O(N) to build both tables, O(log M) for the 1 fast power, and O(1) per question, so O(N + log M + q) in all, about `2 · 10^6` simple steps at the limits, against up to `2.5 · 10^10` for the per-question product.

**Space complexity:** O(N) for the 2 tables, plus O(q) to hold the questions.

Interesting observations:

- **1 inverse is enough for a whole table.** The walk down turns 1 fast power into `10^6` inverses, because each `1 / (i − 1)!` is `1 / i!` times `i`.
- **Inverse factorials also give plain inverses.** `1 / i = (i − 1)! / i! = fact[i − 1] · invfact[i]`. So the 2 tables answer "divide by `i`" for every `i ≤ N` in `O(1)`.
- **`invfact[0] = 1` is a free check.** If the walk down ends anywhere else, a step is wrong.
- **Small tests lie about division.** Up to `n = 12` every factorial is below the modulus, so dividing remainders gives right answers. A test with `n ≥ 13` is the minimum honest test.
- **Precompute when questions share their ingredients.** Every answer here is built from the same 2 lists. Spotting that the questions share ingredients is what turns `q` separate jobs into 1 job of size `N` plus `q` lookups.
- **The modulus must exceed `n`.** That is why the problem can promise an inverse for every factorial. For a small prime, factorials past it are 0, and the whole method changes.

How we tested it:

- The per-question brute force checked every small test, up to `n = 2000`.
- `n = 0`, `r = 0` and `r = n` check the answer 1; `r = 1` checks the answer `n`.
- `12 6` next to `13 6` catches dividing remainders.
- Every non-trivial question catches 3 numbers multiplied before 1 mod.
- `n` near `10^6` checks the table size and catches `int` tables.
- `5 · 10^4` questions near the middle of row `10^6` catch the per-question product.

A few cases deserve a second look:

- `C(n, 0)` uses `invfact[0]` and `invfact[n]`. If the walk down stops at 1 and leaves `invfact[0]` unset (0 in Java, garbage in C), every `r = 0` and `r = n` question prints 0.
- `C(N, r)` with `n` equal to the largest `n` uses the very last cells, `fact[N]` and `invfact[N]`. A table of size `N` instead of `N + 1` reads past the end here.
- A question with `n = 0` when all other questions are small still needs `fact[0]` and `invfact[0]`; with `N = 0` the walk down does nothing, so `invfact[0]` must be correct from the start, as `fact[0]^(M − 2) = 1`.

A cheap self-test for the tables: for every `i`, `fact[i] · invfact[i] mod M` must be 1. Running that check once over the table, while debugging, catches a wrong walk, a missing `fact[0]` or an overflow in 1 line of code, long before a sample fails.

Common mistakes:

- Dividing `fact[n]` by `fact[r] · fact[n − r]` with `/`.
- Multiplying 3 numbers before taking the mod.
- `int` tables, or `fact[i - 1] * i` computed in 32 bits.
- Walking the inverse table up with `invfact[i + 1] = invfact[i] · (i + 1)`, which multiplies where it should divide; only the walk down turns a product into a division for free.
- Building the tables to 10^5 when `n` can be 10^6.
- Rebuilding each answer from scratch, which is too slow.

Related problems in this chapter: `fair-share-fraction-mod` (1 Fermat inverse per query, for an average), `stretch-product-queries-mod` (prefix products with inverse prefixes, the same "1 fast power, then walk" trick) and `sum-of-squares-mod` (a fixed division by 6 done with an inverse).

Interview follow-ups:

- **What if `n` can be up to `10^18` but the modulus is a small prime `p`?** Then `n!` is 0 modulo `p` and the tables cannot reach `n`. Lucas's theorem splits `n` and `r` into base-`p` digits and multiplies small binomials; it belongs to a later stage.
- **What if only 1 question is asked?** Then the tables are overkill: the per-question product with `min(r, n − r)` terms and 1 inverse is `O(min(r, n − r) + log M)`, which is fine.
- **What about permutations, `P(n, r) = n! / (n − r)!`?** The same tables: `fact[n] · invfact[n − r]`, 1 product.
- **How would you count paths in a grid from `(0, 0)` to `(a, b)` moving right or up?** That is `C(a + b, a)`, with the same tables built to `a + b`.
- **What if the modulus is not prime, say `10^9`?** Factorials then share factors with the modulus, inverses may not exist, and you need either Pascal's triangle (for small `n`) or prime-power tricks; that is a different problem.
- **What are the Catalan numbers, and can the tables give them?** `Cat(n) = C(2n, n) / (n + 1)` counts, for example, the ways to keep a sequence of `n` arrivals and `n` departures from ever going below 0. With tables built to `2n`, it is `fact[2n] · invfact[n] · invfact[n + 1]`, because `n! · (n + 1) = (n + 1)!`.

**Revision card:** `fact[i] = fact[i − 1] · i`; `invfact[N] = fact[N]^(M − 2)`; `invfact[i − 1] = invfact[i] · i` walking down; `C(n, r) = fact[n] · invfact[r] % M · invfact[n − r] % M`; 1 fast power in total; every product of 2 numbers below `M` is below `2^60`.

**When many answers divide by factorials, build the factorials once, invert only the largest one, and let the walk down hand you every other inverse for 1 multiplication each.**
