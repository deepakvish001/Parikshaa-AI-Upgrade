## Problem

**For each question `(r, n)` with `r, n ≤ 10^18`, print `S = 1 + r + r^2 + ... + r^n` mod `1000000007`. Here `r^0 = 1`, also for `r = 0`.**

```
Input:
3
2 3
1 4
10 2

Output:
15
5
111
```

`1 + 2 + 4 + 8 = 15`. With `r = 1` every term is 1 and there are 5 terms, so the sum is 5. `1 + 10 + 100 = 111`.

## Understand The Problem

Let's not jump to code. This sum has a famous name, the **geometric series**, and a famous formula. But the formula has a division in it, and division is exactly what modular arithmetic does not allow. So we will go slowly and look at each piece.

First, what is being added? The terms are `r^0, r^1, ..., r^n`. That is **`n + 1` terms**, not `n`. The first term is always `r^0 = 1`. For `n = 0` the sum is just 1; for `n = 3` it is `1 + r + r^2 + r^3`.

In the story, Kamla starts with 1 packet in season 0, and every packet turns into `r` packets in the next season. So season `i` has `r^i` packets, and `S` counts all packets from season 0 to season `n`.

How big is `S` really? Already for `r = 2` and `n = 62` it is `2^63 - 1`, the largest signed 64-bit value. For `r = 10^18` and `n = 1`, `S = 10^18 + 1`; for `n = 2` it has 37 digits. With `n = 10^18` the true sum has about `3 · 10^17` digits even for `r = 2`, far more than any computer can store. So the true `S` is never computed; only its remainder is, and every step of the computation must stay a remainder.

Details that decide the output:

- **`n` can be `10^18`.** There are up to `10^18 + 1` terms. We cannot add them one by one.
- **`r` can be `10^18`.** It is bigger than the modulus `1000000007`, so it must be reduced before it is multiplied with anything.
- **`r` can be 0 or 1.** `r = 0` gives `1 + 0 + ... + 0 = 1`. `r = 1` gives `1 + 1 + ... + 1 = n + 1`.
- **`r` can also behave like 0 or 1 without being 0 or 1.** `r = 1000000008` leaves the remainder 1, and `r = 1000000007` leaves 0. Mod `M` they act exactly like 1 and 0.
- **The answer is a remainder** from 0 to `1000000006`, never negative.

The shape of the solution, before we know it:

```
read q -> for each (r, n): reduce r -> S = closed formula mod M (with a division done safely) -> print
```

> **Note:** When a sum has a closed formula, check the formula for the special values of its parameters before you trust it. Here the formula divides by `r - 1`, so `r = 1` must be looked at on its own, and mod `M` that means every `r` with `r mod M = 1`.

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How big is `r`? **From 0 to 10^18.** It fits in a 64-bit integer, but `r · r` does not.
- How big is `n`? **From 0 to 10^18.** `n + 1` still fits in 64 bits.
- Is `0^0` defined? **Yes, it is 1.** So `r = 0, n = 0` gives 1.

### Questions about the output

- Is there always an answer? **Yes,** 1 line per question.
- What range? **From 0 to `1000000006`.**
- Can the remainder be 0? **Yes,** for example when `r ≡ 1` and `n + 1` is a multiple of `M`.

Short questions, and every answer lands in the code: the reduction of `r`, the 2 special values, the 64-bit `n + 1`, and the non-negative result.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

**Example 1:** `r = 2, n = 3` → `15`.

**Why this example?** It is the classic doubling: 1, 2, 4, 8. The sum `15` is 1 less than the next power, `16`. That is a pattern worth noticing.

**Example 2:** `r = 10, n = 2` → `111`.

**Why this example?** In base 10 the sum is written as `n + 1` ones. And `111 = 999 / 9 = (10^3 - 1) / (10 - 1)`. The division is exact here, but `9` is not a power of 2, so this example will test how we divide.

