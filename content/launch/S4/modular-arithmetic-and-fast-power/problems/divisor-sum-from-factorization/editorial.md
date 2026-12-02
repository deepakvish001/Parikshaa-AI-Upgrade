## Problem

**A number `N` is given only by its prime factorization: `m` different primes `p`, each with an exponent `e`, so `N = p1^e1 · p2^e2 · ... · pm^em`. Primes and exponents go up to `10^18`. Print the number of divisors of `N` and the sum of the divisors of `N`, each modulo `M = 1000000007`.**

```
Input:
4
2 3
3 1
5 2
7 1

Output:
48
14880
```

Here `N = 2^3 · 3 · 5^2 · 7 = 4200`. A divisor picks a power of 2 from `1, 2, 4, 8` (4 choices), a power of 3 from `1, 3` (2 choices), a power of 5 from `1, 5, 25` (3 choices) and a power of 7 from `1, 7` (2 choices). That makes `4 · 2 · 3 · 2 = 48` divisors, and their sum is `(1 + 2 + 4 + 8) · (1 + 3) · (1 + 5 + 25) · (1 + 7) = 15 · 4 · 31 · 8 = 14880`.

## Understand The Problem

Let's not jump to code. This problem has 2 parts that look alike but need different care: a **count** and a **sum**. And every number in the input is too big to use as it is. So let's go slowly.

- **The input:** not `N` itself, but its factorization. `N` can have up to `10^4` different primes, each up to `10^18`, each with an exponent up to `10^18`. `N` itself could have more digits than there are atoms in the universe. We never build it.
- **A divisor of `N`:** a number `d` with `N mod d = 0`. Because the factorization of a number into primes is unique, every divisor of `N` is a product `p1^j1 · p2^j2 · ... · pm^jm` with `0 ≤ ji ≤ ei` for each prime, and different choices of the `j`s give different divisors.
- **The count:** how many such choices there are, modulo `M`.
- **The sum:** all those divisors added up, modulo `M`.

Let's see the idea on a small number first, `N = 12 = 2^2 · 3`. Lay its divisors out in a grid: one row per power of 2, one column per power of 3.

| | `3^0 = 1` | `3^1 = 3` |
|---|---|---|
| `2^0 = 1` | 1 | 3 |
| `2^1 = 2` | 2 | 6 |
| `2^2 = 4` | 4 | 12 |

There are `3 · 2 = 6` cells, the 6 divisors of 12. And the sum of the grid is the sum of the rows times the sum of the columns: `(1 + 2 + 4) · (1 + 3) = 7 · 4 = 28`, which is `1 + 2 + 3 + 4 + 6 + 12`. With more primes the grid gets more dimensions, but the rule stays: **the count is a product of `(e + 1)`, and the sum is a product of `(1 + p + p^2 + ... + p^e)`**, one factor per prime.

> **Note:** In an interview, say the formula out loud before you code: "the count is the product of `e + 1`, the sum is the product of the geometric sums". Then ask about the sizes. Here the sizes decide everything: `e + 1` does not fit in a multiplication, and a geometric sum with `10^18` terms cannot be added term by term.

The shape of the solution, before we know it:

```
read m -> for each (p, e): multiply cnt by (e + 1), multiply total by 1 + p + ... + p^e, all mod M -> print cnt and total
```

### Questions about the input

- How many primes? **From 1 to 10^4.** They are all different.
- How big is a prime? **From 2 to 10^18.** So `p` can be bigger than `M`, and it can even be `M` itself (1000000007 is a prime), or a prime like `44000000309 = 44 · 1000000007 + 1`, which is 1 modulo `M`.
- How big is an exponent? **From 1 to 10^18.** It fits in a 64-bit integer, and so does `e + 1`.
- Are the primes sorted? **No.** The order does not matter: multiplication does not care about order.

### Questions about the output

- How many lines? **Exactly 2:** the count, then the sum.
- What range? **From 0 to 1000000006 on each line.**
- Can a line be 0? **Yes.** The true count and sum are at least 2, but a remainder can still be 0. If one exponent is `e = 1000000006`, then `e + 1 = M` and the count is 0 modulo `M`.
- Can any multiplication overflow? We must make sure it cannot. A signed 64-bit integer holds up to about `9.22 · 10^18`. Two remainders below `M` multiply to less than `(10^9 + 7)^2`, about `1.000000014 · 10^18`, which is safe. But `p · p` with `p = 10^18`, or `cnt · (e + 1)` with `e + 1 = 10^18 + 1`, is far past 64 bits. **So every big input must be reduced modulo `M` before it is multiplied.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** Sample 1, `N = 2^3 · 3 · 5^2 · 7` → count `48`, sum `14880`.

