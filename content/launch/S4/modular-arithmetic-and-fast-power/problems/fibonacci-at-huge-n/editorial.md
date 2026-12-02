## Problem

**For each question `n`, print `F(n) mod 1000000007`, where `F(0) = 0`, `F(1) = 1` and `F(k) = F(k - 1) + F(k - 2)`. Here `n` can be as large as `10^18`.**

```
Input:
3
0
1
10

Output:
0
1
55
```

The sequence starts `0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55`, so `F(0) = 0`, `F(1) = 1` and `F(10) = 55`. The hard part is not these 3 questions. It is a question like `n = 10^18`, which no loop can reach.

## Understand The Problem

Let's not jump to code. Everyone has written the Fibonacci loop. This problem is about **what to do when the loop is too long by a factor of a billion**, and the answer is a new kind of fast power: a fast power of a matrix.

First, the story. Why does `F(k)` count the rhythms of `k − 1` beats? Call `W(t)` the number of rhythms that fill exactly `t` beats with strokes of 1 and 2 beats. Look at the last stroke. If it is short, the rest fills `t − 1` beats: `W(t − 1)` ways. If it is long, the rest fills `t − 2` beats: `W(t − 2)` ways. So `W(t) = W(t − 1) + W(t − 2)`, with `W(0) = 1` (the empty rhythm) and `W(1) = 1`. That is the Fibonacci rule shifted by 1: `W(t) = F(t + 1)`. For 3 beats, `W(3) = F(4) = 3`: short-short-short, short-long, long-short. Indian poets counted exactly this, for syllables, centuries ago.

Now the size. The numbers grow by a factor of about `1.618` per step (the golden ratio). `F(50) = 12586269025` already passes `2^31 − 1`, `F(93)` passes `2^63 − 1`, and `F(10^18)` would have about `2 · 10^17` digits. So we only ever hold `F(n) mod 1000000007`.

> **Note:** In an interview, the moment you see "`n` up to `10^18`" next to a recurrence, say: "a loop is out; I need `O(log n)`, so I will write the step as a matrix and use fast power". Saying the plan before the details shows you know the pattern.

The shape of the solution, before we know it:

```
read q -> for each n: [[1, 1], [1, 0]]^n by fast power, entries mod M -> print its top-right entry
```

### Questions about the input

- How many questions? **From 1 to 2 · 10^4.**
- How big is `n`? **From 0 to 10^18.** It fits in a 64-bit integer (`long long` holds up to about `9.22 · 10^18`), but not in an `int`.
- Can `n` be 0? **Yes,** and `F(0) = 0`. Any formula must give 0 there.
- Can we keep only remainders all the way? **Yes.** The rule uses only additions, and `(a + b) mod M = ((a mod M) + (b mod M)) mod M`. So the sequence of remainders follows the same rule as the sequence itself. The same holds for the matrix products below, which use only additions and multiplications.

### Questions about the output

- How many lines? **1 per question.**
- What range? **0 to 1000000006.**
- Are the questions independent? **Yes.** Each `n` is answered on its own, in the order given, and the same `n` asked twice gets the same line twice. Nothing is shared between questions except the matrix `B`.
- Can the answer be 0 for `n > 0`? **Yes.** The sequence modulo a prime repeats, and modulo 1000000007 it hits 0 again at `n = 1000000008` and at every multiple of it. Our tests use this.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** `0` → `0`, `1` → `1`, `10` → `55`.

**Why this example?** It covers the 2 starting values, which are given rather than computed, and 1 value we can check by writing out the sequence. A method that is wrong for `n = 0` or `n = 1` shows it here.

**Example 2:** `50` → `586268941`.

**Why this example?** `F(50) = 12586269025` is bigger than an `int` can hold, so this is the first place where the mod and the 64-bit types matter. `12586269025 − 12 · 1000000007 = 586268941`.

**Example 3:** `1000000008` → `0`, and `10^18` → `209783453`.