**Example 3:** `r = 1, n = 4` → `5`, and `r = 1000000008, n = 5` → `6`.

**Why this example?** `r = 1` is the case the formula cannot handle, because it divides by `r - 1 = 0`. And `1000000008` looks harmless, but mod `1000000007` it is 1, so it falls into the same trap without showing it.

Let's start from index 0 on Example 1 and add the terms one by one, keeping a running term and a running total:

- term `1`, total `1`
- term `1 · 2 = 2`, total `3`
- term `2 · 2 = 4`, total `7`
- term `4 · 2 = 8`, total `15`

And Example 2:

- term `1`, total `1`
- term `10`, total `11`
- term `100`, total `111`

The totals `1, 3, 7, 15` are each 1 less than a power of 2, and `1, 11, 111` are each a power of 10 minus 1, divided by 9. That suggests the formula.

Observations:

- **There are `n + 1` terms,** and each one is the previous times `r`.
- **The sum looks like `(r^(n+1) - 1) / (r - 1)`:** `(16 - 1) / 1 = 15`, `(1000 - 1) / 9 = 111`.
- **`r^(n+1)` with `n = 10^18` needs fast power.**
- **The formula divides,** and we will need a way to divide mod `M`.
- **`r = 1` breaks the formula,** because it would divide by 0.

### Brute force

The running term and total, mod `M`:

```
rm = r % M
total = 0, term = 1
repeat n + 1 times:
    total = (total + term) % M
    term = term * rm % M
print total
```

It is correct for every `r`, including 0 and 1, and it never overflows: `term` and `rm` are below `M`, so `term · rm` is below `M^2 < 2^60`, and `total + term` is below `2M`. It is exactly how we added by hand.

How slow is it? It does `n + 1` rounds per question. With `n = 10^18` that is about `10^18` rounds for 1 question. At about `10^9` simple steps a second, 1 question would need about 30 years, and there are up to `10^4` questions. Our tests include many questions with `n` near `10^18`, so this program has no chance; even a single such question is about `10^9` times over the 1 second limit. It is fine up to `n` of a few million in total, and it is the method our checker uses for small `n`.

### Optimal

**Step 1: the closed formula.** Write the sum and the sum times `r` one above the other:

```
S     = 1 + r + r^2 + ... + r^n
r · S =     r + r^2 + ... + r^n + r^(n+1)
```

Subtract the first line from the second. Every term from `r` to `r^n` appears in both lines and cancels. What is left is `r^(n+1)` from the second line and `-1` from the first:

```
r · S - S = r^(n+1) - 1
(r - 1) · S = r^(n+1) - 1
S = (r^(n+1) - 1) / (r - 1)          when r ≠ 1
```

Check it: `r = 2, n = 3` gives `(16 - 1) / 1 = 15`. `r = 10, n = 2` gives `(1000 - 1) / 9 = 111`. Both match the hand runs. With `r = 0` it gives `(0 - 1) / (-1) = 1`, also right.

The power `r^(n+1)` we know how to compute: fast power, about 60 rounds for `n + 1 ≤ 10^18 + 1`.

**Step 2: why we cannot just divide.** We do not have `r^(n+1) - 1` itself, only its remainder mod `M`. Can we divide the remainder? Try it with a small modulus, `M = 7`, on Example 2. The true numerator is `999`, and `999 mod 7 = 5`. The denominator is `9`, and `9 mod 7 = 2`. Is the answer `5 / 2`? That is not even an integer. And the true answer `111 mod 7 = 6`. **Division does not pass through remainders the way `+`, `-` and `·` do.** If you divide the remainders with integer division in C++ or Java, you get `5 / 2 = 2`, a wrong number, with no warning.

**Step 3: divide by multiplying with an inverse.** Mod `M`, "dividing by `b`" means "multiplying by a number `x` with `b · x ≡ 1 (mod M)`". Such an `x` is the **modular inverse** of `b`. In ordinary numbers, the inverse of 9 is `1/9`; mod `M` it is a whole number between 1 and `M - 1`.

