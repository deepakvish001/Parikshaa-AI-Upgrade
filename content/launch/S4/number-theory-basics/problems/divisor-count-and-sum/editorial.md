## Problem

**Given `q` numbers `x` up to 2 · 10^5, print for each one 2 numbers: how many divisors `x` has, and the sum of those divisors.**

```
Input:
4
8 1 4 6

Output:
4 15
1 1
3 7
4 12
```

The divisors of 8 are 1, 2, 4 and 8: there are 4 of them, and `1 + 2 + 4 + 8 = 15`. The number 1 has only itself. 4 has 1, 2 and 4, so 3 divisors with sum 7. 6 has 1, 2, 3 and 6, so 4 divisors with sum 12.

## Understand The Problem

Let's not jump to code. Counting the divisors of 1 number was a task in S2 and S3. Here the story is the same, a roll of ribbon of length `x` and 1 sample piece of every length that cuts it evenly, but there are up to 10^5 rolls. So let's be exact about the 2 numbers, and then count the work.

The task, piece by piece:

- **A divisor** of `x` is a whole number `d` from 1 to `x` with `x % d == 0`. Both 1 and `x` itself are divisors.
- **The first number** is how many divisors there are. Mathematicians write it `d(x)` or `τ(x)`. We will call our table `cnt`.
- **The second number** is their sum, written `σ(x)`. Our table is `sig`.
- **For a perfect square, the root is 1 divisor,** not 2. The divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18 and 36: 9 of them, an odd count, and 6 appears once. This is the classic trap in this problem.
- **The answers come in input order,** 1 line per roll.

The shape of the solution, before we know it:

```
read q and the lengths -> fill cnt[] and sig[] for every k up to the largest x -> print cnt[x] and sig[x] for each x
```

> **Note:** When you are asked for "something about the divisors" for many numbers, think of 2 directions. For each number, look for its divisors. Or for each possible divisor, look for the numbers it divides. The second direction is often much cheaper, and it is the idea of this problem.

### Questions about the input

- How many rolls? **From 1 to 10^5.**
- How long is a roll? **From 1 to 2 · 10^5 cm.** 1 is allowed.
- Sorted? **No,** and lengths can repeat.

### Questions about the output

- Is there always an answer? **Yes.** Every `x` has at least the divisor `x` itself, so the count is at least 1 and the sum at least `x`.
- How large can the count be? **At most 160,** reached by 166320 and by 196560.
- How large can the sum be? **At most 833280,** for 196560. Does it need 64 bits? We checked: **no.** The sum of divisors is always less than about 5 times the number here, so it stays far below `2^31 - 1 = 2147483647`. A 32-bit `int` is enough. If `x` could reach 10^9, the sum could pass `2^31 - 1`, and we would need `long long` / `long`.

Why is the limit 2 · 10^5 and not 10^6? The fast method below does about `M · ln M` steps for the largest value `M`. In C++ that is nothing even at 10^6, but in Python the same loop at 10^6 takes about 4 seconds on our machine. At 2 · 10^5 it takes about 0.4 seconds, so every language passes with room to spare.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `8 1 4 6` → `4 15`, `1 1`, `3 7`, `4 12`.

**Why this example?** It has 1 (a single divisor), a square (4), a power of 2 (8) and a number with 2 different primes (6). All are small enough to list every divisor, and 8 is small enough that we can also run the fast method on paper.

**Example 2:** `200000 196560 199999` → `42 496062`, `160 833280`, `2 200000`.

**Why this example?** It reaches the limit. 196560 has the largest sum allowed here, which tells us the type size. 199999 is prime: only 1 and itself, so the count is 2 and the sum is `199999 + 1 = 200000`. And `200000 = 2^6 · 5^5` has `(6 + 1) · (5 + 1) = 42` divisors.

**Example 3:** `36 49 12 2` → `9 91`, `3 57`, `6 28`, `2 3`.

**Why this example?** Two squares, 36 and 49. A method that pairs `d` with `x / d` and forgets that `6 · 6 = 36` uses the same divisor twice prints `10 97` for 36 and `4 64` for 49.

Let's start from index 0 and do 36 the S3 way, by pairing. Every divisor `d ≤ √36 = 6` comes with a partner `36 / d`:

- `d = 1`: partner 36. Count 2, sum 37.
- `d = 2`: partner 18. Count 4, sum 57.
- `d = 3`: partner 12. Count 6, sum 72.
- `d = 4`: partner 9. Count 8, sum 85.
- `d = 5`: `36 % 5 = 1`. Not a divisor.
- `d = 6`: partner `36 / 6 = 6`, the **same** number. Add it once: count 9, sum 91.

So 36 gives `9 91`. The pairing needs only `√x` steps, which is much better than trying all `x` values of `d`.

Observations:

- **Pairing costs `√x` per number.** For `x` near 2 · 10^5 that is about 447 steps.
- **With many numbers, this is repeated work.** The fact "3 divides 36" and "3 divides 39" are found separately, by 2 different queries, each with its own loop.
- **Every pair (divisor, number) is what we want to count.** `cnt[k]` is the number of pairs with `k` on the right; `sig[k]` adds the left sides.
- **We can list those pairs from the divisor's side.** The numbers that `d` divides are exactly `d, 2d, 3d, ...`. There is no test at all: every multiple is a hit.

### Brute force

The plain way handles each query on its own, with pairing:

```
for each x:
    c = 0, s = 0
    for d = 1 while d * d <= x:
        if x % d == 0:
            c = c + 1, s = s + d
            if d != x / d: c = c + 1, s = s + x / d
    print c, s
```

It is correct, including squares, because of the `d != x / d` check. But how slow is it? Up to 10^5 queries times about 447 steps is about **4.5 · 10^7 steps**. In C++ that passes. In Python it does not: our `wrong-sqrt-each.py` is exactly this program, and it takes about 5 seconds on 9 · 10^4 lengths near 2 · 10^5, against a 3-second limit. The very simplest brute force, trying every `d` from 1 to `x`, is far worse: up to `10^5 · 2 · 10^5 = 2 · 10^10` steps. That one is our `brute.py`, used only on small tests.

> **Note:** "It passes in C++" is not the bar. A good solution should pass in every language the judge offers. When the plain idea is borderline in C++, look for the precompute idea; it usually helps every language at once.

### Optimal

Turn the question around. Instead of "which `d` divide `x`?", ask **"which numbers does `d` divide?"** The answer is easy: `d, 2d, 3d, ...` up to `m`, the largest length in the input. So:

```
for d = 1 to m:
    for k = d, 2d, 3d, ... while k <= m:
        cnt[k] = cnt[k] + 1
        sig[k] = sig[k] + d
```

After this, `cnt[k]` is the number of divisors of `k`, and `sig[k]` is their sum, for **every** `k` up to `m` at once. Each query is 2 lookups.

Is that not 2 nested loops, so `m^2`? No. The inner loop for `d` runs `m / d` times. So the total is

```
m/1 + m/2 + m/3 + ... + m/m = m · (1 + 1/2 + 1/3 + ... + 1/m)
```

The sum in brackets is the **harmonic sum**, and it grows like `ln m`: for `m = 2 · 10^5` it is about 12.8. So the whole walk is about `2 · 10^5 · 12.8 ≈ 2.6 · 10^6` steps. That is **O(M log M)**, and it is the same "walk the multiples" pattern as the sieve, but for every `d`, not only for primes.

Let's walk Example 1 with `m = 8`. The tables start at 0.

- `d = 1`: multiples 1, 2, ..., 8. Every `k` gets `cnt += 1`, `sig += 1`.
- `d = 2`: multiples 2, 4, 6, 8. They get `cnt += 1`, `sig += 2`.
- `d = 3`: multiples 3, 6.
- `d = 4`: multiples 4, 8.
- `d = 5`, 6, 7, 8: only themselves.

The tables at the end:

```
k:      1  2  3  4  5  6   7   8
cnt[k]: 1  2  2  3  2  4   2   4
sig[k]: 1  3  4  7  6  12  8  15
```