**Why this example?** Every number is small, so we can check every step with a pencil, and `N = 4200` is small enough to list its divisors if we doubt the formula. It has 4 primes and different exponents, so we see the products grow.

**Example 2:** Sample 2, `1000000007^2 · 44000000309^5` → count `18`, sum `6`.

**Why this example?** These are the 2 primes that break a careless formula. `1000000007` is 0 modulo `M`, and `44000000309` is 1 modulo `M`. Both are real primes, and both are allowed by the limits.

**Example 3:** `5^12` → count `13`, sum `305175781`.

**Why this example?** Here `5^13 = 1220703125` is just past `M`, while the true sum `1 + 5 + ... + 5^12 = 305175781` is still below `M`. So we know the exact answer, and we can watch what goes wrong when the division is done in the wrong place.

**Example 4:** `2^30` → count `31`, sum `147483633`.

**Why this example?** The true sum is `2^31 - 1 = 2147483647`, the largest 32-bit `int`. One more step and an `int` would overflow, a reminder that even the "small" numbers here need 64 bits.

Let's start from the first prime and run Example 1 by hand. We keep `cnt` (the count so far) and `total` (the sum so far), both starting at 1, because the empty product is 1.

- Prime 2, exponent 3: `e + 1 = 4` choices, `cnt = 1 · 4 = 4`. Sum of powers `1 + 2 + 4 + 8 = 15`, `total = 1 · 15 = 15`.
- Prime 3, exponent 1: `cnt = 4 · 2 = 8`. Sum `1 + 3 = 4`, `total = 15 · 4 = 60`.
- Prime 5, exponent 2: `cnt = 8 · 3 = 24`. Sum `1 + 5 + 25 = 31`, `total = 60 · 31 = 1860`.
- Prime 7, exponent 1: `cnt = 24 · 2 = 48`. Sum `1 + 7 = 8`, `total = 1860 · 8 = 14880`.

Observations:

- **The count and the sum are both products over the primes.** Each prime is handled on its own, and the order of the primes does not matter.
- **The count needs only `e + 1` modulo `M`.** That is 1 reduction and 1 multiplication per prime.
- **The sum needs `1 + p + ... + p^e` modulo `M`.** That is a geometric series with up to `10^18 + 1` terms. Adding the terms one by one is out of the question.
- **The geometric series has a closed form:** `1 + p + ... + p^e = (p^(e + 1) - 1) / (p - 1)` for `p ≠ 1`. Check: `(2^4 - 1) / 1 = 15`, `(5^3 - 1) / 4 = 124 / 4 = 31`. The power `p^(e + 1)` is a fast power job. The division is the new problem.

**A wrong turn first.** "Take everything mod `M`, then divide." On Example 3 that means `5^13 mod M = 220703118`, minus 1 is `220703117`, divided by 4 is `55175779` (with integer division, and 220703117 is not even a multiple of 4). **But this gives the wrong answer!** The true sum is `305175781`. Remainders survive `+`, `-` and `·`, but not `/`: the number `220703117` is `5^13 - 1` minus some multiple of `M`, and that multiple of `M` is not divisible by 4. **Lesson: modulo a prime, never divide. Multiply by the inverse instead.**

The **inverse** of `a` modulo the prime `M` is the number `a^(-1)` from 1 to `M - 1` with `a · a^(-1) mod M = 1`. It exists exactly when `a` is not a multiple of `M`. Fermat's little theorem gives it at once: `a^(M - 1) mod M = 1`, so `a · a^(M - 2) mod M = 1`, and **`a^(-1) = a^(M - 2) mod M`**, one fast power. For example, the inverse of 4 is `4^(M - 2) mod M = 250000002`, and indeed `4 · 250000002 = 1000000008 = M + 1`. Now `124 · 250000002 mod M = 31`, the right sum for `5^2`. On Example 3, `220703117 · 250000002 mod M = 305175781`, the true answer.

**A second wrong turn.** With the inverse in hand, a learner writes `term = (b^(e + 1) - 1) · (b - 1)^(M - 2)` with `b = p mod M` for every prime. On Example 2, for `p = 44000000309`, `b = 1`, so `b - 1 = 0`. 0 has no inverse, and `0^(M - 2)` is just 0. The term becomes 0, and then the whole sum is 0. **But this gives the wrong answer!** The closed form `(p^(e + 1) - 1) / (p - 1)` is true for the real `p`, where `p - 1 = 44000000308` is not 0. Only its remainder is 0. Go back to the series itself: every term `p^j` is `1^j = 1` modulo `M`, and there are `e + 1` terms. **Lesson: when the denominator is 0 modulo `M`, go back to the definition. Here the term is `(e + 1) mod M`.**