For `M = 7`, the inverse of `2` is `4`, because `2 · 4 = 8 ≡ 1 (mod 7)`. So `5 / 2` mod 7 is `5 · 4 = 20 ≡ 6`. And `111 mod 7` is 6 too. It works.

Why does it work? Because `999 = 9 · 111`, and mod 7 that reads `5 ≡ 2 · 6`. Multiplying both sides by 4, the inverse of 2, gives `5 · 4 ≡ 2 · 4 · 6 ≡ 1 · 6`. The inverse cancels the factor 2 the way `1/2` cancels it in ordinary numbers. So multiplying by the inverse gives the remainder of the true quotient, whenever the true division is exact, and in our formula it always is: `r - 1` divides `r^(n+1) - 1` exactly.

How do we find the inverse for `M = 1000000007`? Because `M` is **prime**, **Fermat's little theorem** says: for every `b` that is not a multiple of `M`,

```
b^(M - 1) ≡ 1 (mod M)
```

Split off 1 factor: `b · b^(M - 2) ≡ 1`. So `b^(M - 2)` is the inverse of `b`. It is just 1 more fast power, with exponent `M - 2 = 1000000005`, about 30 rounds.

Check it on `M = 7`: the inverse of 2 should be `2^5 = 32`, and `32 mod 7 = 4`, the same 4 we found by trying. Why is the theorem true? A short glimpse: multiply each of the numbers `1, 2, ..., M - 1` by `b`. Because `M` is prime and `b` is not a multiple of it, no 2 of the products leave the same remainder, so the products are the same numbers `1, 2, ..., M - 1` in another order. Multiply all of them together: `b^(M - 1) · (M - 1)! ≡ (M - 1)!`, and `(M - 1)!` is not a multiple of `M`, so it cancels and leaves `b^(M - 1) ≡ 1`. The full proof comes in a later stage.

For Example 2, `b = 9`, and `9^(M - 2) mod M = 111111112`. Check: `9 · 111111112 = 1000000008 = M + 1 ≡ 1`. Then

```
S = 999 · 111111112 mod M = 111
```

the true answer, because 111 is below `M`.

So the plan is:

```
rm  = r % M
pw  = rm^(n+1) mod M                     (fast power)
inv = (rm - 1)^(M - 2) mod M             (fast power, Fermat)
S   = (pw - 1 + M) % M * inv % M
```

**Step 4: the case `r ≡ 1 (mod M)`.** Fermat's theorem needs `b` not to be a multiple of `M`. Here `b = rm - 1`, and it is a multiple of `M` exactly when `rm = 1`. Then `b ≡ 0`, and 0 has no inverse: `0 · x = 0` for every `x`, never 1. What does the code do if we forget? `0^(M - 2) = 0`, so the "inverse" is 0, and the program prints 0 for every `r ≡ 1`, quietly.

But in this case we do not need the formula at all. If `rm = 1`, then every term `r^i ≡ 1^i = 1`, and there are `n + 1` of them, so

```
S ≡ n + 1 (mod M)
```

`n + 1` can be `10^18 + 1`, far above `M`, so we print `(n + 1) % M`. For `n = 10^18` that is `50`. For `r = 1000000008, n = 5`, it is `6`, matching Example 3.

**Step 5: the case `r ≡ 0 (mod M)`.** Then `pw = 0` for every `n ≥ 0` (`n + 1 ≥ 1`), so `pw - 1 = -1`. In C++ and Java, `-1 % M` is `-1`, and `(-1) · inv % M` is negative. The `+ M` in `(pw - 1 + M) % M` turns it into `M - 1`. And `rm - 1 = -1`; we write `rm - 1 + M` to hand fast power a non-negative base, `M - 1`, whose inverse is `M - 1` itself (because `(-1) · (-1) = 1`). So `S = (M - 1) · (M - 1) mod M = 1`, which is right: `1 + 0 + 0 + ... = 1`.

