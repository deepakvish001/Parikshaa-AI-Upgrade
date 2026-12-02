## Problem

**For each of `q` numbers `n` (up to 10^18), print `1 · 1 + 2 · 2 + ... + n · n` modulo `1000000007`. The total is `n · (n + 1) · (2n + 1) / 6`, and the division is exact.**

```
Input:
5
1
2
3
10
1000000

Output:
1
5
14
385
163183
```

For 3 floors the stepwell has `1 + 4 + 9 = 14` tiles. For 10 floors the formula gives `10 · 11 · 21 / 6 = 2310 / 6 = 385`. For 10^6 floors the true total is 333333833333500000, and its remainder when divided by 1000000007 is 163183.

## Understand The Problem

Let's not jump to code. The formula is given to us, so the question is not "what is the sum?" but "**how do we work out this formula modulo 1000000007 when `n` is 10^18?**"

Look at the sizes first. `n` is up to 10^18. Then `n + 1` is about 10^18 and `2n + 1` about 2 · 10^18. Their product is about **2 · 10^54**, a 55-digit number. The largest 64-bit integer is about 9.2 · 10^18, a 19-digit number. So we cannot even work out `n · (n + 1)` directly in C++ or Java.

The previous problem gave us the tool for that: **reduce every factor first, and take the remainder after every multiplication.** But this formula has something the previous one did not: **a division by 6.** And division does not follow remainders the way `+`, `-` and `·` do. That is the whole lesson here.

Now the details that decide the output:

- **The answer is the remainder of the exact total.** The exact total is a whole number, because `n · (n + 1) · (2n + 1)` is always a multiple of 6.
- **The answer is in 0..1000000006.** It can be 0 even for a huge `n`.
- **Each visitor is separate.** We answer `q` independent questions.

The shape of the solution, before we know it:

```
for each n: reduce the 3 factors -> multiply them 2 at a time with % -> "divide by 6" the modular way -> print
```

### Questions about the input

- How many visitors? **From 1 to 4 · 10^4.**
- How big is `n`? **From 1 to 10^18.** It fits in `long long` (C++) or `long` (Java), not in `int`.
- Is `2n + 1` safe? **Yes, just.** It is at most 2 · 10^18 + 1, below 9.2 · 10^18. But we will avoid even that by reducing `n` first.

### Questions about the output

- Can the answer be 0? **Yes.** When 1 of the 3 factors is a multiple of 1000000007, for example `n = 1000000007`.
- Is the answer unique? **Yes.** It is the remainder of 1 fixed whole number.

Short questions, but they tell us exactly which operations are dangerous: the products (too big) and the division (not allowed after a remainder).

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 1, 2, 3, 10, 10^6` → `1, 5, 14, 385, 163183`.

**Why this example?** The first 3 can be checked by adding squares. 10 checks the formula. 10^6 is the first case where the true total, about 3.3 · 10^17, is bigger than 1000000007, so a remainder really happens.

**Example 2:** `n = 166666668, 500000003, 1000000006` → `932098772, 0, 0`.

**Why this example?** For 166666668, the tempting "take the remainder, then divide by 6" gives 98765432, a wrong answer. The other 2 make a factor equal to 1000000007: `2n + 1 = 1000000007` for the second, and `n + 1 = 1000000007` for the third. The true totals are huge, but their remainders are 0.

**Example 3:** `n = 1000000008, 10^18` → `1, 40425`.

**Why this example?** It shows that only `n mod 1000000007` matters. 1000000008 leaves 1, so the answer is the same as for 1 floor. 10^18 leaves 49, so the answer is the same as for 49 floors: `49 · 50 · 99 / 6 = 40425`.

Let's start from index 0 and add squares by hand:

- `n = 1`: 1.
- `n = 2`: `1 + 4 = 5`.
- `n = 3`: `1 + 4 + 9 = 14`.
- `n = 4`: `14 + 16 = 30`. Formula: `4 · 5 · 9 / 6 = 180 / 6 = 30`. They agree.

Observations:

- **The formula turns `n` additions into a few multiplications.** But the multiplications have huge results.
- **Multiplication is safe under remainders.** Reduce each factor, multiply, reduce again.
- **Division is not safe under remainders.** We check this below with tiny numbers.
- **Only `n mod 1000000007` matters,** once the division is done the right way. That is why 10^18 behaves like 49.

### Brute force

The plain way adds the squares 1 by 1:

```
s = 0
for i = 1 to n:
    s = (s + (i mod M) * (i mod M)) mod M
