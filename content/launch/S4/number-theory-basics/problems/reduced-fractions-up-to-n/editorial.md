## Problem

**Given `q` values of `n`, each up to 10^6, print for each one how many fractions `a/b` with `1 ≤ a < b ≤ n` are in lowest terms, that is, have `gcd(a, b) = 1`.**

```
Input:
3
6
1
4

Output:
11
0
5
```

For `n = 4` the cards are `1/2, 1/3, 2/3, 1/4, 3/4`. `2/4` is missing because it equals `1/2`. That is 5. For `n = 6` we add `1/5, 2/5, 3/5, 4/5` and `1/6, 5/6`, so 11. For `n = 1` there is no fraction at all.

## Understand The Problem

Let's not jump to code. First let's see what we are counting, and why the limits make it a precompute problem.

A card is a pair `(a, b)` with `1 ≤ a < b ≤ n` and `gcd(a, b) = 1`. Each such pair is a different number between 0 and 1, and every fraction between 0 and 1 with bottom at most `n` appears exactly once in its lowest form. So we count **pairs, not values with repeats**.

The details that decide the output:

- **`a < b` strictly.** `1/1` is not a card. `0/b` is not a card either, since `a ≥ 1`.
- **Lowest terms means `gcd(a, b) = 1`.** `2/4`, `3/6`, `4/6` are not cards.
- **Many questions share the same work.** The answer for `n` is the answer for `n - 1` plus the cards with bottom exactly `n`.
- **The answers are big.** About 0.3 · `n^2`, which is about 3 · 10^11 for `n = 10^6`.

The shape of the solution, before we know it:

```
for every b up to max n: count tops a < b with gcd 1 -> running totals -> each query reads 1 total
```

> **Note:** In S1 and S2 you met this count for 1 small `n` (the problems `coprime-pairs-count` and `coprime-pairs-up-to-n`, with `n ≤ 2000`), where checking every pair with a gcd is fine. Here `n` goes to 10^6 and there are up to 5 · 10^4 questions. When the limits grow like that, the question is no longer "how do I count?" but "what table do I build once?"

### Questions about the input

- How many questions? **From 1 to 5 · 10^4.**
- How large is `n`? **From 1 to 10^6.**
- Can `n` be 1? **Yes,** and the answer is 0.
- Can the same `n` repeat, or come in any order? **Yes.** Each question is answered on its own.

### Questions about the output

- How large can an answer be? **303963552391 for `n = 10^6`,** far above 2^31 - 1, so it needs a 64-bit type.
- Can an answer be 0? **Yes,** only for `n = 1`.
- Can several outputs be right? **No.** Each answer is a count.

Short questions, but they decide the type, the special case and the plan: 1 table, many lookups.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, 1, 4` → `11, 0, 5`.

**Why this example?** It is small enough to list every card, and it has `n = 1`, which has no card. It also asks for a smaller `n` after a larger `n`, which a table answers at once.

**Example 2:** `n = 10, 100, 2` → `31, 3043, 1`.

**Why this example?** It shows the growth: 31 cards for 10, 3043 for 100, so about 0.3 · `n^2`. With `n = 10^6` that rate gives about 3 · 10^11, a clear signal for 64 bits.

**Example 3:** `n = 12, 13` → `45, 57`.

**Why this example?** 13 is a prime, so every top from 1 to 12 is coprime with it: going from 12 to 13 adds exactly 12 cards. This is the first hint that the count per bottom depends on the primes of the bottom.

Let's start from index 0 on Example 1 and group the cards by their bottom `b`:

- `b = 2`: tops 1. `1/2`. **1 card.**
- `b = 3`: tops 1, 2. Both coprime with 3. **2 cards.**
- `b = 4`: tops 1, 2, 3. 2 shares the factor 2 with 4. **2 cards** (`1/4, 3/4`).
- `b = 5`: tops 1 to 4, all coprime with the prime 5. **4 cards.**
- `b = 6`: tops 1 to 5. 2, 3 and 4 share a factor with 6. **2 cards** (`1/6, 5/6`).

Running totals: 1, 3, 5, 9, 11. So `n = 4` gives 5, `n = 6` gives 11, and `n = 1` gives 0, before any bottom.

The count of tops for a bottom `b` has a name: **Euler's phi**, `phi(b)` = how many `a` in `1..b` have `gcd(a, b) = 1`. (For `b ≥ 2` the top `a = b` is never coprime, so "in `1..b`" and "in `1..b-1`" give the same count.) So:

```
answer(n) = phi(2) + phi(3) + ... + phi(n)
```

Observations:

- **The answer is a prefix sum of phi.** Build `pre[b] = pre[b - 1] + phi[b]` once and each question is 1 lookup.
- **phi of a prime `p` is `p - 1`.** Every smaller top is coprime with it, as Example 3 shows.
- **phi depends only on the distinct primes of `b`:** `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...` over the distinct primes `p_i` of `b`. For 6: `6 · (1/2) · (2/3) = 2`. For 4: `4 · (1/2) = 2`. Each prime "removes" the fraction `1/p` of the tops, its multiples.
- **phi(1) = 1,** because `gcd(1, 1) = 1`, but `1/1` is not a card. So the sum starts at `b = 2`.

### Brute force

The direct way counts each bottom with gcds:

```
for b = 2 to N:
    c = 0
    for a = 1 to b - 1:
        if gcd(a, b) == 1: c = c + 1
    pre[b] = pre[b - 1] + c