**Why this example?** The first is a large `n` whose answer is 0, which shows that a 0 output is possible and correct. The second is the largest question: about `10^18` steps for a loop, and about 60 squarings for a fast power.

### The loop, and why it is not enough

Start from the first values and walk: keep `a = F(k)` and `b = F(k + 1)`, and replace them by `b` and `a + b`, taking the mod each time.

- `k = 0`: `a = 0, b = 1`.
- `k = 1`: `a = 1, b = 1`.
- `k = 2`: `a = 1, b = 2`.
- `k = 3`: `a = 2, b = 3`.
- ... and after 10 steps `a = 55`.

This is correct and it is the right solution for `n ≤ 10^6`. **A first wrong turn** is to keep it for `n = 10^18`: at `10^9` steps per second, 1 question would take about 30 years. **But this gives the wrong answer!** Not a wrong number, a time limit, which counts the same. **Lesson: when `n` is far beyond `10^8`, the number of steps must grow like `log n`, not like `n`.**

**A second wrong turn** is the closed formula `F(n) = (φ^n − ψ^n) / √5` with `φ ≈ 1.618`. It is beautiful, but on a computer it uses floating point. A `double` holds about 15 to 16 significant digits, so the formula is already off by the time `F(n)` has more digits than that, a little past `n = 70`. And it cannot give a remainder of a number with `2 · 10^17` digits. **Lesson: for exact answers modulo `M`, stay in integers.**

### The step as a matrix

Here is the key idea. 1 step of the sequence takes the pair `(F(k), F(k − 1))` to the pair `(F(k + 1), F(k))`:

```
F(k + 1) = 1 · F(k) + 1 · F(k - 1)
F(k)     = 1 · F(k) + 0 · F(k - 1)
```

That is a multiplication by a fixed 2 × 2 matrix:

```
[ F(k + 1) ]   [ 1  1 ]   [ F(k)     ]
[ F(k)     ] = [ 1  0 ] · [ F(k - 1) ]
```

Call that matrix `B = [[1, 1], [1, 0]]`. Doing the step `n` times is multiplying by `B` `n` times, which is `B^n`. Even better, the powers of `B` hold the answer directly:

```
B^n = [[F(n + 1), F(n)], [F(n), F(n - 1)]]     for n >= 1
```

Check it for small `n`: `B^1 = [[1, 1], [1, 0]] = [[F(2), F(1)], [F(1), F(0)]]`. `B^2 = [[2, 1], [1, 1]] = [[F(3), F(2)], [F(2), F(1)]]`. In general, if `B^n` has that form, then `B^(n + 1) = B^n · B` has top row `[F(n + 1) + F(n), F(n + 1)] = [F(n + 2), F(n + 1)]`, the same form 1 step further. For `n = 0`, `B^0` is the identity `[[1, 0], [0, 1]]`, and its top-right entry is 0, which is `F(0)`. So **`F(n)` is always the top-right entry of `B^n`**, for every `n ≥ 0`.

Why does that help? Because **matrix multiplication is associative**: `B^10 = B^8 · B^2`, no matter how we group the factors. So the fast power loop we use for numbers works for matrices without a change: square the base, and multiply it into the result when a bit of `n` is 1. That is about 60 squarings for `n ≤ 10^18`.

Let's do 1 product by hand to see what "squaring the step" means. `B · B`: the top-left entry is the first row of `B` times the first column, `1 · 1 + 1 · 1 = 2`. The top-right is the first row times the second column, `1 · 1 + 1 · 0 = 1`. The bottom-left is `1 · 1 + 0 · 1 = 1`, and the bottom-right is `1 · 1 + 0 · 0 = 1`. So `B^2 = [[2, 1], [1, 1]]`, and multiplying by it moves the sequence **2 steps** at once: `(F(k), F(k − 1))` becomes `(2F(k) + F(k − 1), F(k) + F(k − 1)) = (F(k + 2), F(k + 1))`. Squaring again gives a matrix that moves 4 steps, then 8, then 16. After 60 squarings we hold a matrix that moves `2^60` steps, more than `10^18`, and every `n` up to that is a sum of some of these jumps, 1 for each 1 bit of `n`.