print s
```

It is clearly correct, and every value stays small. But for `n = 10^18` the loop runs 10^18 times. Even at 10^9 steps per second, which is optimistic, that is **10^9 seconds, about 30 years**, for 1 visitor. Our Python version of this is a wrong solution that runs out of time on the first big `n`.

The brute force we use to check small tests is different: Python computes the exact total `n · (n + 1) · (2n + 1) // 6` as a big integer and then takes the remainder. Python integers have no size limit, so it is correct, but C++ and Java have nothing like it built in.

### Optimal

Let's first see why "take the remainder, then divide by 6" is wrong. Use a tiny modulus, `M = 7`, and `n = 2`. The true total is 5, so the answer is `5 mod 7 = 5`. Now the tempting way: the product `2 · 3 · 5 = 30`, and `30 mod 7 = 2`. Then `2 / 6` is not even a whole number; integer division gives 0. **But this gives the wrong answer!** The product 30 is a multiple of 6, but its remainder 2 is not. Taking the remainder destroyed the "multiple of 6" property, and the division no longer means anything.

The lesson: **you may reduce before `+`, `-` and `·`, but not before `/`.**

So how do we divide? We replace "divide by 6" with "**multiply by a number that undoes 6**". Call it `inv6`: a number with `6 · inv6 mod M = 1`. Then for a multiple of 6, `P = 6 · S`:

```
P · inv6 = S · (6 · inv6), and 6 · inv6 leaves 1, so P · inv6 leaves the same remainder as S.
```

Multiplication is safe under remainders, so we can reduce `P` first and still multiply by `inv6`. Back to `M = 7`: we need `6 · x mod 7 = 1`. Try `x = 6`: `36 = 5 · 7 + 1`. So `inv6 = 6` modulo 7. Now `30 mod 7 = 2`, and `2 · 6 = 12`, and `12 mod 7 = 5`. That is the right answer.

How do we find `inv6` for `M = 1000000007`? **Fermat's little theorem** says: if `M` is prime and `a` is not a multiple of `M`, then `a^(M - 1)` leaves 1 when divided by `M`. Write `a^(M - 1) = a · a^(M - 2)`. So **`a^(M - 2) mod M` is the inverse of `a`.** 1000000007 is prime, and 6 is not a multiple of it, so

```
inv6 = 6^(1000000005) mod 1000000007 = 166666668
```

Check it: `6 · 166666668 = 1000000008 = 1000000007 + 1`. It leaves 1.

The exponent 1000000005 is too big to multiply 6 by itself 10^9 times, so we use **binary exponentiation**: square the base and halve the exponent. It takes about 30 steps, because `2^30` is about 10^9.

```cpp
long long power_mod(long long a, long long e) {
    long long result = 1;
    a %= MOD;
    while (e > 0) {
        if (e & 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}
```

```java
static long powerMod(long a, long e) {
    long result = 1;
    a %= MOD;
    while (e > 0) {
        if ((e & 1) == 1) result = result * a % MOD;
        a = a * a % MOD;
        e >>= 1;
    }
    return result;
}
```

Why can't it overflow? `result` and `a` are always below `M`, so each product is below `M · M`, about 10^18, inside 64 bits. We call it once, before the visitors, and keep `inv6`. You may also simply write the constant 166666668, as long as you can explain where it comes from.

Now the answer for 1 visitor:

```
a = n mod M
b = (a + 1) mod M          // that is (n + 1) mod M
c = (2a + 1) mod M         // that is (2n + 1) mod M
answer = a · b mod M · c mod M · inv6 mod M
```

**Why can't any multiplication overflow?** Each one multiplies 2 numbers below `M`: first `a · b`, then that remainder times `c`, then that remainder times `inv6`. Each product is below `M · M`, about `1.000000014 · 10^18`. And `2a + 1` is below `2M`, about 2 · 10^9. Nothing gets near 9.2 · 10^18.

Let's walk `n = 10`: `a = 10`, `b = 11`, `c = 21`. `10 · 11 = 110`, `110 · 21 = 2310`. Then `2310 · 166666668`. Since `2310 = 6 · 385`, that is `385 · (6 · 166666668) = 385 · 1000000008 = 385 · 1000000007 + 385`. The remainder is **385**. The inverse did exactly what a division by 6 would do.