answer each n with pre[n]
```

It is clearly correct, and with a table it already answers every question in O(1). The problem is building the table: about `N^2 / 2` gcds. For `N = 10^6` that is **5 · 10^11 gcds**, each a few dozen steps. Without the table it is even worse: 5 · 10^4 questions, each recounting up to 5 · 10^11 pairs. This is our `brute.py`, run only on small tests.

A middle way computes `phi(b)` for each `b` from its prime factors by trial division up to sqrt(`b`). That is about `N · sqrt(N) = 10^9` steps for `N = 10^6`: better, but still too slow, especially in Python.

> **Note:** When a function like phi has to be known for every number up to `N`, do not compute it number by number. Turn the loop around: for each prime `p`, visit all its multiples once and apply what `p` does to them. That is a sieve, and it costs `N/2 + N/3 + N/5 + ...`, about `N log log N` steps.

### Optimal

The formula `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...` tells us what each prime does: it multiplies each of its multiples by `(1 - 1/p)`. So:

```
phi[b] = b for every b
for p = 2 to N:
    if phi[p] == p:          // nobody touched p, so p is a prime
        for m = p, 2p, 3p, ... <= N:
            phi[m] -= phi[m] / p
```

`phi[m] -= phi[m] / p` is "multiply by `(1 - 1/p)`", written with integers.

Two questions make this solid.

**Why does `phi[p] == p` mean "prime"?** A composite `p` has a smaller prime factor `r`, and when the loop handled `r` it changed `phi[p]` to something smaller. A prime `p` has no smaller prime factor, so nothing touched it, and `phi[p]` is still `p`. When we reach it, we also set `phi[p] = p - p / p = p - 1`, which is right.

**Why is `phi[m] / p` an exact division?** When prime `p` reaches `m`, `phi[m]` is `m` multiplied by `(1 - 1/r) = (r - 1)/r` for each smaller prime `r` of `m`. So `phi[m] = (m / R) · P`, where `R` is the product of those smaller primes and `P` is the product of the numbers `r - 1`. `p` divides `m` but is not one of the `r`, so `p` still divides `m / R`, and so it divides `phi[m]`. No rounding ever happens.

Let's walk Example 1 with `N = 6`. Start: `phi = 0 1 2 3 4 5 6`.

- `p = 2`: `phi[2] = 2`, a prime. Multiples 2, 4, 6: `phi[2] = 2 - 1 = 1`, `phi[4] = 4 - 2 = 2`, `phi[6] = 6 - 3 = 3`.
- `p = 3`: `phi[3] = 3`, a prime. Multiples 3, 6: `phi[3] = 3 - 1 = 2`, `phi[6] = 3 - 1 = 2`.
- `p = 4`: `phi[4] = 2`, not 4, so not a prime. Skip.
- `p = 5`: a prime. `phi[5] = 4`.
- `p = 6`: `phi[6] = 2`, not 6. Skip.

Now `phi[2..6] = 1 2 2 4 2`, the same as our hand count.

Let's also follow 1 number with 3 primes through the sieve, because that is where mistakes hide. Take `m = 30 = 2 · 3 · 5`. It starts at 30. The prime 2 takes `30 / 2 = 15` off: 15 left. The prime 3 takes `15 / 3 = 5` off: 10 left. The prime 5 takes `10 / 5 = 2` off: 8 left. And the formula agrees: `30 · (1/2) · (2/3) · (4/5) = 8`. You can check it by hand too: the tops coprime with 30 are 1, 7, 11, 13, 17, 19, 23 and 29, which is 8 of them. Each prime removed its share of **what was still there**, so no top was removed twice. Every division on the way (15 by 3, 10 by 5) was exact, as the argument above promised. Prefix sums from `b = 2`: `pre[2..6] = 1 3 5 9 11`, with `pre[0] = pre[1] = 0`. The questions 6, 1 and 4 read 11, 0 and 5.

**Why is it correct?** After the sieve, `phi[b]` has been multiplied by `(1 - 1/p)` exactly once for every distinct prime `p` of `b` (the loop over multiples of `p` visits `b` once), and never for any other prime. So it equals `b · (1 - 1/p1) · (1 - 1/p2) · ...`, which is `phi(b)`. The prefix sum from `b = 2` adds the cards of every bottom from 2 to `n`, which is the answer.

How large does the total get? The sum of phi up to `n` is close to `3 · n^2 / pi^2`, about `0.304 · n^2`. For `n = 10^6` it is 303963552391. It passes 2^31 - 1 = 2147483647 already at `n = 84053`. Each `phi[b]` is below 10^6 and fits in an `int`, but the running total must be 64-bit.

Now the tempting wrong turns.

The first is to add from `b = 1`. phi is defined for 1 too, `phi(1) = 1`, and a loop `for b = 1 to N` looks natural. **But this gives the wrong answer!** Every answer becomes 1 too large: `n = 1` prints 1, as if `1/1` were a card. The lesson: check the smallest input by hand. With `n = 1` the condition `1 ≤ a < b ≤ 1` has no solution, so the answer must be 0.

The second is the update `phi[m] -= m / p`. It looks like the same idea, "remove the multiples of `p`". For a prime power it even works: `phi(4) = 4 - 4/2 = 2`. But for 6 it removes `6/2 = 3` for the prime 2 and then `6/3 = 2` for the prime 3, giving `6 - 3 - 2 = 1`. On 30 it is even clearer: `30 - 15 - 10 - 6 = -1`, a negative count. The true value is 2: the number 6 itself is a multiple of both 2 and 3, and it was removed twice. Using `phi[m] / p`, "1/p of what is left", is exactly what removes each top once.

The third is the `int` total. All the small tests pass, and so does `n = 84052` with 2147434363. At `n = 84053` the total is 2147518415, and a 32-bit `int` wraps to a negative number. In Java that is a silent wrong answer; in C++ it is undefined behaviour.

**C++: phi sieve, then 64-bit prefix sums.**

```cpp
vector<int> phi(N + 1);
for (int b = 0; b <= N; b++) phi[b] = b;
for (int p = 2; p <= N; p++)
    if (phi[p] == p)
        for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
