## Problem

**Given the money `a[1..n]` of `n` farmers, answer `q` queries: for the farmers `l` to `r`, print their average `(a[l] + ... + a[r]) / (r - l + 1)` as a fraction `P/Q` in modular form, `P · Q^(-1) mod 1000000007`.**

```
Input:
4 4
3 4 5 7
1 3
1 2
2 4
4 4

Output:
4
500000007
333333341
7
```

Farmers 1 to 3 pool `3 + 4 + 5 = 12` rupees, and `12 / 3 = 4`, a whole number, printed as itself. Farmers 1 to 2 pool 7, and `7 / 2` is not whole: it is printed as `7 · 2^(-1) mod 1000000007 = 500000007`. Farmers 2 to 4 pool 16, and `16 / 3` becomes `333333341`. Farmer 4 alone keeps 7.

## Understand The Problem

Let's not jump to code. This problem joins 2 ideas: **range sums** (old) and **a fraction written modulo a prime** (new). Most mistakes happen where the 2 meet, so let's look at the new one first.

### What does `P · Q^(-1) mod 1000000007` mean?

In ordinary numbers, `7 / 2` is the number `x` with `2 · x = 7`. In arithmetic modulo the prime `M = 1000000007`, we ask the same question: **which `x` from 0 to `M − 1` has `2 · x mod M = 7`?** There is exactly 1 such `x`, and that `x` is what we print.

Let's check the sample: `2 · 500000007 = 1000000014`, and `1000000014 mod 1000000007 = 7`. So `500000007` really is "7 halves" in this world. It looks nothing like 3.5, and that is fine: it is a code for the fraction, not an approximation of it.

The inverse `Q^(-1)` is the special case `P = 1`: the number with `Q · Q^(-1) mod M = 1`. For `Q = 2` it is `500000004`, because `2 · 500000004 = 1000000008 = M + 1`. For `Q = 3` it is `333333336`, because `3 · 333333336 = 1000000008` too. Then `P/Q` is printed as `P · Q^(-1) mod M`.

The same idea is easier to see with a tiny prime. Modulo 7, every number from 1 to 6 has an inverse:

| k | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| k^(-1) mod 7 | 1 | 4 | 5 | 2 | 3 | 6 |

For example `2 · 4 = 8`, and `8 mod 7 = 1`. Now "3 halves" modulo 7 is `3 · 4 = 12`, and `12 mod 7 = 5`. Check it: `2 · 5 = 10`, and `10 mod 7 = 3`. So 5 plays the role of `3/2` modulo 7, exactly as `500000007` plays the role of `7/2` modulo 1000000007. Notice that the table pairs numbers up (2 with 4, 3 with 5), and 1 and 6 are their own inverses: `6 · 6 = 36 = 5 · 7 + 1`.

**Does it matter which form of the fraction we use?** No. `7/2` and `14/4` are the same fraction, and both give the same printed number: `4^(-1) = 250000002`, and `14 · 250000002 mod M = 500000007`. The reason is short: if `Q · x ≡ P`, then `2Q · x ≡ 2P` too, and the `x` is unique. So we never need to reduce the fraction to lowest terms. We can always use `P = a[l] + ... + a[r]` and `Q = r − l + 1` directly.

> **Note:** In an interview, when a problem says "print the answer as `P · Q^(-1)` modulo a prime", ask whether `Q` can be a multiple of the prime. If it can, the inverse does not exist. Here `Q = r − l + 1 ≤ 10^5`, far below 1000000007, so every `Q` has an inverse.

The shape of the solution, before we know it:

```
read n, q and a[1..n] -> prefix sums mod M in O(n) -> each (l, r): sum, inverse of the count, 1 product -> print q lines
```

### Questions about the input

- How many farmers and queries? **Each from 1 to 10^5.**
- How big is an amount? **From 0 to 10^9.** It can be 0.
- Is `l ≤ r` always? **Yes,** and both are from 1 to `n`. Farmers are numbered from 1.
- How big can a raw sum be? Up to `10^5 · 10^9 = 10^14`. That passes `2^31 − 1 ≈ 2.1 · 10^9` after only 3 amounts of `10^9`, but it fits in 64 bits.

### Questions about the output

- How many lines? **1 per query.**
- What range? **0 to 1000000006.**
- When is the answer 0? When the pool is 0 rupees, since `0 · Q^(-1) = 0`. A pool that is a positive multiple of 1000000007 would also give 0, but with these limits that needs at least 2 farmers whose total is exactly 1000000007 or a multiple of it, which is possible and handled by the same formula.
- When is the answer a plain number? When `Q` divides `P`, the code of `P/Q` is just the whole number `P/Q` (for example 4 for `12/3`), as long as it is below 1000000007.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few queries by hand.