### Brute force

The plain way adds the series term by term:

```
cnt = 1, total = 1
for each prime (p, e):
    cnt = cnt * ((e + 1) mod M) mod M
    s = 0, power = 1
    repeat e + 1 times:
        s = (s + power) mod M
        power = power * (p mod M) mod M
    total = total * s mod M
print cnt, total
```

It is clearly correct: it adds exactly the `e + 1` powers of `p`, reduced at each step. It handles both special primes by itself: for `b = 0` the powers are `1, 0, 0, ...` and for `b = 1` they are all 1.

How slow is it? A prime with `e = 10^18` needs `10^18` additions. At about `10^9` simple steps per second that is about 30 years, for 1 prime, and there are up to `10^4` primes. Our largest tests have exponents near `10^18`, so the C++ version does not finish even the first prime. It is a fine checker for small exponents, and that is how we use it.

### Optimal

For each prime `(p, e)`, with `b = p mod M`:

- **The count factor:** `(e + 1) mod M`.
- **The sum factor:**
  - if `b = 1`: `(e + 1) mod M`, because each of the `e + 1` terms is 1;
  - else: `(b^(e + 1) - 1) · inverse(b - 1)`, with `inverse(a) = a^(M - 2) mod M`, and both `b^(e + 1) - 1` and `b - 1` made non-negative first.

Multiply the factors into `cnt` and `total`, taking the remainder after each multiplication.

What about `b = 0`, the prime `p = M`? The true series is `1 + M + M^2 + ...`, which is 1 modulo `M`. The formula gives `(0 - 1) · inverse(0 - 1) = (M - 1) · inverse(M - 1)`. `M - 1` is `-1`, its own inverse, so this is `(-1) · (-1) = 1`. Right, **as long as `b - 1` is written as `(b - 1 + M) % M`**. In C++ and Java, `(0 - 1) % M` is `-1`, not `M - 1`: the `%` operator keeps the sign. A fast power on `-1` returns `-1` or `1`, and the term can come out negative, which is never a valid remainder.

Let's walk Example 2. Prime `1000000007`, exponent 2: `cnt = 3`; `b = 0`, top `= (0 - 1 + M) % M = M - 1`, inverse of `M - 1` is `M - 1`, term `= (M - 1)(M - 1) mod M = 1`, `total = 1`. Prime `44000000309`, exponent 5: `cnt = 3 · 6 = 18`; `b = 1`, term `= 6`, `total = 6`. Output `18` and `6`.

And Example 3, `5^12`: `cnt = 13`; `b = 5`, `5^13 mod M = 220703118`, top `= 220703117`, inverse of 4 `= 250000002`, term `= 220703117 · 250000002 mod M = 305175781`. Output `13` and `305175781`, the true values.

**When a line prints 0.** Neither answer is ever 0 as a true number, but both can be 0 as remainders, and the tests check it. Take `2^1000000006`. The count is `1000000007 = M`, so line 1 is 0. Now take `2^1000000005`. The count is `M - 1`, the largest remainder. The sum is `(2^(M - 1) - 1) / (2 - 1)`, and by Fermat `2^(M - 1) mod M = 1`, so the sum is 0 modulo `M`. A solution that prints "at least 1" or that treats 0 as "no answer" fails here. 0 is just a remainder like any other.

**Why `a^(M - 2)` is the inverse, in 1 more way.** Take a nonzero remainder `a` and multiply it by every remainder `1, 2, ..., M - 1`. The results are all different (if `a · x` and `a · y` had the same remainder, `M` would divide `a · (x - y)`, which is impossible for a prime `M` and `0 < |x - y| < M`), so they are the same `M - 1` numbers in a new order. Multiplying all of them gives `a^(M - 1) · (M - 1)! ≡ (M - 1)!`, and `(M - 1)!` can be cancelled, because it is a product of numbers not divisible by `M`. That is Fermat's little theorem: `a^(M - 1) ≡ 1`. Split 1 factor off, `a · a^(M - 2) ≡ 1`, and `a^(M - 2)` is the inverse. The same argument shows why there is **no** inverse of 0: `0 · x` is 0 for every `x`.

> **Note:** The exponent `e + 1` is at most `10^18 + 1`, which fits in a signed 64-bit integer, so fast power can use it directly: about 60 squarings. You may also reduce it modulo `M - 1` when `b ≠ 0` (Fermat), but never modulo `M`. And the count factor `e + 1` **is** reduced modulo `M`: it is a number being multiplied, not an exponent.

