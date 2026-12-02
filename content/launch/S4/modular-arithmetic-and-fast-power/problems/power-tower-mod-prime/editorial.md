## Problem

**For each query `(a, b, c)`, print `a^(b^c) mod 1000000007`. The power `b^c` is worked out first, and then `a` is raised to it. Here `a ≤ 10^18`, `b, c ≤ 10^9`, and `0^0 = 1`.**

```
Input:
4
2 3 2
2 10 10
1000000007 4 3
7 0 5

Output:
512
291251492
0
1
```

In the story, `b^c` is the number of cells on Kavya's canvas and `a` is the number of colours, so `a^(b^c)` counts the designs. The first query has `3^2 = 9` cells and 2 colours: `2^9 = 512` designs. The second has `10^10` cells, far too many to write the exponent out by hand, yet the answer is still 1 number below 1000000007. The third has a number of colours that is 0 modulo 1000000007, and the fourth has `0^5 = 0` cells: the empty canvas, which is 1 design.

## Understand The Problem

Let's not jump to code. The problem looks like "just call fast power", but it hides **2 powers stacked on each other**, and the stacking is where every mistake comes from.

Let's read `a^(b^c)` slowly. It is a **power tower**: first compute `E = b^c`, then compute `a^E`. It is **not** `(a^b)^c`. That would be `a^(b · c)`, and `b · c` is much smaller than `b^c`. For `a = 2, b = 3, c = 2`:

- `a^(b^c) = 2^(3^2) = 2^9 = 512`. This is what we want.
- `(a^b)^c = (2^3)^2 = 8^2 = 64 = 2^6`. This is a different number.

So the question is: **how do we raise `a` to a power `E` that we cannot even write down?** With `b = 10^9` and `c = 10^9`, `E = b^c` has `9 · 10^9` decimal digits. No computer stores that. We must find the answer without ever building `E`.

> **Note:** In an interview, say out loud how you read a tower before you start. Write `a^(b^c)` with brackets and ask "is the top power done first?". Interviewers like to see that you check the order of operations, because `(a^b)^c` is the most common misreading.

The shape of the solution, before we know it:

```
read q -> for each (a, b, c): reduce a, find a small stand-in for b^c, 1 fast power -> print q lines
```

### Questions about the input

- How many queries? **From 1 to 2 · 10^4.**
- How big is `a`? **Up to 10^18.** That fits in a 64-bit integer (`long long` holds up to about `9.22 · 10^18`), but it is bigger than the modulus, so it must be **reduced first**: `a mod 1000000007`.
- Can `a` be a multiple of 1000000007? **Yes.** `a = 0`, `a = 1000000007` and `a = 2000000014` are all 0 modulo 1000000007. This case needs its own rule, as we will see.
- How big are `b` and `c`? **From 0 to 10^9.** Both can be 0.
- What is `0^0`? **1, by the statement.** So `b = 0, c = 0` gives `b^c = 1`, and `a = 0` with exponent 0 also gives 1.

### Questions about the output