One more value is worth a look: `r = 1000000006`, which is `-1` mod `M`. The terms then alternate `1, -1, 1, -1, ...`, so `S` is 1 when `n` is even and 0 when `n` is odd. The formula agrees: for odd `n`, `pw = (-1)^(n+1) = 1`, and the numerator `1 - 1` is 0; for even `n`, `pw = -1`, the numerator is `-2`, the denominator is `-2`, and `(-2) · (-2)^(-1) = 1`. Values like `M - 1` are good tests, because their powers are easy to predict by hand while the code sees only large numbers.

Let's walk the 3 questions of Example 1 through the plan, with `M = 1000000007`:

- `r = 2, n = 3`: `rm = 2`, not 1. `pw = 2^4 = 16`. `inv = 1^(M - 2) = 1`. `S = 15 · 1 = 15`.
- `r = 1, n = 4`: `rm = 1`, the special case. `S = (4 + 1) % M = 5`.
- `r = 10, n = 2`: `rm = 10`. `pw = 10^3 = 1000`. `inv = 9^(M - 2) = 111111112`. `S = 999 · 111111112 mod M = 111`.

**Why can nothing overflow?** `rm` is reduced first, so it is below `M < 2^30`. Inside fast power, the result and the base are always remainders, below `M`, so every product is below `M^2 < 2^60`, inside a signed 64-bit integer (up to about `9.22 · 10^18`). `pw - 1 + M` is below `2M`. The final product `((pw - 1 + M) % M) · inv` is again 2 remainders, below `2^60`. `n + 1 ≤ 10^18 + 1` fits in 64 bits. The 1 thing that would overflow is an unreduced `r`: with `r = 10^18`, the first square inside fast power would be `10^36`. That is why the reduction comes before everything.

**Why is it correct?** If `rm ≠ 1`, then `(rm - 1) · S ≡ rm^(n+1) - 1 (mod M)` by the subtraction trick, done with remainders, which `+`, `-` and `·` allow. Multiplying both sides by the inverse of `rm - 1`, which exists because `rm - 1` is not a multiple of the prime `M`, gives `S ≡ (rm^(n+1) - 1) · (rm - 1)^(M - 2)`. If `rm = 1`, every term is 1 mod `M` and there are `n + 1` terms.

**How fast is it?** Each question does 2 fast powers: about 60 rounds for `rm^(n+1)` and about 30 for the inverse. For `10^4` questions that is about `9 · 10^5` rounds.

There is also a way **without any division**, by divide and conquer. Let `F(m) = 1 + r + ... + r^(m-1)`, the sum of the first `m` terms. Then `F(2k) = F(k) · (1 + r^k)`, because the second half of the terms is the first half times `r^k`. And `F(2k + 1) = F(2k) + r^(2k)`. Carrying `r^m` along with `F(m)`, this halves `m` at each step, so it also takes about 60 steps. On Example 1, `r = 2` and `m = n + 1 = 4`: `F(1) = 1`, then `F(2) = F(1) · (1 + 2^1) = 3`, then `F(4) = F(2) · (1 + 2^2) = 3 · 5 = 15`. The same 15, and not a single division. It works for any modulus, prime or not, and it needs no special case for `r ≡ 1`. Our checker uses it to test the formula. The formula with the inverse is what this chapter teaches, because the inverse is the tool you will need again and again.

Now the tempting wrong turns.

The first is the special case on the raw `r`: `if (r == 1)`. On Example 1 it works. **But this gives the wrong answer!** For `r = 1000000008`, the test `r == 1` is false, so the code goes to the formula, computes the inverse of `rm - 1 = 0`, gets 0, and prints 0 instead of 6. The lesson: **reduce first, then test.** Every special case of a modular formula is a special case of the remainder, not of the input.

