## Problem

**Given `n` numbers `a[1..n]`, each up to `10^6`, count the pairs `i < j` whose product `a[i] · a[j]` is a perfect square.**

```
Input:
7
2 8 3 12 5 1 4

Output:
3
```

The winning pairs are `2 · 8 = 16`, `3 · 12 = 36` and `1 · 4 = 4`. Every other pair, such as `2 · 3 = 6` or `8 · 12 = 96`, is not a perfect square, so the answer is 3.

## Understand The Problem

Let's not jump to code. First, what exactly is a perfect square? It is a whole number `r · r`: 1, 4, 9, 16, 25, 36, and so on. We need to count pairs of **positions** `i < j`, not pairs of different values: in Sample 2, `6 6 6 6`, every 2 of the 4 cards make 36, so there are 6 pairs even though there is only 1 value.

The input has up to `10^5` numbers, so there are up to `10^5 · (10^5 - 1) / 2`, about `5 · 10^9`, pairs. Each product is up to `10^12`. So a solution that looks at each pair is out of the question; we need to look at each **number** once and still know which pairs work.

The key is to look at numbers through their primes. Write each number as a product of primes with exponents: `12 = 2^2 · 3`, `18 = 2 · 3^2`, `16 = 2^4`, `50 = 2 · 5^2`.

**A number is a perfect square exactly when every prime in it has an even exponent.** `36 = 2^2 · 3^2` is a square; `12 = 2^2 · 3^1` is not, because the exponent of 3 is odd. Why? If `x = r · r`, each prime of `r` appears in `x` twice as often as in `r`, so its exponent is even. And if every exponent is even, take half of each to build `r`.

When we multiply 2 numbers, the exponents of each prime **add**. So `x · y` is a perfect square exactly when, for every prime, the exponent in `x` plus the exponent in `y` is even, which means **the 2 exponents have the same parity** (both even or both odd).

> **Note:** Parity problems about products almost always reduce to "which primes have an odd exponent". Even exponents can be thrown away, because they never change whether a product is a square. This is the whole idea of the square-free part below.

The shape of the solution, before we know it:

```
sieve smallest prime factors up to 10^6 -> reduce each a[i] to its square-free part -> count equal parts -> print 1 number
```

### Questions about the input

- How many numbers? **From 1 to `10^5`.** With 1 number there is no pair.
- How big is each number? **From 1 to `10^6`.** 1 is allowed, and 1 is a perfect square.
- Can numbers repeat? **Yes,** and equal numbers always pair up, because `x · x` is a square.
- Is the order important? **Only to say that `i < j`**: each unordered pair of positions is counted once.

### Questions about the output

- How many numbers to print? **Exactly 1, the count.**
- Can it be 0? **Yes,** for example with `2 3 5 7`, or with `n = 1`.
- How big can it get? If all `10^5` numbers are equal, every pair counts: `10^5 · 99999 / 2 = 4999950000`. **That is past `2,147,483,647`, so the count needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** `2 8 3 12 5 1 4` → `3`.

**Why this example?** It has 3 kinds of winning pairs: 2 non-squares with the same "leftover" prime (`2` and `8 = 2^3`), 2 non-squares where one has an extra square (`3` and `12 = 2^2 · 3`), and 2 squares (`1` and `4`). And 5 pairs with nothing.

**Example 2:** `6 6 6 6` → `6`.

**Why this example?** Equal numbers always pair, and the count is about positions: 4 cards give `4 · 3 / 2 = 6` pairs. It is the small version of the test that breaks a 32-bit count.

**Example 3:** `16 1 9 18 2 50` → `6`.

**Why this example?** `16 = 2^4` has a prime with exponent 4, an even number bigger than 2, so it must be treated exactly like 1. `18`, `2` and `50` share only the odd prime 2, even though `18` also has 3 and `50` also has 5. It catches 2 different wrong ways of reducing a number.

**Example 4:** `12 18 6` → `0`.

**Why this example?** All 3 use exactly the primes 2 and 3, but with different exponents: `12 = 2^2 · 3`, `18 = 2 · 3^2`, `6 = 2 · 3`. `12 · 18 = 216 = 2^3 · 3^3` is not a square, `12 · 6 = 72` and `18 · 6 = 108` are not either. Having the same primes is not enough; the parities must match.