Walk `n = 10^18`: since `10^9` leaves -7, `10^18` leaves `(-7) · (-7) = 49`. So `a = 49`, `b = 50`, `c = 99`, and the answer is the same as for 49 floors: **40425**. This is why only `n mod M` matters: the formula with the inverse uses nothing but `a`.

Now walk Example 2's first visitor, `n = 166666668`, where the wrong turn shows. `a = 166666668`, `b = 166666669`, `c = 333333337`. Then `a · b mod M = 194444446`, and times `c` the remainder is `P = 592592597`. The wrong way divides: `592592597 / 6 = 98765432`, with 5 left over. That left-over 5 is the alarm bell: `P` is not a multiple of 6, so `/ 6` has thrown something away. The right way multiplies: `592592597 · 166666668 mod M = 932098772`. Check it backwards: `6 · 932098772 = 5592592632`, and `5592592632 - 5 · 1000000007 = 592592597`, which is `P`. So 932098772 really is "`P` divided by 6" in the world of remainders.

Why did the wrong way give the right answers in Example 1? Because there the true total `S` has a remainder below `M / 6`. Then `6 · (S mod M)` is still below `M`, so it is its own remainder, and dividing it by 6 happens to work. Once `S mod M` is `M / 6` or more, which is 5 times out of 6 for a random `n`, `6 · (S mod M)` wraps around and the division breaks. A test set made only of small `n` would never catch this mistake, so our tests include many `n` whose answer is above `M / 6`.

There is a second correct way, used in our C program: **cancel the 6 before any remainder**. Of `n` and `n + 1`, 1 is even: divide it by 2. Of `n`, `n + 1` and `2n + 1`, 1 is a multiple of 3: divide it by 3 (after the halving, check the same numbers again; the halved number still carries its factor 3 if it had one). Now the 3 exact numbers multiply to the true total with no division left, so reduce each and multiply. It works because we divide the exact numbers, not remainders. It needs `2n + 1` as an exact number, which fits in 64 bits only because 2 · 10^18 + 1 is below 9.2 · 10^18. The inverse way is more general: it works for any divisor that is not a multiple of `M`, even when you cannot see which factor it divides.

> **Note:** Division under a prime modulus is multiplication by the inverse: `x / d` becomes `x · d^(M - 2) mod M`, for `d` not a multiple of `M`. Never divide a remainder with `/`.

Now the other tempting wrong turn. A learner who knows the formula writes `n * (n + 1) * (2 * n + 1) / 6 % MOD` in a `long`. It looks fine on small tests. **But for `n = 1664511` the product passes 2^63 and wraps around**, and every larger `n` gives garbage. The largest safe `n` is 1664510, nowhere near 10^18. The lesson: reduce first, then multiply 2 numbers below `M` at a time.

**C++: reduce, multiply 2 at a time, multiply by `inv6`.**

```cpp
long long inv6 = power_mod(6, MOD - 2);
for (int i = 0; i < q; i++) {
    long long n;
    cin >> n;
    long long a = n % MOD;
    long long b = (a + 1) % MOD;
    long long c = (2 * a + 1) % MOD;
    long long s = a * b % MOD * c % MOD * inv6 % MOD;
    cout << s << "\n";
}
```

**Java: the same with `long`.**

```java
long inv6 = powerMod(6, MOD - 2);
for (int i = 0; i < q; i++) {
    long n = in.nextLong();
    long a = n % MOD;
    long b = (a + 1) % MOD;
    long c = (2 * a + 1) % MOD;
    long s = a * b % MOD * c % MOD * inv6 % MOD;
    out.append(s).append('\n');
}
```

The expression `a * b % MOD * c % MOD * inv6 % MOD` is read from left to right: `((((a * b) % MOD) * c) % MOD * inv6) % MOD`. So every `*` has a reduced number on its left.

## Writing The Solution

If the inverse is clear, this part is short. Sanity checks first:

- Is `n` read into a 64-bit variable and reduced before any product?
- Is every product made of 2 numbers below `MOD`?
- Is the division by 6 a multiplication by `inv6`, never a `/` after `%`?
- Is `inv6` 166666668, and does `6 · inv6` leave 1?
- Is `MOD` the integer 1000000007?