The second is forgetting `+ M` after `pw - 1`. Most tests pass, because `pw` is rarely 0. But for `r = 1000000007`, `pw = 0`, `pw - 1 = -1`, and Java prints `-1000000006`, or some other negative number, instead of 1. The lesson: a subtraction mod `M` can always go below 0, so it always gets its `+ M`.

The third is an off-by-one in the exponent: `rm^n` instead of `rm^(n+1)`. The formula `(r^n - 1) / (r - 1)` is the sum of `n` terms, `1 + ... + r^(n-1)`. On Example 1 it prints 7 instead of 15. Checking the formula on `n = 0` catches it at once: the sum must be 1, and `(r^0 - 1) / (r - 1) = 0`.

The fourth is printing `n + 1` without `% M` in the special case. It looks fine on small tests, and then prints `1000000000000000001` for `r = 1, n = 10^18`. The answer must be a remainder.

The fifth is dividing the remainders directly, `(pw - 1) / (rm - 1)`, as in Step 2. It happens to be right when the division of the true numbers is exact and nothing was reduced, which is why small tests can hide it.

> **Note:** The inverse `b^(M - 2)` works only when `M` is prime and `b` is not a multiple of `M`. Both conditions must be checked every time you use it: here `M = 1000000007` is prime, and the case `b ≡ 0` is exactly `r ≡ 1`, handled before the formula.

**C++: 2 fast powers and the special case.**

```cpp
const long long MOD = 1000000007;
long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// for each question (r, n):
long long rm = r % MOD, ans;
if (rm == 1) {
    ans = (n + 1) % MOD;
} else {
    long long pw = power_mod(rm, n + 1);
    long long inv = power_mod(rm - 1 + MOD, MOD - 2);
    ans = (pw - 1 + MOD) % MOD * inv % MOD;
}
```

`rm - 1 + MOD` keeps the base of the inverse non-negative when `rm = 0`. The function is called `power_mod`, not `pow`, so that it does not clash with `std::pow`.

**Java: the same with `long`.**

```java
static final long MOD = 1000000007L;
static long powerMod(long base, long e) {
    long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e % 2 == 1) result = result * base % MOD;
        base = base * base % MOD;
        e /= 2;
    }
    return result;
}
// for each question (r, n):
long rm = r % MOD, ans;
if (rm == 1) {
    ans = (n + 1) % MOD;
} else {
    long pw = powerMod(rm, n + 1);
    long inv = powerMod(rm - 1 + MOD, MOD - 2);
    ans = (pw - 1 + MOD) % MOD * inv % MOD;
}
```

`r` and `n` are read with `in.nextLong()`, since both go up to `10^18`.

## Writing The Solution

Sanity checks before the code:

- Is `r` reduced mod `M` before the special case and before any multiplication?
- Is the special case `rm == 1`, not `r == 1`?
- Is the special answer `(n + 1) % M`?
- Is the exponent `n + 1`, not `n`?
- Is the inverse `(rm - 1 + M)^(M - 2)`, with a non-negative base?
- Is the numerator `(pw - 1 + M) % M`?
- Is every product a product of 2 values below `M`?

[[code-tabs]]

All 5 programs follow the same plan: reduce `r`, handle `rm = 1`, then 2 fast powers and 1 product. C++, Java and C use 64-bit integers, and every product stays below `2^60`. JavaScript numbers are exact only up to `2^53`, and `r`, `n` and the products all pass that, so the JavaScript program uses `BigInt`. In Python, `pow(b, M - 2, M)` would give the inverse in 1 call, and `pow(b, -1, M)` too, but the reference writes the loop, the same as in the other languages.

The input has up to `10^4` lines of 2 numbers with up to 19 digits each, about 400 KB. That is small, but reading it with `Scanner` in Java would still be slow, so the Java program uses the `In` reader, and the C++ program turns off the sync with C streams. Each answer goes into 1 output buffer that is printed once at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch each question take its path: the formula for `r = 2` and `r = 10`, the shortcut for `r = 1`.