**Example 1:** Sample 1, `a = 3 4 5 7`, queries `(1, 3)`, `(1, 2)`, `(2, 4)`, `(4, 4)` → `4`, `500000007`, `333333341`, `7`.

**Why this example?** It mixes a whole share (`12/3`), a half (`7/2`), a third that is not whole (`16/3`) and a stretch of 1 farmer, where the count is 1 and the inverse of 1 is 1.

**Example 2:** Sample 2, `a = 1000000000 1000000000 1000000000`, queries `(1, 3)`, `(2, 3)`, `(1, 2)` → `1000000000` 3 times.

**Why this example?** Every share is the same whole number, yet the prefix sums taken modulo 1000000007 jump around: `1000000000`, `999999993`, `999999986`. They even go down. This is the test that shows what happens when a later prefix sum is smaller than an earlier one after the mod.

**Example 3:** Sample 3, `a = 0 0 5`, queries `(1, 2)`, `(1, 3)`, `(3, 3)` → `0`, `666666673`, `5`.

**Why this example?** A pool of 0 must print 0, and `5/3` checks the inverse of 3 with a numerator that is not a multiple of 3.

### Why plain division fails

The first idea is "compute the sum modulo M and divide by the count". On `12/3` it works by luck: `12 / 3 = 4`. On `7/2` it gives `3` with integer division, or `3.5` with a float, and neither is the code `500000007`. Even when the true share is whole, it can fail. In Example 2, the pool of farmers 2 to 3 is `2000000000`, whose remainder is `999999993`. Divide that by 2 and you get `499999996.5`, not `1000000000`. **Division does not survive a mod.** `(x mod M) / k` and `(x / k) mod M` are different things, because the mod threw away a multiple of `M` that `k` may not divide evenly.

Multiplication does survive a mod: `(x · y) mod M = ((x mod M) · (y mod M)) mod M`. So we turn the division into a multiplication by the inverse.

### Finding the inverse: Fermat

How do we find `k^(-1)` for `k = r − l + 1`? **Fermat's little theorem:** for a prime `M` and a `k` that is not a multiple of `M`, `k^(M − 1) mod M = 1`. Split off 1 factor: `k · k^(M − 2) = k^(M − 1) ≡ 1`. So

```
k^(-1) = k^(M − 2) mod M = k^1000000005 mod 1000000007
```

That is 1 fast power, about 30 rounds of the loop. Check it on `k = 2`: `2^1000000005 mod 1000000007 = 500000004`, and `2 · 500000004 = 1000000008 ≡ 1`. It works.

On the tiny prime 7 the same rule says `3^(-1) = 3^5 mod 7`. By hand: `3^5 = 243 = 7 · 34 + 5`, so the inverse is 5, which is what the table above shows. The fast power gets there with squares instead: `3^2 = 9 ≡ 2`, `3^4 = 2^2 = 4`, and `3^5 = 3^4 · 3 = 12 ≡ 5`.

### A first wrong turn

Since prefix sums answer range sums, write `pre[i] = (a[1] + ... + a[i]) mod M` and use `pre[r] − pre[l − 1]` as the pool. On Example 2, query `(2, 3)`: `pre[3] − pre[1] = 999999986 − 1000000000 = −14`. In C++ and Java, `−14 % M` is still `−14`, and `−14 · 500000004 % M` is `−7`. **But this gives the wrong answer!** The program prints `-7`. The true pool is `2000000000`, which is `999999993` modulo M, and `−14 + 1000000007 = 999999993`. The difference was right "up to a multiple of M", just in the wrong range. **Lesson: after subtracting 2 remainders, bring the result back into `0..M − 1` with `((x % M) + M) % M` (or `Math.floorMod` in Java). Python's `%` already does this.**

### A second wrong turn

"The raw sums fit in 64 bits, so let's skip the mod and keep plain prefix sums." That part is fine in `long long`. But a learner who writes the prefix array as `int` sees the samples pass and stops. With 3 farmers of `10^9`, the sum `3 · 10^9` passes `2^31 − 1` and wraps around to a negative number. **But this gives the wrong answer!** **Lesson: before choosing a type, multiply the largest value by the largest count. `10^9 · 10^5 = 10^14` needs 64 bits, or the mod at every step.**

### Brute force

The plain way adds the pool again for every query:

```
for each query (l, r):
    s = 0
    for i = l .. r: s = (s + a[i]) mod M
    print s * power(r - l + 1, M - 2) mod M
```

It is correct: `s` is the pool modulo M, and multiplying by the inverse of the count gives the code of the share. But each query can walk all `n` farmers. With `n = 10^5` and `q = 10^5` that is up to `10^10` steps. In our largest tests (10^5 farmers and 5 · 10^4 stretches that cover almost the whole register) it is about `4 · 10^9` additions with a mod each, and the C++ version takes more than 10 seconds against a 1 second limit.

Where is the waste? Every query adds up the same amounts again. A prefix sum does that work once.

### Optimal

**Step 1: prefix sums modulo M.** `pre[0] = 0` and `pre[i] = (pre[i − 1] + a[i]) mod M`. Both parts are below about `10^9`, so the sum is below `2 · 10^9 + 7`, far inside 64 bits.

**Step 2: the pool of a stretch.** `diff = ((pre[r] − pre[l − 1]) mod M + M) mod M`. This is `(a[l] + ... + a[r]) mod M`, always in `0..M − 1`.

**Step 3: the share.** `ans = diff · power(r − l + 1, M − 2) mod M`.

Let's walk Sample 1, starting from index 0:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] | - | 3 | 4 | 5 | 7 |
| pre[i] | 0 | 3 | 7 | 12 | 19 |

- `(1, 3)`: `diff = 12 − 0 = 12`, count 3, `3^(-1) = 333333336`. `12 · 333333336 = 4000000032`, and `4000000032 − 4 · 1000000007 = 4`. The share is 4.
- `(1, 2)`: `diff = 7 − 0 = 7`, count 2, `2^(-1) = 500000004`. `7 · 500000004 = 3500000028`, and `3500000028 − 3 · 1000000007 = 500000007`.
- `(2, 4)`: `diff = 19 − 3 = 16`, count 3. `16 · 333333336 = 5333333376`, and `5333333376 − 5 · 1000000007 = 333333341`.
- `(4, 4)`: `diff = 19 − 12 = 7`, count 1, `1^(-1) = 1`. The share is 7.

All 4 match the sample. Now Example 2 with the fix: `pre = 0, 1000000000, 999999993, 999999986`. Query `(2, 3)`: `999999986 − 1000000000 = −14`, plus `1000000007` gives `999999993`. Then `999999993 · 500000004 mod M = 1000000000`. Right.

**A check you can do on any printed share.** Multiply it back by the count, modulo M. You must get the pool modulo M. For `(1, 2)`: `2 · 500000007 = 1000000014`, and `1000000014 mod M = 7`, the pool. For `(2, 4)`: `3 · 333333341 = 1000000023`, and `1000000023 mod M = 16`, the pool. If an answer fails this check, either the pool or the inverse is wrong. This is also how you explain the strange numbers to someone who has not seen modular fractions: "this is the number that, times 3, gives 16 back".

**Why can no multiplication overflow?** There are only 2 kinds of product. In the fast power, `result · base` and `base · base`, both below `M < 2^30`, so each product is below `2^60 ≈ 1.15 · 10^18`. In Step 3, `diff · inverse`, again 2 numbers below `M`, so below `2^60`. A signed 64-bit integer holds up to about `9.22 · 10^18`. The additions are even smaller: `pre[i − 1] + a[i] < 2 · 10^9 + 7`, and `pre[r] − pre[l − 1]` is between `−M` and `M`.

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

// after reading a[1..n]:
vector<long long> pre(n + 1, 0);
for (int i = 1; i <= n; i++) pre[i] = (pre[i - 1] + a[i]) % MOD;
// for each query (l, r):
long long length = r - l + 1;
long long diff = ((pre[r] - pre[l - 1]) % MOD + MOD) % MOD;
long long ans = diff * power_mod(length, MOD - 2) % MOD;
```

`MOD` is the integer literal `1000000007`, not `1e9 + 7`, which would be a `double`. The `+ MOD` inside the brackets is the whole fix of the first wrong turn.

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

// after reading a[1..n]:
long[] pre = new long[n + 1];
for (int i = 1; i <= n; i++) pre[i] = (pre[i - 1] + a[i]) % MOD;
// for each query (l, r):
long length = r - l + 1;
long diff = Math.floorMod(pre[r] - pre[l - 1], MOD);
long ans = diff * powerMod(length, MOD - 2) % MOD;
```

`Math.floorMod(x, m)` always returns a value in `0..m − 1`, even for negative `x`, so it does the `+ MOD` fix in 1 call. The arrays are `long`, and so is `length`: if `length` were an `int` it would be widened to `long` inside `powerMod` anyway, but keeping every modular value in `long` means no product is ever done in 32 bits by accident.