How many squarings exactly? `10^18` is a little below `2^60 ≈ 1.15 · 10^18`, so its binary form has 60 digits. The loop runs once per binary digit: at most 60 rounds, each with 1 squaring and at most 1 product.

### Brute force

```
for each question n:
    a = 0, b = 1
    repeat n times: (a, b) = (b, (a + b) mod M)
    print a
```

It is correct: after `k` rounds `a = F(k)` and `b = F(k + 1)`, by the rule of the sequence. Its cost is `n` rounds per question. For `n = 10^18` that is `10^18` rounds, against about `10^9` simple steps that fit in 1 second. Even 1 question of the largest size is hopeless, and our tests have `2 · 10^4` of them.

Where is the waste? Each round does the same thing, "multiply by `B`". Doing the same multiplication `n` times is exactly what fast power avoids.

### Optimal

**Matrix fast power.** Keep `R` (the result, starting as the identity) and `P` (the current power of `B`, starting as `B`). For each bit of `n`, from the lowest:

```
while n > 0:
    if n is odd: R = R · P
    P = P · P
    n = n / 2
answer = R[0][1]
```

The code calls the base `b` and the result `r`. Each product of 2 × 2 matrices, modulo `M`, is 4 entries:

```
z[i][j] = (x[i][0] · y[0][j] + x[i][1] · y[1][j]) mod M
```

Let's walk `n = 10` from the start. In binary, `10 = 1010`.

- Start: `R = [[1, 0], [0, 1]]`, `P = B = [[1, 1], [1, 0]]`, `n = 10`.
- `n = 10`, lowest bit 0: `R` stays. `P = B^2 = [[2, 1], [1, 1]]`. `n = 5`.
- `n = 5`, lowest bit 1: `R = R · B^2 = [[2, 1], [1, 1]]`. `P = B^4 = [[5, 3], [3, 2]]`. `n = 2`.
- `n = 2`, lowest bit 0: `R` stays. `P = B^8 = [[34, 21], [21, 13]]`. `n = 1`.
- `n = 1`, lowest bit 1: `R = B^2 · B^8 = B^10 = [[89, 55], [55, 34]]`. `P = B^16 = [[1597, 987], [987, 610]]`. `n = 0`.
- The top-right entry of `R` is 55, which is `F(10)`.

Each power of `B` carries 3 Fibonacci numbers: `B^8 = [[F(9), F(8)], [F(8), F(7)]] = [[34, 21], [21, 13]]`. And `R` only collects the powers for the 1 bits: `10 = 8 + 2`.

For `n = 0` the loop never runs, `R` stays the identity, and the top-right entry 0 is `F(0)`. For `n = 1` the loop runs once and `R = B`, top-right 1. No special cases are needed, which is 1 reason to read the top-right entry rather than another one.

**Why can no multiplication overflow?** Every entry is kept below `M = 1000000007`. 1 entry of a product is a sum of 2 products of entries: below `2 · M^2 ≈ 2.0000000280 · 10^18`. A signed 64-bit integer holds up to about `9.22 · 10^18`, so the sum fits, and we take the mod right after it. Note the margin: a sum of 4 such products would still fit, but a sum of 10 would not. For bigger matrices, take the mod after each product. And `n` itself, up to `10^18`, is never multiplied: we only test and shift its bits.

**C++.**

```cpp
const long long MOD = 1000000007;

struct Mat {
    long long a[2][2];
};

Mat mul(const Mat& x, const Mat& y) {
    Mat z;
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z.a[i][j] = (x.a[i][0] * y.a[0][j] + x.a[i][1] * y.a[1][j]) % MOD;
    return z;
}

long long fib(long long n) {
    Mat r = {{{1, 0}, {0, 1}}};
    Mat b = {{{1, 1}, {1, 0}}};
    while (n > 0) {
        if (n & 1) r = mul(r, b);
        b = mul(b, b);
        n >>= 1;
    }
    return r.a[0][1];
}
```