vector<long long> pre(N + 1, 0);
for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
for (int n : ns) cout << pre[n] << "\n";
```

`N` is the largest `n` in the input, so a test with small `n` builds a small table. `phi` holds values below 10^6, so `int` is enough there; `pre` is `long long`.

**Java: the same with `int[]` and `long[]`.**

```java
int[] phi = new int[N + 1];
for (int b = 0; b <= N; b++) phi[b] = b;
for (int p = 2; p <= N; p++)
    if (phi[p] == p)
        for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
long[] pre = new long[N + 1];
for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
StringBuilder out = new StringBuilder();
for (int n : ns) out.append(pre[n]).append('\n');
System.out.print(out);
```

The 2 arrays of 10^6 entries take about 4 MB and 8 MB. With 5 · 10^4 answers, building 1 `StringBuilder` and printing once is much faster than 5 · 10^4 calls to `println`.

## Writing The Solution

If the sieve is clear, this part is short. Sanity checks first:

- Does the table reach the largest `n` in the input?
- Is the update `phi[m] -= phi[m] / p`, with `phi[m]`, not `m`?
- Do the prefix sums start at `b = 2`, with `pre[0] = pre[1] = 0`?
- Is `pre` 64-bit?
- Are all answers collected and printed at once?

[[code-tabs]]

All 5 programs read every question first, build phi up to the largest `n` with the sieve, take prefix sums from `b = 2` in 64 bits, and answer each question by 1 lookup. In JavaScript, `phi` is an `Int32Array`, and `phi[m] / p` is an exact division (shown above), so the floating-point result is a whole number and storing it back in the `Int32Array` keeps it exact. The totals stay below 2^53, so a `Float64Array` holds them exactly. The Python program runs the same sieve in plain lists and finishes 10^6 in about 1 second.

## Testing / Reflection

Let's run the code on Example 1 and watch the totals grow and the questions read them.

[[visual:phi-total-dry-run]]

The sieve gives `phi(2..6) = 1, 2, 2, 4, 2`. The totals are 1, 3, 5, 9, 11. The question 6 reads 11, the question 1 reads `pre[1] = 0`, and the question 4 reads 5.

**Time complexity:** O(N log log N + q), where `N` is the largest `n`. The sieve visits `N/p` multiples for every prime `p`, and `N · (1/2 + 1/3 + 1/5 + ...)` is about `N log log N`, under 3 · 10^6 steps for `N = 10^6`. The prefix sums are `N` steps and each question is 1 lookup.

**Space complexity:** O(N) for `phi` and `pre`.

Interesting observations:

- **Counting pairs by their larger member turns a 2D count into a sum of a 1D function.** Here that function is phi.
- **phi(p) = p - 1 for a prime,** and `phi(b) = b · (1 - 1/p1) · (1 - 1/p2) · ...` in general.
- **The sieve finds the primes for free:** an untouched `phi[p] == p` marks a prime.
- **`phi[m] / p` is always exact** when the primes are handled in increasing order.
- **The total is about 0.304 · `n^2`,** so `int` fails from `n = 84053`.

How we tested it:

- Every small test was checked against the brute force that counts gcds for every pair.
- `n = 1` and `n = 2` check the start of the sum.
- `n = 84052` and `n = 84053` sit on both sides of 2^31 - 1, and `n = 10^6` gives the largest answer.
- Numbers with several distinct primes, like 6, 30 and 210, catch the update `phi[m] -= m / p`.
- Primes, powers of 2 and repeated or decreasing `n` check the table and the lookups.
- 5 · 10^4 questions near 10^6 check the speed of the input and output.

Common mistakes:

- Starting the sum at `b = 1`, so `n = 1` prints 1.
- `phi[m] -= m / p` instead of `phi[m] -= phi[m] / p`.
- An `int` total.
- Rebuilding the table for every question.
- Counting `gcd(a, b) = 1` pair by pair for large `n`.

Related problems in this chapter: `divisor-count-and-sum` (the same "walk the multiples" idea for the number and sum of divisors), `prime-count-queries` (a sieve plus prefix counts) and `spf-factor-lines` (the smallest prime factor sieve, another way to get phi).

Interview follow-ups:

- **What if `n` goes up to 10^9?** A table no longer fits. There are methods that sum phi up to `n` in about `n^(2/3)` steps, a much later topic.
- **How many pairs `(a, b)` with `1 ≤ a, b ≤ n` and `gcd(a, b) = 1`, order mattering?** `2 · answer(n) + 1`: every card `a/b` gives `(a, b)` and `(b, a)`, and `(1, 1)` is the extra pair.
- **Can phi be built with a smallest-prime-factor sieve?** Yes: if `p` is the smallest prime of `b` and `c = b / p`, then `phi(b) = phi(c) · p` when `p` divides `c`, and `phi(c) · (p - 1)` otherwise. It is 1 pass over `b`.
- **Which fraction comes `k`-th in increasing order?** That is the Farey sequence, and it needs a counting function plus a binary search, a later topic.

**Revision card:** answer(`n`) = `phi(2) + ... + phi(n)`; sieve: `phi[b] = b`, for each `p` with `phi[p] == p`, `phi[m] -= phi[m] / p` for every multiple `m`; `pre` from `b = 2` in 64 bits; each query is `pre[n]`.

**When many questions ask for a count up to `n`, sieve the per-number count once, add it up once, and let every question be a lookup.**