Let's start from `i = 1` and solve Example 1 by hand, writing each number by its primes and marking the odd exponents:

| card | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| a | 2 | 8 | 3 | 12 | 5 | 1 | 4 |
| primes | 2^1 | 2^3 | 3^1 | 2^2 · 3^1 | 5^1 | (none) | 2^2 |
| odd exponents | 2 | 2 | 3 | 3 | 5 | (none) | (none) |

Now look at the last row. 2 numbers multiply to a square exactly when they have the same set of primes with an odd exponent. Cards 1 and 2 both have `{2}`. Cards 3 and 4 both have `{3}`. Cards 6 and 7 both have nothing. Card 5 is alone with `{5}`. So 3 pairs.

Observations:

- **Only the primes with an odd exponent matter.** Multiply them together to get 1 number, the **square-free part** of `x`. For `12` it is 3, for `8` it is 2, for `16` it is 1, for `50` it is 2, for `999983` (a prime) it is the number itself.
- **`x · y` is a square exactly when `x` and `y` have the same square-free part.** Same part means the same set of odd primes, which means every prime has the same parity in both, which means every sum is even.
- **Another way to see it:** `x = core(x) · s^2` for some whole `s`, where `core(x)` is the square-free part. Then `x · y = core(x) · core(y) · (s · t)^2`, and that is a square exactly when `core(x) · core(y)` is a square. 2 square-free numbers multiply to a square only if they are equal.
- **So the problem becomes: count pairs of equal values** in the list of square-free parts. A group of `c` equal parts gives `c · (c - 1) / 2` pairs.

**A wrong turn first.** "Square-free part" sounds like "remove the square factors", so someone writes: for each `d` from 2 up, if `d · d` divides `x`, divide it out. That loop divides out `d · d` **once**. For `16`, it sees that 4 divides 16 and makes it 4. Then `d = 3`, and `9 > 4`, so it stops. The result is 4, not 1. **But this gives the wrong answer!** In Example 3, `16` would have part 4 and no longer pair with `1` and `9`, so the count drops from 6 to 4. **Lesson: remove each prime in pairs until its exponent is 0 or 1. Count the exponent, then look at its parity; do not just divide once.**

**A second wrong turn.** Someone remembers "only the primes matter" and keeps every prime of `x` once, its **radical**: `12 → 2 · 3 = 6`, `18 → 6`, `8 → 2`, `4 → 2`. In Example 4, `12` and `18` both become 6 and would be counted as a pair, but `216` is not a square. In Example 1 the radical even gets the right count, 3, by luck: it misses `3 · 12` and `1 · 4`, and wrongly counts `2 · 4 = 8` and `8 · 4 = 32`. Two errors cancel. **Lesson: the parity of the exponent is the information we need, not just whether the prime is there. A sample that passes can hide 2 mistakes that cancel.**

### Brute force

The plain way tests every pair:

```
pairs = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        p = a[i] * a[j]          (up to 10^12, so 64-bit)
        r = isqrt(p)
        if r * r == p: pairs++
print pairs
```

It is clearly correct: it checks the definition directly, with an exact integer square root (a floating `sqrt` with a fix-up, as in the other problems of this chapter).

How slow is it? `n = 10^5` gives about `5 · 10^9` pairs, and each needs a multiplication and a square root. On our machine the C++ version takes about 33 seconds on such a test, against a 1 second limit. It is a fine checker for `n` up to about 2000.

Where is the waste? The test "is `a[i] · a[j]` a square?" only depends on 1 small fact about each number, its square-free part. The brute force recomputes the question from scratch for every pair, instead of computing that fact once per number.

### Optimal

The solution has 3 steps.

**Step 1: a smallest-prime-factor sieve up to `10^6`.** `spf[x]` is the smallest prime that divides `x`. Build it like the sieve of Eratosthenes: for each `i` from 2 up, if `spf[i]` is still 0, then `i` is a prime; walk its multiples `i, 2i, 3i, ...` and set `spf[j] = i` wherever `spf[j]` is still 0. Since we visit primes in increasing order, the first prime that reaches `j` is its smallest. The walk costs about `M · (1/2 + 1/3 + 1/5 + ...)`, roughly `3 · 10^6` steps for `M = 10^6`.