Check `k = 6`: it was reached by `d = 1, 2, 3, 6`, so `cnt[6] = 4` and `sig[6] = 1 + 2 + 3 + 6 = 12`. And `k = 4`, a square: reached by `d = 1, 2, 4`, each **once**. The walk visits each pair (divisor, number) exactly once, so the square root problem simply does not exist here. The queries 8, 1, 4, 6 read `4 15`, `1 1`, `3 7` and `4 12`.

**Why is it correct?** A pair `(d, k)` with `d` dividing `k` and `k ≤ m` means `k = d · j` for some `j ≥ 1`. The inner loop for that `d` visits exactly the numbers `d · 1, d · 2, ...` up to `m`, so it visits `k` exactly once. So every divisor of every `k` is added exactly once to `cnt[k]` and to `sig[k]`.

Now the tempting wrong turns.

The first comes from the prime sieve. There, we never cross out `p` itself, so the walk starts at `2p` (or `p · p`). It is easy to copy that habit and start this walk at `2d`. **This gives the wrong answer!** Here `d` **is** a divisor of `d`: every number divides itself. Starting at `2d` means no `k` ever receives the divisor `k`, so every count is 1 too small and every sum is too small by `k`. Example 1 shows it on the first line: 8 would print `3 7`. Our `wrong-skip-self.py` makes this slip. The lesson: a pattern from one problem carries its own small rules; check each rule against the new meaning.

The second wrong turn is a clever speed-up done half right. Since divisors come in pairs, we could walk only `d ≤ √m`, and for each multiple `k = d · j` with `j ≥ d`, add **both** `d` and `j`:

```cpp
for (long long d = 1; d * d <= m; d++)
    for (long long k = d * d; k <= m; k += d) {
        cnt[k] += 2;
        sig[k] += d + k / d;
    }
```

That is fewer steps, and it is correct for every pair with `d < j`. But when `k = d · d`, the 2 halves are the same number, and it is added twice. 36 gets the divisor 6 twice: `10 97` instead of `9 91`. Our `wrong-square-twice.cpp` does this; Example 3 catches it. The fix is `if (k == d * d) { cnt[k] += 1; sig[k] += d; } else { ... }`. It is the same square trap as in the per-number pairing, now inside a sieve.

> **Note:** Every time you use the pair `(d, x / d)`, ask "what if they are equal?" It happens exactly for perfect squares, and squares are always in the tests.

**C++: the walk over all `d`, then 2 lookups per query.**

```cpp
vector<int> cnt(m + 1, 0), sig(m + 1, 0);
for (int d = 1; d <= m; d++) {
    int top = m / d;
    for (int k = d; k <= top * d; k += d) {
        cnt[k]++;
        sig[k] += d;
    }
}
// for one roll x:
out += to_string(cnt[x]) + " " + to_string(sig[x]) + "\n";
```

`top = m / d` is the number of multiples of `d` up to `m`, and `top * d` is the last one, at most `m`. Writing `k <= m` works just as well; we keep `top` because it names the count we just used in the harmonic sum.

**Java: the same with `int[]`.**

```java
int[] cnt = new int[m + 1];
int[] sig = new int[m + 1];
for (int d = 1; d <= m; d++) {
    int top = m / d;
    for (int k = d; k <= top * d; k += d) {
        cnt[k]++;
        sig[k] += d;
    }
}
// for one roll x:
out.append(cnt[x]).append(' ').append(sig[x]).append('\n');
```

`int` is safe for `sig` here, as we checked: at most 833280. Java's `int[]` starts at 0, so no fill is needed.

## Writing The Solution

If the walk is clear, this part is short. Sanity checks first:

- Does the walk start at `k = d`, not at `2d`?
- Does it go up to the **largest** length `m`?
- Is `sig[k] += d` adding the divisor `d`, not the multiple `k`?
- Is the type of `sig` large enough (here `int`, at most 833280)?
- Do we print the count first, then the sum, with 1 space?
- Does `x = 1` print `1 1`?

[[code-tabs]]

All 5 programs read every length first to find `m`, run the walk over every `d` from 1 to `m`, and print `cnt[x]` and `sig[x]` for each roll. Python's inner loop is a plain loop over `range(d, top * d + 1, d)`: about 2.6 · 10^6 steps in all, around 0.4 seconds. C and JavaScript use the same walk with `k <= m`.

## Testing / Reflection