**C++.**

```cpp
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

// for each prime (p, e):
cnt = cnt * ((e + 1) % MOD) % MOD;
long long b = p % MOD;
long long term;
if (b == 1) {
    term = (e + 1) % MOD;
} else {
    long long top = (power_mod(b, e + 1) - 1 + MOD) % MOD;
    long long inv = power_mod((b - 1 + MOD) % MOD, MOD - 2);
    term = top * inv % MOD;
}
total = total * term % MOD;
```

`p` and `e` are read as `long long`. Every multiplication has both factors below `M`: `cnt` and `(e + 1) % MOD`, `result` and `base` inside `power_mod`, `top` and `inv`, `total` and `term`. So every product is below about `1.000000014 · 10^18` and fits. The `+ MOD` in `top` matters too: `power_mod(b, e + 1)` can be 0 (when `b = 0`), and `0 - 1` must become `M - 1`, not `-1`.

**Java.**

```java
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

// for each prime (p, e):
cnt = cnt * ((e + 1) % MOD) % MOD;
long b = p % MOD;
long term;
if (b == 1) {
    term = (e + 1) % MOD;
} else {
    long top = (powerMod(b, e + 1) - 1 + MOD) % MOD;
    long inv = powerMod((b - 1 + MOD) % MOD, MOD - 2);
    term = top * inv % MOD;
}
total = total * term % MOD;
```

Java's `long` is 64-bit, and the same bound holds. Java's `%` also keeps the sign of the left side, so the `+ MOD` is needed in both places. (`Math.floorMod(b - 1, MOD)` would also work.) An overflow in Java does not crash; it wraps silently. That is why `(e + 1) % MOD` comes before the multiplication, not after.

**Why is it correct?** The count: a divisor is a choice of `j` from `0..e` for each prime, independently, so there are `(e1 + 1) · ... · (em + 1)` divisors, and remainders can be taken factor by factor. The sum: expanding the product `(1 + p1 + ... + p1^e1) · ... · (1 + pm + ... + pm^em)` gives every product `p1^j1 · ... · pm^jm` exactly once, which is every divisor exactly once. Each factor is a geometric series. For `b ≠ 1`, `(b - 1) · (1 + b + ... + b^e) = b^(e + 1) - 1` holds modulo `M`, and `b - 1` is not 0 modulo `M`, so it has an inverse, and multiplying both sides by it gives the series. For `b = 1` every term is 1.

**Complexity boxes.** The brute force is O(e1 + ... + em), up to `10^22` steps. What could be better? O(1) per prime is not possible for the sum, because `b^(e + 1)` needs a power, but O(log e) is: 1 fast power for `b^(e + 1)` (about 60 steps) and 1 for the inverse (about 30 steps). That is O(m · (log e + log M)) in all, about `10^4 · 90 ≈ 10^6` multiplications. We must read `2m` numbers anyway, so this is as good as it gets up to a constant.

**Another way, without an inverse.** The series `S(e) = 1 + b + ... + b^e` can also be split in halves. For odd `e`, `S(e) = (1 + b^((e + 1) / 2)) · S((e - 1) / 2)`, and for even `e`, `S(e) = 1 + b · S(e - 1)`. That gives O(log e) steps with only `+` and `·`, works for any modulus (prime or not), and needs no special case for `b = 1`. It is a good tool to know. Here the inverse is shorter, and it is the lesson of this chapter.

## Writing The Solution

If the 2 special primes are clear, the code is short. Sanity checks first:

- Are `p` and `e` read into 64-bit variables?
- Is `p` reduced to `b = p mod M` before any multiplication?
- Is `e + 1` reduced modulo `M` before it is multiplied into `cnt`?
- Is the case `b = 1` handled before the inverse is used?
- Are `b - 1` and `b^(e + 1) - 1` made non-negative with `+ MOD`?
- Is the inverse `a^(M - 2)` computed with fast power, and the fast power named something other than `pow`?
- Do `cnt` and `total` start at 1, not 0?
- Is `MOD` the integer `1000000007`, not `1e9 + 7`?

**About the input size.** The largest tests have `10^4` lines of 2 numbers with up to 19 digits each, about 390 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is just 2 lines.

**Test it against the brute force.** A small script that makes random factorizations with exponents up to 30, and sometimes includes the primes `1000000007` and `44000000309`, runs the fast solution and the brute force, and compares. It finds the missing `b = 1` case and the negative `b - 1` at once, as soon as 1 of those primes appears. To catch `cnt · (e + 1)` without the reduction you need big exponents, which the brute force cannot run, so the hidden tests have a few of those with known answers.