The function is called `mul`, not `pow` or `multiply` from a library, and `n` is a `long long`, because `10^18` does not fit in an `int`. `MOD` is the integer literal `1000000007`, not `1e9 + 7`.

**Java.**

```java
static final long MOD = 1000000007L;

static long[][] mul(long[][] x, long[][] y) {
    long[][] z = new long[2][2];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            z[i][j] = (x[i][0] * y[0][j] + x[i][1] * y[1][j]) % MOD;
    return z;
}

static long fib(long n) {
    long[][] r = {{1, 0}, {0, 1}};
    long[][] b = {{1, 1}, {1, 0}};
    while (n > 0) {
        if ((n & 1) == 1) r = mul(r, b);
        b = mul(b, b);
        n >>= 1;
    }
    return r[0][1];
}
```

The matrices are `long[][]`. With `int[][]`, the product `x[i][0] * y[0][j]` would be computed in 32 bits and wrap around silently long before the `% MOD`, which is the classic Java slip here.

**Why is it correct?** The loop keeps the invariant `R · P^n = B^(original n)`: at the start `R = I` and `P = B`; when the lowest bit is 1, moving 1 factor of `P` into `R` keeps the product; squaring `P` while halving `n` keeps `P^n`. When `n` reaches 0, `R = B^(original n)`. The top-right entry of `B^n` is `F(n)` by the induction above, and reducing every entry modulo `M` after each product does not change any remainder.

### Better: fast doubling

The matrix holds 3 different numbers, `F(k + 1)`, `F(k)` and `F(k − 1)`, and does 8 multiplications per product. 2 identities do the same work with fewer:

```
F(2k)     = F(k) · (2 · F(k + 1) − F(k))
F(2k + 1) = F(k)^2 + F(k + 1)^2
```

Walking the bits of `n` from the top, you keep the pair `(F(k), F(k + 1))` and double `k` each step, adding 1 when the bit is 1. That is about 3 multiplications per bit instead of up to 16. 1 trap: `2 · F(k + 1) − F(k)` can be negative after the mod, so it needs `+ M` before the product. Both methods are `O(log n)`; the matrix is easier to derive and extends to any linear recurrence, which is why we teach it first.

Let's walk fast doubling on `n = 10` too, so the 2 methods can be compared. The bits of 10 from the top are `1, 0, 1, 0`. Start with `(F(0), F(1)) = (0, 1)`.

- Bit 1: double `k = 0` to 0: `F(0) · (2 · 1 − 0) = 0` and `0^2 + 1^2 = 1`, still `(0, 1)`; the bit is 1, so step once more to `(F(1), F(2)) = (1, 1)`.
- Bit 0: double `k = 1` to 2: `1 · (2 · 1 − 1) = 1 = F(2)` and `1 + 1 = 2 = F(3)`, so `(1, 2)`.
- Bit 1: double `k = 2` to 4: `1 · (2 · 2 − 1) = 3 = F(4)` and `1 + 4 = 5 = F(5)`; the bit is 1, so step to `(F(5), F(6)) = (5, 8)`.
- Bit 0: double `k = 5` to 10: `5 · (2 · 8 − 5) = 55 = F(10)` and `25 + 64 = 89 = F(11)`, so `(55, 89)`.

The answer 55 again, from 4 rounds of 3 multiplications each.

**Complexity boxes.** The loop is `O(n)`. Fast power is `O(log n)` matrix products, each a constant 8 multiplications: about 60 squarings and up to 60 products for `n ≤ 10^18`, so about 1000 multiplications per question and `2 · 10^7` for the largest test. Since we must at least look at every bit of `n`, `O(log n)` is the best possible.

## Writing The Solution

If the matrix and the loop are clear, the code is short. Sanity checks first:

- Is `n` read as a 64-bit integer?
- Does `R` start as the identity and `B` as `[[1, 1], [1, 0]]`?
- Is every entry of every product reduced modulo `M`?
- Are the matrix entries 64-bit, so the 2 products and their sum do not overflow?
- Is the answer the top-right entry, `R[0][1]`?
- Does `n = 0` print 0 without a special case?
- Is the output built in 1 string?

**Test it against the brute force.** For `n ≤ 50000` the loop is fast, so compare the 2 on random small `n` and on every `n` from 0 to 100. That finds a wrong entry (top-left gives `F(n + 1)`) at once. It does not find `int` overflow unless the values pass `2^31 − 1`, which happens from `n = 47`; our edge tests include `46, 47, 48` and `92, 93, 94` for exactly this.

**What the wrong entry looks like.** Reading `R[0][0]` prints `1, 1, 89` for Sample 1 instead of `0, 1, 55`: every answer is the next Fibonacci number. Another common shift is computing `B^(n − 1)` and reading the top-left entry, which is right for `n ≥ 1` but prints 1 for `n = 0`, because the loop with exponent `−1` never runs.

**A vector instead of an entry.** Some people prefer to multiply the final matrix by the start vector `(F(1), F(0)) = (1, 0)`: `B^n · (1, 0)` is `(F(n + 1), F(n))`, the first column of `B^n`. That is the same number as the top-right entry, because `B^n` is symmetric. Reading the entry directly saves the extra product, but the vector view is the one that generalises when the starting values are not 1 and 0, for example a sequence that starts with 2 and 1.

[[code-tabs]]

The C++, Java and C versions are the same program: 1 `mul` for 2 × 2 matrices and the fast power loop. The Python version keeps each matrix as 4 plain numbers and writes the product out by hand, because that runs about twice as fast as lists and a function call; the steps are the same. JavaScript is special in 2 ways: `n` up to `10^18` is above `2^53`, so its bits are read from a `BigInt`; and a product of 2 numbers near `10^9` is above `2^53` too, so `mulMod` splits one factor into 2 halves of 15 bits.

## Testing / Reflection

Let's run the code on Sample 1. We watch each bit of `n`, the result `R` and the squared base `B`.

[[visual:fibonacci-matrix-dry-run]]

For 0 the loop does not run. For 10 the base goes `B^2, B^4, B^8, B^16` while `R` picks up `B^2` and `B^8`, and the top-right entry of `R = B^10` is 55.

**Time complexity:** O(log n) per question, about 60 rounds of the loop, so O(q log n) in all, about `2 · 10^7` multiplications for the largest test, against `10^18` steps for 1 question of the loop.

**Space complexity:** O(1): 2 matrices of 4 numbers.

Interesting observations:

- **Fast power works for anything you can multiply associatively.** Numbers, matrices, and later permutations and polynomials. The loop never needs to know what it is multiplying.
- **The matrix holds 3 answers at once.** `B^n` contains `F(n − 1)`, `F(n)` and `F(n + 1)`, so neighbours come for free.
- **Order does not matter here, by luck of the problem.** Matrix products are not commutative in general: `X · Y` and `Y · X` can differ. But `R` and `P` are both powers of the same `B`, and powers of 1 matrix always commute, so `R · P` and `P · R` are equal in this loop. For a product of different matrices, keep the order the problem asks for.
- **The sequence modulo a prime repeats.** Modulo 1000000007 the pairs `(F(k), F(k + 1))` repeat with period `2000000016`, and `F(1000000008) ≡ 0`. Our output tests use `n` at multiples of `1000000008` (answer 0) and at `1` and `−1` steps from multiples of the period (answer 1).
- **No division, so no prime needed.** Unlike inverses, this method works for any modulus that keeps `2 · M^2` inside 64 bits, for example `10^9`.
- **The identity is the "1" of matrices.** Starting `R` at the identity is exactly like starting a number power at 1, and it is what makes `n = 0` correct without an `if`.
- **Speed in practice.** The largest test does about `2 · 10^7` multiplications. The C++ reference finishes it in a few tens of milliseconds, far inside the 1 second limit, and even the Python one, with its hand-written products, stays under 1 second.