- How many lines? **1 per query.**
- What range? **0 to 1000000006**, because every answer is taken modulo 1000000007.
- When is the answer 0? Only when `a` is a multiple of 1000000007 and `b^c ≥ 1`. A number that is not a multiple of a prime never has a power that is a multiple of it.
- When is the answer 1 for sure? When `b^c = 0`, which happens exactly when `b = 0` and `c ≥ 1`. Then any `a`, even 0, gives `a^0 = 1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few queries by hand.

**Example 1:** `2 3 2` → `512`.

**Why this example?** It is small enough to check with pencil and paper: `3^2 = 9` and `2^9 = 512`. It also shows the difference from `(2^3)^2 = 64` at once. Any idea we find must give 512 here.

**Example 2:** `7 0 5` → `1`, and `5 0 0` → `5`.

**Why this example?** It pins down the zero rules. `0^5 = 0`, so the first query is `7^0 = 1`. But `0^0 = 1`, so the second is `5^1 = 5`. A solution that treats "b = 0" as one case without looking at `c` gets one of them wrong.

**Example 3:** `1000000007 4 3` → `0`, and `1000000007 0 1` → `1`.

**Why this example?** The base is 0 modulo 1000000007. With `4^3 = 64` cells, 0 colours give 0 designs. With `0^1 = 0` cells, there is 1 design, the empty one. This is exactly the case where the clever shortcut below breaks, so it must be handled on its own.

### The pattern hiding in powers

Let's go back to basics with a small prime, 7, so we can see everything. Take powers of 3 modulo 7, starting from the exponent 0:

| k | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| 3^k mod 7 | 1 | 3 | 2 | 6 | 4 | 5 | 1 | 3 | 2 |

At `k = 6` the value is back to 1, and from there the row repeats: `3^7 = 3^1`, `3^8 = 3^2`. The cycle length is 6, which is `7 − 1`. This is not luck. **Fermat's little theorem** says: if `p` is prime and `a` is not a multiple of `p`, then

```
a^(p − 1) mod p = 1
```

So the powers of `a` repeat every `p − 1` steps (the true cycle can be shorter, a divisor of `p − 1`, but `p − 1` always works). Our modulus 1000000007 is prime, so for every `a` that is not a multiple of it, `a^1000000006 mod 1000000007 = 1`.

Why does that let us shrink the exponent? Write the huge exponent as `E = k · (p − 1) + r`, where `r = E mod (p − 1)`. Then

```
a^E = (a^(p − 1))^k · a^r ≡ 1^k · a^r = a^r   (mod p)
```

**So `a^E mod p = a^(E mod (p − 1)) mod p`.** And `E mod (p − 1) = b^c mod (p − 1)` is something we *can* compute: it is an ordinary fast power with modulus `p − 1 = 1000000006`.

Check it on the 7 table: `3^(2^3) = 3^8`. The exponent `8 mod 6 = 2`, and `3^2 mod 7 = 2`. The table says `3^8 mod 7 = 2`. It matches. (And by direct work, `3^8 = 6561 = 7 · 937 + 2`.)

**A wrong turn first.** Since every number in this chapter is reduced modulo 1000000007, the hand wants to reduce the exponent modulo 1000000007 too. On the 7 table that means `8 mod 7 = 1`, and `3^1 = 3`. **But this gives the wrong answer!** The true value is 2. The modulus for the exponent is the length of the cycle, `p − 1`, not `p`. **Lesson: numbers that get multiplied are reduced mod `p`; numbers that count how many times we multiply (exponents) are reduced mod `p − 1`, and only when Fermat applies.**

**A second wrong turn.** "Fermat applies to everything, so let's always use `a^(b^c mod (p − 1))`." Try `a = 1000000007, b = 0, c = 1`. Then `b^c = 0`, and the true answer is `a^0 = 1`. The shortcut also gives exponent 0 and `1`, so far fine. Now imagine a case where the true exponent is a positive multiple of `p − 1`, so the reduced exponent is 0 but the true one is not. For `a ≡ 0` the true answer is `0^(positive) = 0`, but the shortcut says `0^0 = 1`. **But this gives the wrong answer!** Fermat needs `a` not divisible by `p`, and the reason is visible here: the powers of 0 never come back to 1. **Lesson: when `a mod p = 0`, do not touch the exponent; decide directly. The answer is 1 if the exponent is 0 and 0 otherwise.**

When is `b^c = 0` exactly? Only when `b = 0` and `c ≥ 1`. If `c = 0` then `b^c = 1` (even `0^0 = 1`), and if `b ≥ 1` then `b^c ≥ 1`. So the zero rule is 1 line:

```
if a mod p == 0: answer = (b == 0 and c >= 1) ? 1 : 0
```

For our limits the dangerous case of the second wrong turn cannot even happen: `1000000006 = 2 · 500000003`, both factors prime, and `b ≤ 10^9` is too small to be divisible by both, so `b^c mod 1000000006` is 0 only when `b = 0`. But a solution should not depend on such a lucky fact about 1 modulus. The separate zero rule is correct for every prime and costs 1 line.

### Brute force

The plain way computes the exponent the slow way: start at 1 and multiply by `b`, `c` times, keeping it modulo 1000000006. Then 1 fast power for `a`.

```
for each query (a, b, c):
    base = a mod 1000000007
    if base == 0: zero rule
    e = 1
    repeat c times: e = e * b mod 1000000006
    answer = power(base, e, 1000000007)