[[visual:seed-dry-run]]

For `r = 2`, the inverse of `r - 1 = 1` is 1, and the formula gives 15. For `r = 1`, the code never touches the formula and prints `n + 1 = 5`. For `r = 10`, the inverse of 9 is `111111112`, and `999 · 111111112` leaves 111.

**Time complexity:** O(log n + log M) per question, about 90 rounds of fast power, so O(q · (log n + log M)) in total: about `9 · 10^5` rounds for `10^4` questions. The brute force is O(n) per question, up to `10^18`.

**Space complexity:** O(1) per question.

Interesting observations:

- **Shift and subtract.** `r · S - S` cancels all the middle terms, the same trick that sums any geometric series.
- **Division mod a prime is multiplication by an inverse,** and Fermat gives the inverse as 1 more fast power.
- **The inverse of 0 does not exist,** and Fermat does not warn you: it returns 0. Special cases must be caught before the formula.
- **Special cases live in the remainder.** `r = 1000000008` is the case `r = 1` in disguise.
- **A formula is checked at `n = 0`.** The sum must be 1.

How we tested it:

- Small `n` were checked by adding the terms one by one, and large `n` by divide and conquer, which needs no inverse at all.
- Tests with `r = 1 + k · M` catch a special case tested on the raw `r`, and with `n + 1 ≥ M` they catch an unreduced `n + 1`.
- Tests with `r = k · M` make `r^(n+1) - 1` equal to `-1` and catch a missing `+ M`.
- Tests with `r ≡ -1` give sums that alternate between 0 and 1.
- Tests with `n = 0` and small `r` catch the off-by-one exponent.
- Tests with `n` near `10^18` make adding the terms run out of time.

Common mistakes:

- Adding the terms one by one.
- Dividing remainders with `/`.
- Testing `r == 1` before reducing `r`.
- Printing `n + 1` without `% M`.
- Forgetting `+ M` after `pw - 1`.
- Using `r^n` instead of `r^(n+1)`.
- Squaring an unreduced `r` and overflowing.

Related problems in this chapter: `sum-of-squares-mod` (another closed formula with a division, by 6), `vowel-passwords-count` (2 fast powers and a subtraction with `+ M`), `divisor-sum-from-factorization` (the divisor sum is a product of geometric series like this one, with the same special case `p ≡ 1`), and `last-digits-of-power` (fast power itself, mod `10^k`).

Interview follow-ups:

- **What if the modulus is not prime, say `10^9`?** Then Fermat's inverse does not work, and `r - 1` may share a factor with the modulus and have no inverse at all. Use the divide-and-conquer sum, which needs only `+` and `·`.
- **What if you need `a + a·r + ... + a·r^n`?** Multiply `S` by `a mod M`. 1 more product of 2 remainders.
- **What if the series starts at `r^k` instead of `r^0`?** `r^k + ... + r^n = r^k · S(n - k)`, 1 more fast power.
- **Is there another way to find the inverse?** Yes, the extended Euclidean algorithm finds it in about as many steps, and it works for any modulus that shares no factor with `b`, prime or not. It comes in a later stage; for a prime modulus, Fermat is the shortest code.
- **What if there are `10^6` questions with the same `r`?** The inverse of `r - 1` is the same for all of them; compute it once.
- **What if you need `1 + 2r + 3r^2 + ... + (n+1)r^n`?** Differentiate the formula, or use a 3×3 matrix power, the tool this chapter uses for linear recurrences.

**Revision card:** reduce `r` first; if `r % M == 1`, the answer is `(n + 1) % M`; otherwise `S = (r^(n+1) - 1 + M) % M · (r - 1)^(M - 2) % M`; every product of 2 remainders is below `2^60`; check `n = 0` gives 1.

**Turn the long sum into 1 subtraction by shifting it, turn the division into a multiplication by Fermat's inverse, and catch the 1 value of `r` where the inverse does not exist before the formula ever sees it.**