**Why is it correct?** `pre[r] − pre[l − 1] ≡ a[l] + ... + a[r] (mod M)`, because the first `l − 1` amounts cancel, and the mod does not change a difference except by a multiple of `M`; the final `+ M` and `% M` pick the 1 representative in `0..M − 1`. The inverse is right by Fermat, since the count is between 1 and `10^5` and so not a multiple of the prime. And `diff · count^(-1)` is the unique `x` with `count · x ≡ pool`, which is exactly the definition of the printed fraction.

### Better: all inverses at once

Fermat costs about 30 rounds per query. There is also a way to get the inverses of all of `1..n` in `O(n)`, using a recurrence:

```
inv[1] = 1
inv[i] = (M - (M / i) * inv[M % i] % M) % M     for i = 2 .. n
```

Why does it work? Write `M = (M / i) · i + (M % i)` with integer division. Modulo M the left side is 0, so `(M / i) · i ≡ −(M % i)`. Multiply both sides by `inv[i] · inv[M % i]`: `(M / i) · inv[M % i] ≡ −inv[i]`, so `inv[i] ≡ −(M / i) · inv[M % i]`. And `M % i < i`, so `inv[M % i]` is already known when we reach `i`. The product `(M / i) · inv[M % i]` is below `M · M < 2^60`, still safe.

For `n = q = 10^5`, both ways are fast: Fermat does about `3 · 10^6` loop rounds, the table does `10^5` steps. Our references use Fermat, because it is the idea of this chapter and needs no extra array; the table is the tool to remember when there are `10^7` queries.

**Complexity boxes.** The brute force is `O(n · q)`. Prefix sums make each pool `O(1)`, and the inverse costs `O(log M)` by Fermat or `O(1)` after an `O(n)` table. So `O(n + q log M)` or `O(n + q)`. We must read `n + 2q` numbers anyway, so this is as good as it gets.

## Writing The Solution

If the 2 ideas are clear, the code is short. Sanity checks first:

- Is `pre` of size `n + 1`, with `pre[0] = 0`?
- Is every `pre[i]` taken modulo 1000000007, in a 64-bit type?
- Is the difference `pre[r] − pre[l − 1]` brought back into `0..M − 1`?
- Is the count `r − l + 1`, not `r − l`?
- Is the inverse `power(count, M − 2)`, with the exponent `M − 2`, not `M − 1`?
- Is the share a product, never a `/`?
- Is the input read fast and the output built in 1 string?