```

It is correct: it uses the same Fermat reduction, only it builds `b^c mod 1000000006` step by step. But `c` can be `10^9`, so 1 query can take `10^9` multiplications. With `2 · 10^4` queries that is `2 · 10^13` steps. On our machine a single query with `c = 10^9` already takes about 5 seconds in C++, against a 1 second limit for the whole test.

(An even more plain brute force builds `b^c` exactly as a big integer and raises `a` to it. That is what our checker does on small tests, but for `c = 10^9` the number has billions of digits, so it is hopeless at the limits.)

Where is the waste? The exponent `b^c` is itself a power, and powers are what fast power computes in `O(log c)` steps. Using a loop of `c` steps for it is the same mistake as computing `a^n` by `n` multiplications.

### Optimal

2 fast powers, one for each level of the tower.

**Step 1: reduce `a`.** `base = a mod 1000000007`. Now `0 ≤ base < 1000000007`.

**Step 2: the zero rule.** If `base == 0`, print 1 when `b == 0` and `c ≥ 1`, else 0. Done with this query.

**Step 3: shrink the exponent.** `e = power(b, c, 1000000006)`, the fast power of `b` to the `c`, modulo `p − 1`.

**Step 4: the answer.** `power(base, e, 1000000007)`.

The fast power itself is the iterative loop of this chapter. It looks at the bits of the exponent from the lowest: when a bit is 1, multiply the result by the current base; then square the base and move to the next bit.

```
power(x, n, m):
    result = 1 mod m
    x = x mod m
    while n > 0:
        if n is odd: result = result * x mod m
        x = x * x mod m
        n = n / 2
    return result
```

The `1 mod m` start matters only when `m = 1`, which never happens here, but it keeps the function right for every modulus.

Let's walk Example 1, `2 3 2`, starting from the first step.

1. `base = 2 mod 1000000007 = 2`. It is not 0.
2. `e = power(3, 2, 1000000006)`: `result = 1, x = 3, n = 2`. Bit 0 of 2 is 0, so only `x = 9, n = 1`. Bit is 1: `result = 9`, `x = 81`, `n = 0`. So `e = 9`.
3. `power(2, 9, 1000000007)`: `n = 9` is `1001` in binary.
   - `n = 9`, odd: `result = 1 · 2 = 2`. Then `x = 4`, `n = 4`.
   - `n = 4`, even: `x = 16`, `n = 2`.
   - `n = 2`, even: `x = 256`, `n = 1`.
   - `n = 1`, odd: `result = 2 · 256 = 512`. Then `x = 65536`, `n = 0`.
4. The answer is 512. It matches.

The second query, `2 10 10`, runs the same 2 loops. The exponent `10^10` reduced modulo 1000000006 is `10^10 − 9 · 1000000006 = 999999946`, and `2^999999946 mod 1000000007 = 291251492`. The loops take about 4 and 30 rounds, not `10^10`.

Let's see the exponent loop in full, `power(10, 10, 1000000006)`. `n = 10` is even, so only `x = 100, n = 5`. `n = 5` is odd: `result = 100`, then `x = 10000`, `n = 2`. `n = 2` is even: `x = 100000000`, `n = 1`. `n = 1` is odd: `result = 100 · 100000000 mod 1000000006`, which is `10^10 mod 1000000006 = 999999946`. The last square, `x = 940000006`, is computed but never used. The largest product in this run is `100000000 · 100000000 = 10^16`, far below the 64-bit limit of about `9.22 · 10^18`.

The third, `1000000007 4 3`: `base = 0`, and `b = 4 ≠ 0`, so the answer is 0. The fourth, `7 0 5`: `base = 7`, `e = power(0, 5, 1000000006) = 0`, and `7^0 = 1`. Here the exponent 0 is safe, because 7 is not a multiple of the prime, so `7^0 = 1 = 7^1000000006` and Fermat holds.

Sample 3 shows why Step 1 comes first. `a = 10^18`, and `10^18 mod 1000000007 = 49`. The exponent `2^30 = 1073741824` is larger than 1000000006, so it becomes `73741818`. The answer is `49^73741818 mod 1000000007 = 379701286`.

**Why can no multiplication overflow?** Every multiplication in `power` is `result * x` or `x * x`, where both numbers are already reduced below `m`. With `m = 1000000007` or `m = 1000000006`, both are below `2^30`, so each product is below `2^60 ≈ 1.15 · 10^18`. A signed 64-bit integer holds up to `2^63 − 1 ≈ 9.22 · 10^18`, so there is room to spare. The only number larger than `m` is `a` itself, up to `10^18`, and we never multiply it: we take `a mod 1000000007` first. If we forgot and squared `a = 10^18`, the true product `10^36` would be far beyond 64 bits.

> **Note:** Reduce every input before its first multiplication. `x = x mod m` at the top of `power` is a cheap safety belt: even if a caller passes a large base, the first square is safe.

**C++.**

```cpp
const long long MOD = 1000000007;