**Step 2: the square-free part of each number, in `O(log x)`.** Repeatedly take `p = spf[y]`, divide `y` by `p` as long as it divides and count the exponent `e`. If `e` is odd, multiply `core` by `p`. Stop when `y = 1`. Each division at least halves `y`, so there are at most about 20 divisions for `x ≤ 10^6`.

**Why the sieve, and not trial division for each number?** Trial division finds the primes of `x` by trying every `d` up to `√x`, so up to 1000 tries for `x ≤ 10^6`. For `10^5` numbers that is up to `10^8` tries, most of them failing. The sieve pays about `3 · 10^6` steps once, and after that each number costs only as many divisions as it has prime factors, at most about 20. With many numbers to factorize and a small range of values, the sieve wins clearly; that is the same trade as in the other sieve problems of this chapter. With only a few numbers, or values far beyond `10^7`, trial division would be the better choice.

**Step 3: count equal parts.** The square-free part of `x` is at most `x`, so it fits in an array `cnt` of size `10^6 + 1`. Walk the numbers in order. For each one, the number of earlier cards with the same part, `cnt[core]`, is exactly the number of new pairs that end at this card. Add it to `pairs`, then increase `cnt[core]`. This gives the same total as `c · (c - 1) / 2` per group, because a group of `c` cards adds `0 + 1 + ... + (c - 1)`.

Let's walk Example 1:

| card | a | core | cnt[core] before | pairs after |
|---|---|---|---|---|
| 1 | 2 | 2 | 0 | 0 |
| 2 | 8 | 2 | 1 | 1 |
| 3 | 3 | 3 | 0 | 1 |
| 4 | 12 | 3 | 1 | 2 |
| 5 | 5 | 5 | 0 | 2 |
| 6 | 1 | 1 | 0 | 2 |
| 7 | 4 | 1 | 1 | 3 |

For `12`: `spf[12] = 2`, and 2 divides 12 twice (`12 → 6 → 3`), so `e = 2`, even, skip. Then `spf[3] = 3`, `e = 1`, odd, `core = 3`. For `8`: `spf[8] = 2`, `e = 3`, odd, `core = 2`. For `4`: `e = 2`, even, `core = 1`. For `1`: the loop does not run, `core = 1`.

Example 4, `12 18 6`, shows how the parts keep the parity: `12 = 2^2 · 3` gives 3, `18 = 2 · 3^2` gives 2, and `6 = 2 · 3` gives 6. 3 different parts, so no pair, and the count stays 0. The radical would have made all 3 of them 6 and counted 3 pairs.

And Example 3, `16 1 9 18 2 50`: the parts are `1, 1, 1, 2, 2, 2` (`16 = 2^4` has an even exponent; `18 = 2 · 3^2` keeps only 2; `50 = 2 · 5^2` keeps only 2). The running count adds `0, 1, 2, 0, 1, 2`, which is 6.

**C++.**

```cpp
vector<int> spf(mx + 1, 0);
for (int i = 2; i <= mx; i++) {
    if (spf[i]) continue;
    for (long long j = i; j <= mx; j += i)
        if (!spf[j]) spf[j] = i;
}
vector<int> cnt(mx + 1, 0);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    int core = 1, y = a[i];
    while (y > 1) {
        int p = spf[y], e = 0;
        while (y % p == 0) { y /= p; e++; }
        if (e % 2 == 1) core *= p;
    }
    pairs += cnt[core];
    cnt[core]++;
}
```

`mx` is the largest value in the input, so the sieve is only as big as it needs to be. `j` is `long long` only as a habit; here `j ≤ 10^6 + i` fits in an `int` too. `pairs` must be `long long`.

**Java.**

```java
int[] spf = new int[mx + 1];
for (int i = 2; i <= mx; i++) {
    if (spf[i] != 0) continue;
    for (long j = i; j <= mx; j += i)
        if (spf[(int) j] == 0) spf[(int) j] = i;
}
int[] cnt = new int[mx + 1];
long pairs = 0;
for (int i = 0; i < n; i++) {
    int core = 1, y = a[i];
    while (y > 1) {
        int p = spf[y], e = 0;
        while (y % p == 0) { y /= p; e++; }
        if (e % 2 == 1) core *= p;
    }
    pairs += cnt[core];
    cnt[core]++;
}
```