**Test it against the brute force.** A brute force with exact fractions (Python's `Fraction`) computes the share in lowest terms and then prints `P · Q^(-1) mod M`. Comparing it with the fast solution on small random inputs checks 2 things at once: the prefix logic, and the claim that the form of the fraction does not matter. It will not find the negative difference unless the values are large, because small values never wrap around M. So the random tests must include amounts near `10^9`, which is why the hidden tests have many.

**What the negative difference looks like.** With 3 amounts of `10^9`, a C++ solution without `+ MOD` prints `-7` for farmers 2 to 3. A negative number is a sure sign of a missing fix, but a smaller mistake can hide: if the difference is negative and the product happens to be reduced again later, the output can be a wrong positive number instead.

[[code-tabs]]

The C++, Java and C versions are the same program: 1 helper for fast power, 1 loop for the prefix sums, and 1 loop for the queries. The C version reads each amount straight into the prefix sum and never stores the amounts. The Python version uses the built-in `pow(length, MOD - 2, MOD)`, the same fast power done inside Python, and its `%` is never negative, so it needs no `+ MOD`. JavaScript numbers are exact only up to `2^53`, so the product of 2 numbers near `10^9` would lose digits; its `mulMod` splits one factor into 2 halves of 15 bits, so every partial product stays below `2^45`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the prefix sums grow, and then each query turn 1 difference and 1 inverse into the printed share.

[[visual:dairy-share-dry-run]]

The prefix sums become 3, 7, 12, 19, and the 4 queries print 4, 500000007, 333333341 and 7.

**Time complexity:** O(n) for the prefix sums and O(log M) per query for the Fermat inverse, so O(n + q log M) in all, about `10^5 + 3 · 10^6` simple steps at the limits, against up to `10^10` for the brute force.

**Space complexity:** O(n) for the prefix sums.

Interesting observations:

- **A fraction modulo a prime is a code, not a value.** `500000007` means "the number that gives 7 when doubled". It is exact, unlike 3.5 in floating point, which is why judges ask for it.
- **The form of the fraction does not matter.** `7/2`, `14/4` and `3500/1000` all print `500000007`, so we never need a gcd.
- **Subtraction after a mod needs a fix; addition and multiplication do not.** Sums and products of numbers in `0..M − 1` stay non-negative. Only a difference can go below 0.
- **Pay once, use many times.** The prefix sums are built once and serve every query; the inverse table, if you build it, is the same trick for divisions. Both turn a per-query loop into a lookup.
- **The time complexity hardly cares which inverse we use.** Fermat per query and the linear table both fit easily; the table only wins when queries are counted in millions.
- **The mod in the prefix sums is optional here, the `+ M` fix is not.** Raw prefix sums in `long long` would also work, with 1 mod at the end. But as soon as the amounts can reach `10^18`, the raw sums overflow and the mod at every step becomes necessary, so it is a good habit.

How we tested it:

- The brute force with exact fractions checked every small test.
- Stretches of 1 farmer check that the inverse of 1 is 1.
- Shares like `1/2`, `1/3`, `7/6` check the inverse of small counts.
- Many amounts of `10^9` make the prefix sums wrap around M and go down, which catches the missing `+ M`; their sums pass `2^31 − 1`, which catches `int` sums.
- Every amount 0 checks the answer 0.
- `10^5` farmers with `5 · 10^4` long stretches catch the per-query sum.

A few cases deserve a second look:

- The edge test `1000000000 7 1000000000` with the stretch `(2, 3)`: `pre[1] = 1000000000` and `pre[3] = 999999993`, so `pre[3] < pre[1]` after the mod even though only 2 farmers are involved. The missing `+ M` fails here with a short stretch, not only with long ones.
- The stretch `(1, 6)` of `1 1 1 1 1 2` has the share `7/6`, and 6 is the smallest count whose inverse is not obvious by hand. It catches an inverse that is built for 2 and 3 only, or a table that stops too early.
- A stretch of 1 farmer gives the count 1, and `power(1, M − 2) = 1`. It checks that the loop and the `l − 1` index work at the smallest range.

Common mistakes:

- Dividing by the count, with integer division or a float, instead of multiplying by its inverse.
- Forgetting `+ M` after `pre[r] − pre[l − 1]`.
- Keeping sums in `int`.
- Using `M − 1` as the exponent of the inverse, which gives `k^(M − 1) = 1` for every `k`.
- Using the count `r − l` instead of `r − l + 1`.

Related problems in this chapter: `stretch-product-queries-mod` (range products, where the inverse removes a prefix instead of dividing a sum), `sum-of-squares-mod` (a formula with a division by 6, done with an inverse), `geometric-sum-mod` (a division by `r − 1`) and `ncr-mod-prime-queries` (many inverses at once, for factorials).

Interview follow-ups:

- **What if the modulus were not prime, say `10^9`?** Fermat would not apply, and a count that shares a factor with `10^9` (like 2 or 5) would have no inverse at all. Then you need the extended Euclid algorithm for counts coprime to the modulus, which a later stage teaches, and a different output rule for the others.
- **What if amounts can change between queries?** Prefix sums go stale. A Fenwick tree keeps the pools modulo M with O(log n) updates and queries, and the inverse part stays the same.
- **What if the question is the average of the squares?** Build a second prefix sum of `a[i]^2 mod M`; each `a[i]^2` is below `10^18`, so take `a[i] mod M` first and then square, to stay below `2^60`.
- **What if there are `10^7` queries?** Then use the `O(n)` inverse table, and fast input matters more than the maths.
- **Why not compute the average as a `double`?** A `double` holds about 15 to 16 significant digits, so `7/3` is stored as `2.3333333333333335`, which is not exact, and nothing turns that back into the exact code `P · Q^(-1) mod M`. Judges ask for the modular form precisely because it is exact and has 1 right answer.
- **How would you print the share as a real fraction in lowest terms instead?** Keep raw 64-bit sums, divide `P` and `Q` by their gcd, and print `P/Q`. The modular form exists exactly to avoid huge numerators in problems where the sums do not fit.

**Revision card:** `pre[i] = (pre[i − 1] + a[i]) mod M`; pool = `((pre[r] − pre[l − 1]) mod M + M) mod M`; share = pool · `(r − l + 1)^(M − 2)` mod M; every product of 2 numbers below M is below `2^60`; never divide, never forget `+ M`.

**In modular arithmetic, a division is a multiplication by an inverse, and a subtraction is not finished until the result is back in `0..M − 1`.**