[[code-tabs]]

The C++, Java and C versions are the same program: read `m`, then for each prime update `cnt` with `(e + 1) % MOD` and `total` with the sum factor. The Python version uses the built-in `pow(b, e + 1, MOD)` and `pow(a, MOD - 2, MOD)`, the same fast power written in C. Python's `%` always gives a non-negative result, so `(b - 1) % MOD` is already safe there, but the `b = 1` case is still needed. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, so the JavaScript version reads `p` and `e` as `BigInt` and does the whole computation with `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. For each prime we watch the count grow by `e + 1`, and the sum grow by the geometric series of that prime.

[[visual:divisor-products-dry-run]]

The count grows 4, 8, 24, 48 and the sum grows 15, 60, 1860, 14880, exactly as in the hand run.

**Time complexity:** O(log e) for `b^(e + 1)` and O(log M) for the inverse, per prime, so O(m · (log e + log M)) in all: about `10^6` multiplications for `10^4` primes, against up to `10^22` additions for the brute force.

**Space complexity:** O(1): 2 running products and a few numbers per prime.

Interesting observations:

- **Divisor problems become product problems.** Once you have the factorization, the count and the sum split into 1 factor per prime.
- **Division modulo a prime is multiplication by an inverse.** `a^(M - 2)` is the inverse of any `a` that is not a multiple of `M`.
- **A formula can be fine for the real numbers and still fail for their remainders.** `(p^(e + 1) - 1) / (p - 1)` is always fine for a prime `p`, but modulo `M` the denominator is 0 when `p mod M = 1`.
- **The same number can be an exponent or a factor.** `e + 1` is a factor of the count (reduce it modulo `M`) and an exponent of `b` (keep it, or reduce it modulo `M - 1`).
- **`%` in C++ and Java keeps the sign.** `-1 % M` is `-1`. Add `M` before taking the remainder whenever the left side can be negative.

How we tested it:

- The brute force, adding the powers one by one, checked every test with exponents up to 1000.
- The prime `1000000007` (`b = 0`) catches a negative `b - 1`.
- Primes like `44000000309` and `96000000673` (`b = 1`) catch dividing by 0.
- The 3 largest primes below `10^18` check that `p` is reduced first.
- `2^30`, with the sum `2^31 - 1`, checks 64-bit arithmetic.
- Exponents of `10^18`, and `e = 1000000006` (count 0) and `e = 1000000005` (sum 0 for `p = 2`, by Fermat), check the reductions and the remainder 0.
- `10^4` primes with exponents near `10^18` catch adding the series term by term.

Common mistakes:

- Dividing by `p - 1` after taking remainders.
- Forgetting the case `p mod M = 1`.
- `(b - 1) % M` without `+ M`, so the inverse of `-1` is computed.
- `cnt * (e + 1)` before reducing `e + 1`.
- Multiplying `p` before reducing it.
- Starting `cnt` or `total` at 0.

Related problems in this chapter: `geometric-sum-mod` (the same series `1 + r + ... + r^n` with the same 2 special cases), `ncr-mod-prime-queries` (inverses again, for factorials) and `fair-share-fraction-mod` (a fraction `P / Q` printed as `P · Q^(-1)`).

Interview follow-ups:

- **What if `N` is given as a plain number up to `10^12`?** Factorize it by trial division up to `sqrt(N) = 10^6`, then use the same formulas.
- **What if the modulus is not prime, say `10^9`?** Then some `p - 1` has no inverse even when it is not 0. Use the halving formula for `S(e)`, which needs only `+` and `·`.
- **What if you need the product of all divisors?** Divisors pair up as `d` and `N / d`, so the product is `N` to the power (count / 2). That count is now an exponent, so it lives modulo `M - 1`, not modulo `M`, and halving it needs care when the count is odd.
- **What if only the divisors that are perfect squares are wanted?** Each prime then picks an even `j` from `0..e`: `floor(e / 2) + 1` choices, and the sum is a geometric series in `p^2`.
- **What if many questions ask about different subsets of the primes?** Keep the factors per prime, and use prefix products with inverses, like in `stretch-product-queries-mod`.

**Revision card:** count = product of `(e + 1) mod M`; sum = product of `(b^(e + 1) - 1) · (b - 1)^(M - 2)` with `b = p mod M`; `b = 1` gives `(e + 1) mod M`; keep `b - 1` non-negative; reduce `p` and `e + 1` before multiplying; O(m · log e).

**Modulo a prime, never divide: multiply by the inverse `a^(M - 2)`, and when `a` is 0 modulo `M`, go back to what the formula was counting.**