2 `int` arrays of size `10^6 + 1` take about 8 MB, well within 256 MB. A Java `int` for `pairs` would wrap around without any error, so `long` is a must.

**Why is it correct?** By unique factorization, every `x` is `core(x) · s^2` with `core(x)` square-free, and `core(x)` is the product of the primes with an odd exponent. `x · y` is a square iff every prime has an even total exponent iff every prime has the same parity in `x` and `y` iff `core(x) = core(y)`. The counting step adds, for each card, the number of earlier cards with the same core, so each pair `i < j` with equal cores is counted exactly once, at card `j`.

**Complexity boxes.** All pairs is `O(n^2)`. Could sorting help? We could sort the cores and count runs of equal values in `O(n log n)`; that works too, but the array count is simpler and linear. The sieve is `O(M log log M)` once, each factorization is `O(log M)`, and the count is `O(1)` per card: in all about `3 · 10^6 + 2 · 10^6` simple steps.

## Writing The Solution

If the square-free part is clear, the code is short. Sanity checks first:

- Does the sieve reach the largest value in the input?
- Does the factorization count the full exponent of each prime and keep it only if it is odd?
- Is `1` handled? Its core is 1, and the loop must not touch `spf[1]`.
- Is `cnt[core]` added **before** it is increased, so a card does not pair with itself?
- Is `pairs` 64-bit?
- Is the input read fast? 1 line of `10^5` numbers is up to 800 KB.

**What the int overflow looks like.** With `10^5` equal cards the answer is 4999950000. A Java `int` wraps around once and the program prints `4999950000 - 2^32 = 704982704`, a perfectly ordinary-looking wrong number. Our hidden tests include `10^5` equal cards, and `10^5` perfect squares, which also pair with each other.

**A second way to count.** Instead of the running count, you can collect all the parts in a list, sort it, and walk the runs of equal values. A run of length `c` gives `c · (c - 1) / 2` pairs. For Example 3 the sorted parts are `1 1 1 2 2 2`: 2 runs of length 3, so `3 + 3 = 6`. This costs `O(n log n)` for the sort, and it needs no array of size `10^6`, which helps when the parts can be large (for example with values up to `10^12`, where a hash map or a sort replaces the array). Here both ways are fast; the running count is shorter and makes the dry run easy to follow. Whichever you choose, compute `c · (c - 1) / 2` in 64 bits: `c` can be `10^5`, and `c · (c - 1)` is about `10^10`.

**Test it against the brute force.** For `n` up to 2000 the all-pairs check is fast in Python with `math.isqrt`. Comparing it with the fast solution on random inputs with small values (1 to 50, so that many pairs exist), on values with 4th and 6th powers like `16, 81, 64`, and on values that share primes with different exponents like `12, 18, 24` catches both reduction mistakes above at once. Random values up to `10^6` alone are not enough: most of them have no partner at all, and the answer is close to 0 whatever the code does.

**About Python speed.** A Python loop that walks every multiple of every prime up to `10^6` takes about a second by itself. The Python reference uses a trick instead. It finds the primes up to `√M = 1000` and goes through them **from the largest down**, writing `p` onto every multiple of `p` from `p · p` on with 1 slice assignment, `spf[p * p::p] = [p] * ...`, which runs in C. The smallest prime of each number is written last, so it is the one that stays. A number with no prime factor up to 1000 is never written to, and keeps `spf[x] = x`: it is a prime. The whole table takes a fraction of a second.

[[code-tabs]]

The C++ and Java code match: read the numbers and their maximum, build the smallest-prime-factor sieve, then for each card compute its square-free part, add the number of earlier cards with that part, and count this card. The C version is the same with `calloc` arrays. In JavaScript, the count stays below `5 · 10^9`, far under `2^53`, so a plain number is exact.

## Testing / Reflection

Let's run the code on Sample 1. For each card we watch its square-free part, how many earlier cards share it, and the running count of pairs.

[[visual:square-pairs-dry-run]]

The parts are `2, 2, 3, 3, 5, 1, 1`. Cards 2, 4 and 7 each find 1 earlier card with the same part, so the count goes `0, 1, 1, 2, 2, 2, 3`.