long long power_mod(long long base, long long exp, long long m) {
    long long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if (exp & 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each query (a, b, c):
long long base = a % MOD;
long long ans;
if (base == 0) {
    ans = (b == 0 && c > 0) ? 1 : 0;
} else {
    long long e = power_mod(b, c, MOD - 1);
    ans = power_mod(base, e, MOD);
}
```

`MOD` is the integer literal `1000000007`, not `1e9 + 7`. `1e9 + 7` is a `double`, and mixing it into `%` does not compile, while a cast hides a rounding risk for other constants. The helper is called `power_mod`, not `pow`, so it cannot clash with the `pow` of `<cmath>`.

**Java.**

```java
static final long MOD = 1000000007L;

static long powerMod(long base, long exp, long m) {
    long result = 1 % m;
    base %= m;
    while (exp > 0) {
        if ((exp & 1) == 1) result = result * base % m;
        base = base * base % m;
        exp >>= 1;
    }
    return result;
}

// for each query (a, b, c):
long base = a % MOD;
long ans;
if (base == 0) {
    ans = (b == 0 && c > 0) ? 1 : 0;
} else {
    long e = powerMod(b, c, MOD - 1);
    ans = powerMod(base, e, MOD);
}
```

All inputs are non-negative, so `%` gives a value in `0..m − 1` and we need no `+ m` fix here. In Java, an overflow of `long` does not crash: it wraps around and quietly gives a wrong number, so the reduction of `a` is the one line that must not be forgotten.

**Why is it correct?** For `base ≠ 0`, Fermat gives `base^(p − 1) ≡ 1`, so `base^E ≡ base^(E mod (p − 1))` for every `E ≥ 0`, including the case `E mod (p − 1) = 0`, where both sides are 1. The fast power computes `E mod (p − 1) = b^c mod (p − 1)` exactly, because reducing after every multiplication does not change a remainder. For `base = 0`, the answer is `0^E`, which is 1 for `E = 0` and 0 for `E ≥ 1`, and `E = 0` exactly when `b = 0` and `c ≥ 1`. Every case is covered.

**Complexity boxes.** The brute force is `O(c)` per query. What is better? `O(log c)` is the cost of a fast power, and we need 2 of them: about 30 rounds for the exponent and about 30 for the answer. That is `O(log c + log p)` per query and about `60 · 2 · 10^4 = 1.2 · 10^6` loop rounds for the largest test. We cannot avoid reading the `3q` numbers, so this is as good as it gets.

## Writing The Solution

If the 2 levels are clear, the code is short. Sanity checks first:

- Is the tower read as `a^(b^c)`, not `(a^b)^c`?
- Is `a` reduced modulo 1000000007 before any multiplication?
- Is the exponent reduced modulo `1000000006`, that is `MOD - 1`, not `MOD`?
- Is the case `a mod 1000000007 = 0` handled before Fermat, with `b = 0, c ≥ 1` giving 1?
- Does `power` return 1 for exponent 0, so `c = 0` gives `b^0 = 1`?
- Are all variables 64-bit, and is every product of 2 reduced numbers?
- Is the input read fast and the output built in 1 string?

**Test it against the brute force.** For small `b` and `c`, Python can build `b ** c` exactly and call `pow(a, b ** c, 1000000007)`. A loop that makes random queries with `b, c ≤ 10` and compares the 2 programs finds a swapped tower or a wrong exponent modulus in the first few tries. It will not find the overflow of an unreduced `a`, because small tests use small `a`. That needs a test with `a` near `10^18` on purpose, which is why the hidden tests have many.

**What the overflow looks like.** With `a = 10^18`, the Java line `base * base % m` without the reduction first computes `10^36` in 64 bits. The result wraps around to some number between `−9.22 · 10^18` and `9.22 · 10^18`, then `% m` makes a wrong remainder, often a negative one. Nothing crashes. The answer is simply wrong.

[[code-tabs]]

The C++, Java and C versions are the same program: 1 helper for fast power and 1 loop over the queries. The Python version uses the built-in `pow(x, n, m)`, which is the same fast power written in C inside Python; it is allowed for the reference, but in an interview write the loop. JavaScript is special: its numbers are 64-bit floats, exact only up to `2^53`, so a product of 2 numbers near `10^9` loses digits. Its `mulMod` splits one factor into 2 halves of 15 bits, so every partial product stays below `2^45`. It also reads `a` as a `BigInt`, because `10^18` is above `2^53`, and reduces it before turning it back into a plain number.

## Testing / Reflection

Let's run the code on Sample 1. We watch the base, the reduced exponent and the answer of each query.

[[visual:power-tower-dry-run]]

The 4 queries give 512, 291251492, 0 and 1. The second query never builds `10^10`; it only ever holds numbers below 1000000007.

**Time complexity:** O(log c + log p) per query, about 60 loop rounds, so O(q · (log c + log p)) in all. For `q = 2 · 10^4` that is about `1.2 · 10^6` rounds, against up to `2 · 10^13` steps for the brute force.

**Space complexity:** O(1) per query, plus the output string.

Interesting observations:

- **2 moduli for 2 jobs.** Values are reduced modulo `p`. Exponents are reduced modulo `p − 1`. The time complexity stays tiny because both reductions keep every number small.
- **Fermat has a condition.** It needs `a` not divisible by `p`. A multiple of `p` has powers 0, 0, 0, ..., and never comes back to 1, so it needs its own rule.
- **The exponent 0 is safe for a non-zero base.** `a^0 = 1 = a^(p − 1)`, so a reduced exponent of 0 is right when `a mod p ≠ 0`. It is only wrong for `a ≡ 0`.
- **Towers grow faster than anything.** `2^(3^4) = 2^81` already has 25 digits. Without the reduction, even `b = 10, c = 3` gives `2^1000` for `a = 2`, a number with 302 digits.
- **Reading order matters.** `a^b^c` in maths means `a^(b^c)`, but many calculators and languages evaluate `^` from left to right. In Python `2 ** 3 ** 2 = 2 ** 9 = 512`, which matches the maths.

How we tested it:

- The brute force, with the exact `b ** c`, checked every small test.
- Queries with `a = 0`, `a = 1000000007` and `a = 2000000014` check the zero rule, with `b = 0` and `c = 0` and `c ≥ 1` in all combinations.
- Queries with `a ≡ −1` and odd `b` make every answer `1000000006`, the largest output.
- The exponent `500000003 = (p − 1) / 2` with `a = 2` and `a = 5` gives answers 1 and 1000000006.
- Random queries with `a` near `10^18` catch the unreduced base.
- Queries with `c` near `10^9` catch computing `b^c` by `c` multiplications.

A few queries deserve a second look, because they are easy to get right by accident and easy to break when you "improve" the code:

- `a = 1` or `a = 1000000008`: the base is 1, so every answer is 1, whatever the exponent. A wrong exponent modulus still prints 1 here, so these queries alone prove nothing; they only catch a crash.
- `b = 1`: the exponent is 1 for every `c`, so the answer is `a mod 1000000007`. The slow loop of `c` steps is at its worst here, `10^9` multiplications by 1.
- `c = 0`: the exponent is `b^0 = 1` for every `b`, even `b = 0`, so the answer is again `a mod 1000000007`. A solution that starts with "if `b == 0` the exponent is 0" fails here.
- `b = 0, c ≥ 1`: the exponent is 0 and the answer is 1 for every `a`, even a multiple of 1000000007.

Common mistakes:

- Reading the tower as `(a^b)^c` and computing `power(power(a, b), c)`.
- Reducing the exponent modulo 1000000007 instead of 1000000006.
- Using Fermat for `a ≡ 0`, or printing 0 for `a ≡ 0` even when `b^c = 0`.
- Squaring `a` before reducing it, which overflows 64 bits.
- Computing `b^c mod 1000000006` with a loop of `c` steps.
- Writing `MOD` as `1e9 + 7`, a floating-point number.

Related problems in this chapter: `repeated-squaring-steps` (the tower `x^(2^k)`, with the same reduction of the exponent), `power-with-digit-exponent` (an exponent given as a long string of digits), `geometric-sum-mod` (a sum of powers with an inverse) and `last-digits-of-power` (a power modulo `10^k`, where the modulus is not prime).

Interview follow-ups:

- **What if the modulus is not prime, say `10^9`?** Fermat does not hold. The general tool is Euler's theorem with `φ(m)`, plus extra care when `a` and `m` share a factor; a later stage covers it.
- **What about a tower of 3 levels, `a^(b^(c^d))`?** Reduce from the top: `c^d` modulo `φ(p − 1)`, then `b` to that power modulo `p − 1`, then `a` to that power modulo `p`. Each level needs the right modulus and the same care with bases that share factors.
- **What if `b` could be up to `10^18`?** Then `b mod 1000000006` first, exactly like `a`. And now `b` could be a multiple of `1000000006` with `c ≥ 1`, so the reduced exponent could be 0 while `b^c` is not; for `a ≢ 0` that is still fine, for `a ≡ 0` the zero rule must use the real `b`, not the reduced one.
- **What if there are `10^6` queries with the same `a`?** Precompute nothing fancy: 60 rounds per query is already fast. If `a` is fixed and the exponents are random, a table of `a^(2^i)` saves the squaring in each query.
- **Can you prove the cycle length divides `p − 1`?** The powers of `a` form a cycle whose length `d` is the smallest `d ≥ 1` with `a^d = 1`. Since `a^(p − 1) = 1`, `d` must divide `p − 1`, otherwise the remainder of `p − 1` divided by `d` would give a smaller such power.

**Revision card:** reduce `a` mod `p`; if 0, answer 1 when `b = 0, c ≥ 1`, else 0; otherwise `e = b^c mod (p − 1)` by fast power and answer `a^e mod p` by fast power; every product below `2^60`.

**When an exponent is too big to write down, shrink it by the length of the cycle of powers, `p − 1`, and check first that the base is not a multiple of `p`.**