How we tested it:

- The loop brute force checked every small test, up to `n = 50000`.
- `n = 0, 1, 2` check the starting values.
- `46, 47, 48` cross `2^31 − 1` and catch `int` entries; `92, 93, 94` cross `2^63 − 1` for a solution that skips the mod.
- `n` with every bit set (like `2^59 − 1`) make the loop do the most products.
- `n` near `10^18` and at multiples of `1000000008` check the largest inputs and the 0 answer.
- Any `n` near `10^18` catches the step-by-step loop.

Where did `1000000008` come from? For a prime `p` with `p mod 5` equal to 2 or 3, a classic result says `F(p + 1)` is a multiple of `p`. Here `1000000007 mod 5 = 2`, so `F(1000000008) ≡ 0`, and we checked it with the reference itself. Tests like this one are valuable because the expected output, 0, is easy to state and hard to get right by accident.

A few cases deserve a second look:

- `n = 0` is the case most often broken by "clever" shortcuts: `B^(n − 1)`, or a loop that starts at `k = 1`. The top-right entry of the identity handles it.
- `n = 1` runs the loop exactly once and ends with `R = B`. A loop that squares before it multiplies would give `B^2` here.
- Powers of 2 like `64` and `128` have a single 1 bit, so `R` is multiplied only once, at the very end. A bug in the "multiply" branch hides on all other bits.

Common mistakes:

- Looping `n` times.
- Reading the top-left entry, which is `F(n + 1)`.
- `int` matrix entries, or a product computed in 32 bits.
- Forgetting the mod on 1 of the 4 entries.
- Using `B^(n − 1)` and breaking `n = 0`.
- Using floating point and the golden ratio.

Related problems in this chapter: `repeated-squaring-steps` (squaring a number many times, the same loop with a number instead of a matrix), `power-tower-mod-prime` (fast power where the exponent itself is a power) and `geometric-sum-mod` (another sum that a fast power, or a small matrix, turns into `O(log n)`).

Interview follow-ups:

- **What about `T(k) = T(k − 1) + T(k − 2) + T(k − 3)`?** The same idea with a 3 × 3 matrix `[[1, 1, 1], [1, 0, 0], [0, 1, 0]]`. Each entry of a product is then a sum of 3 products, below `3 · M^2 ≈ 3 · 10^18`, still inside 64 bits.
- **What about `a(k) = 2 · a(k − 1) + 3 · a(k − 2)`?** The matrix becomes `[[2, 3], [1, 0]]`; the coefficients go in the top row.
- **What about the sum `F(0) + F(1) + ... + F(n)`?** It equals `F(n + 2) − 1`, so it is 1 more fast power and a `+ M` before the last `% M`.
- **What if the recurrence has a constant, `a(k) = a(k − 1) + a(k − 2) + 5`?** Add a third coordinate that is always 1: `(a(k), a(k − 1), 1)`, and a 3 × 3 matrix that adds 5 times it.
- **How would you check `F(10^18)` is right without a second method?** Use identities: for example `F(2k) = F(k) · (2F(k + 1) − F(k))` must hold for the values you compute, which catches most slips.
- **When is the plain loop the right answer?** When `n ≤ 10^6` or so and there are few questions; then it is simpler and has no matrix to get wrong. With many questions and `n ≤ 10^6`, fill a table of `F(0..n)` once and answer each question by a lookup.

**Revision card:** `B = [[1, 1], [1, 0]]`; `B^n = [[F(n + 1), F(n)], [F(n), F(n − 1)]]`; fast power from the identity with every entry mod `M`; answer `R[0][1]`; about 60 squarings; each entry is a sum of 2 products below `M^2`, so below `2.1 · 10^18`.

**When a recurrence is too long to walk, write 1 step as a matrix, and let fast power take the steps in powers of 2.**