[[code-tabs]]

Python, C++, Java and JavaScript reduce the 3 factors and multiply by the inverse of 6, found once by binary exponentiation (Python uses its built-in `pow(6, MOD - 2, MOD)`, which does the same loop). The C program shows the other way: it divides the exact `n`, `n + 1` and `2n + 1` by 2 and 3 first. JavaScript uses `BigInt`, because `n` and the products pass 2^53. Java reads the input with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch each visitor: 3 reduced factors, then the products and the inverse.

[[visual:squares-dry-run]]

For 1, 2, 3 and 10 the remainders are the numbers themselves, and the inverse acts exactly like `/ 6`. For 10^6 the true total passes 1000000007, and the remainder 163183 comes out with no product above 10^18.

**Time complexity:** O(log M) once for `inv6`, about 30 squarings, then O(1) per visitor, so O(q + log M) in all. For `q = 4 · 10^4` that is a few hundred thousand operations, against 10^18 additions per visitor for the loop.

**Space complexity:** O(1) besides the output.

Interesting observations:

- **`+`, `-` and `·` survive remainders; `/` does not.** Division becomes multiplication by an inverse.
- **Fermat gives the inverse for a prime modulus:** `d^(M - 2) mod M`, by binary exponentiation in about 30 steps.
- **The inverse of 6 is 166666668,** because `6 · 166666668 = M + 1`. You can check any inverse this way.
- **The answer depends only on `n mod M`.** So 10^18 behaves like 49 and 1000000008 like 1.
- **The answer is 0 when `n`, `n + 1` or `2n + 1` is a multiple of `M`.** For `n` below `M` that is `n = 500000003` or `n = 1000000006`.

How we tested it:

- The exact Python big-integer formula checked every small test.
- Tests with answers above about `M / 6`, like `n = 166666668`, catch "remainder, then divide by 6".
- Tests around `n = 1664511`, and all large tests, catch the plain 64-bit product.
- A test with `n = 10^18` makes the loop run out of time.
- Tests where a factor is a multiple of `M`, like `n = 1000000007`, `1000000006`, `500000003` and `3000000021`, give 0.
- Tests just above multiples of `M` give tiny answers from huge true totals.

Common mistakes:

- Dividing by 6 after taking the remainder.
- Multiplying `n · (n + 1)` before reducing.
- Reducing `n` but working out `2 * n + 1` from the unreduced `n` in a 32-bit type.
- Using `pow(6, M - 2)` from `<cmath>`, which is a floating-point power, not a modular one.
- Writing the inverse from memory wrong; always check `6 · inv6 mod M = 1`.

Related problems in this chapter: `mod-ledger-ops` (the plain rules for `+`, `-` and `·` under a remainder), `power-with-digit-exponent` (binary exponentiation with an exponent of 10^5 digits), and `geometric-sum-mod` (another closed formula with a division, by `r - 1`, where the divisor can itself be a multiple of `M`).

Interview follow-ups:

- **What about `1^3 + 2^3 + ... + n^3`?** It is `(n(n + 1) / 2)^2`. Use the inverse of 2, which is 500000004, then square.
- **What if the modulus is not prime, say 10^9?** Fermat does not apply, and 6 has no inverse modulo 10^9 because they share the factor 2. Use the "cancel first" way: divide the exact factors by 2 and 3, then reduce.
- **What if the divisor can be a multiple of `M`?** Then it has no inverse. You must handle that case on its own, as in `geometric-sum-mod`.
- **Can you get many inverses fast?** Yes: the inverses of 1..n can all be found in O(n) with `inv[i] = -(M / i) · inv[M mod i] mod M`. That comes up in later problems.
- **What if `n` were given with 10^5 digits?** Reduce it digit by digit, `a = (a · 10 + d) mod M`; the rest is the same, because only `n mod M` matters.

**Revision card:** sum of squares `= n(n + 1)(2n + 1) / 6`; `a = n % M`, `b = (a + 1) % M`, `c = (2a + 1) % M`; answer `a · b % M · c % M · inv6 % M` with `inv6 = 6^(M - 2) mod M = 166666668`; never `/` after `%`; O(1) per query.

**A remainder keeps sums and products but forgets divisibility: to divide under a prime modulus, multiply by the inverse that Fermat hands you.**