Let's run the code on Example 1 and watch each `d` reach its multiples.

[[visual:divisor-walk-dry-run]]

`d = 1` reaches all 8 numbers, `d = 2` reaches 4, `d = 3` and `d = 4` reach 2 each, and `d = 5` to `d = 8` reach only themselves: `8 + 4 + 2 + 2 + 1 + 1 + 1 + 1 = 20` steps, close to `8 · (1 + 1/2 + ... + 1/8) ≈ 21.7`. Then each roll is 2 lookups.

**Time complexity:** O(M log M + q), where `M` is the largest length. The walk is the harmonic sum, about `M · ln M` steps; each query is O(1). For `M = 2 · 10^5` that is about 2.6 · 10^6 steps, against about 4.5 · 10^7 for pairing per query.

**Space complexity:** O(M) for `cnt` and `sig`, 2 arrays of 2 · 10^5 `int` values, under 2 MB.

Interesting observations:

- **Turning "divisors of `x`" into "multiples of `d`" removes every test.** No `%` is needed at all: each multiple is a hit.
- **The harmonic sum makes 2 nested loops cheap.** `m/1 + m/2 + ... ≈ m ln m`, not `m^2`.
- **The walk counts each pair once, so squares are safe.** Only the paired speed-up brings the square trap back.
- **The same walk computes other "sum over divisors" functions.** Change what you add: `sig[k] += d * d` gives the sum of squares of divisors.
- **The type check is part of the solution.** Here 833280 fits an `int`; with `x` up to 10^9 it would not.

How we tested it:

- The brute force, trying every `d` from 1 to `x`, checked every small test.
- Every test catches the walk that starts at `2d`, because every number loses itself.
- Tests full of squares (4, 9, ..., 447^2 = 199809) catch the pair walk that counts the root twice.
- Tests with the numbers that have the most divisors near 2 · 10^5, and with lengths near the limit, make the per-query pairing in Python too slow.
- 196560 checks the largest sum, and 1 checks the smallest line, `1 1`.

Common mistakes:

- Starting the walk at `2d` or `d · d`, the sieve habit.
- Counting the root of a square twice in a pair walk.
- Adding `k` instead of `d` to `sig[k]`.
- Building the tables only up to the first or last query instead of the largest.
- Pairing per query in Python, which is correct but too slow.
- Using a type too small when the limits grow (`int` for sums near 10^9 numbers).

Related problems in this chapter: `prime-count-queries` (the sieve, which walks multiples of primes only), `spf-factor-lines` (factorizations, from which the count and the sum also follow), `reduced-fractions-up-to-n` (the same walk to compute Euler's totient for every number), and `divisor-count-sum-to-n` (the total of `d(i)` for all `i` up to 10^12, where even a table is too big).

Interview follow-ups:

- **Can you get the count and sum from the factorization instead?** Yes. If `x = p1^e1 · p2^e2 · ...`, then the count is `(e1 + 1) · (e2 + 1) · ...` and the sum is the product of `1 + p + p^2 + ... + p^e` over the primes. With an SPF table that is O(log x) per query.
- **What if `x` goes up to 10^7?** In C++ the walk is about 1.6 · 10^8 steps, still under a second; the SPF route is faster still. In Python, use the SPF route.
- **What if `x` goes up to 10^12, for a few numbers?** No table: pair divisors up to `√x = 10^6` for each number, or factorize by the primes up to 10^6.
- **Which number up to `n` has the most divisors?** Fill `cnt` with the walk, then take the maximum. Such "highly composite" numbers have many small primes.
- **How do you find all perfect numbers up to `n`?** Fill `sig`, and keep the `k` with `sig[k] == 2 · k`, like 6 and 28.

**Revision card:** for `d = 1..m`, for `k = d, 2d, ... ≤ m`: `cnt[k] += 1`, `sig[k] += d`; start at `d`; work `m/1 + m/2 + ... ≈ m ln m`; answer `cnt[x] sig[x]`; sum at most 833280, `int` is fine; O(M log M + q).

**When many numbers ask "who divides me?", let every divisor walk to its multiples instead: the harmonic sum keeps it cheap, and each pair is counted exactly once.**