**Time complexity:** `O(M log log M)` for the sieve with `M` the largest value, plus `O(log M)` per card for its square-free part and `O(1)` for the count: `O(M log log M + n log M)` in all, a few million steps. The brute force needs about `5 · 10^9`.

**Space complexity:** `O(M)` for the sieve and the count array, about 8 MB for `M = 10^6`.

Interesting observations:

- **A product question became an equality question.** Once each number is reduced to its square-free part, "product is a square" means "parts are equal", and counting equal values is easy.
- **Exponents modulo 2 are all that matter.** You can think of each number as a set of odd primes; multiplying 2 numbers is then like taking the XOR of the 2 sets, and a square is the empty set.
- **The smallest-prime-factor sieve factorizes in `O(log x)`.** With `10^5` numbers that is much faster than trial division up to `√x` for each.
- **Counting as you go avoids a second pass.** Adding `cnt[core]` before increasing it counts each pair once, at its later card.
- **2 bugs can cancel on a small sample.** The radical gets Sample 1 right for the wrong reasons; good tests use inputs that pull the mistakes apart.

How we tested it:

- The brute force, testing every pair with `isqrt`, checked every test with `n` up to 2000.
- `16, 81, 64, 256, 1296` and other even powers above 2 catch dividing out `p^2` only once.
- `12, 18, 24, 54, 72` and other numbers with the same primes and different exponents catch the radical.
- `n = 1` and lists with no pair give 0; 6 squares give 15, every pair.
- `10^5` equal cards give 4999950000 pairs and break a 32-bit count.
- `10^5` cards in total make the all-pairs loop about 30 times over its limit.
- Primes near `10^6` check that a large prime with nothing below 1000 keeps itself as its part.

Common mistakes:

- Dividing out `p · p` once instead of looking at the full exponent.
- Keeping every prime once (the radical) instead of only the odd ones.
- Counting the pairs in a 32-bit `int`.
- Adding `cnt[core]` after increasing it, which pairs each card with itself.
- Using a floating `sqrt` of the product in a pairwise check without a fix-up.
- Sieving only up to `√M` and forgetting that a number may have 1 prime factor above it.

Related problems in this chapter: `spf-factor-lines` (the same smallest-prime-factor sieve, printing each factorization), `max-gcd-pair` (another pair question over values up to `10^6`, solved by walking multiples instead of pairs) and `exactly-k-prime-factors` (a sieve that counts the distinct primes of every number).

Interview follow-ups:

- **What if the product of 2 numbers must be a perfect cube?** Look at exponents modulo 3 instead of 2. Reduce each `x` to its signature (each prime with its exponent mod 3) and to the partner signature it needs (each exponent `e` replaced by `(3 - e) mod 3`). Then count, for each card, the earlier cards whose signature equals its partner. Equality is gone, but a hash map of signatures still does the job.
- **What if the question is per range `[l, r]` of the array?** Then you need the count of equal pairs inside a range, which leads to offline techniques such as Mo's algorithm in a later stage.
- **What if values go up to `10^12`?** A sieve that big is impossible. Trial division by primes up to `10^4` removes small primes; what is left is 1, a prime, a square of a prime or a product of 2 big primes, and only the square case needs care.
- **What if you must output 1 winning pair, not the count?** Store the first index seen for each core; the first time a core repeats, print the stored index and the current one.

- **What if a card may also pair with itself (`i ≤ j`)?** Every `x · x` is a square, so each card adds exactly 1 more pair: print `pairs + n`. It is a good check that you understood why the running count adds `cnt[core]` before increasing it.
- **What if the numbers can be 0?** `0 · y = 0 = 0 · 0` is a perfect square for every `y`, so a 0 pairs with every other card. Count the zeros `z` apart: they add `z · (n - z)` pairs with the other cards plus `z · (z - 1) / 2` among themselves, and the rest is counted as before.

**Revision card:** core(x) = product of the primes with an odd exponent; `x · y` is a square iff `core(x) = core(y)`; smallest-prime-factor sieve to `10^6`, `O(log x)` per value; `pairs += cnt[core]`, then `cnt[core]++`; 64-bit count.

**When a question is about a product of 2 numbers, reduce each number to the part that can change the answer; then the pair question often becomes a simple count of equal values.**
