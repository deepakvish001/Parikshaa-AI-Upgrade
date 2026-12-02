## Problem

**Given `n` (up to 10^9), split it as `n = a + b` with `1 ≤ a ≤ b`, so that the first beat after 0 where both troupes start a new round, the smallest positive number that is a multiple of both `a` and `b`, is as small as possible. Print that beat, `a` and `b`. There are up to 1000 values of `n`.**

```
Input:
4
10
9
7
15

Output:
5 5 5
6 3 6
6 1 6
10 5 10
```

For 9 drummers, the split 3 + 6 meets on beat 6: troupe A starts rounds on 0, 3, 6, and troupe B on 0, 6. No other split of 9 meets that early.

## Understand The Problem

The story hides a well-known quantity. Troupe A starts a round on every multiple of `a`, troupe B on every multiple of `b`. The beats where both start together are the common multiples of `a` and `b`, and the first one after 0 is the **least common multiple**, `lcm(a, b)`. So the task, in plain maths, is:

**Among all `a + b = n` with `1 ≤ a ≤ b`, make `lcm(a, b)` as small as possible.**

Let's make sure we can compute it by hand. `lcm(a, b) = a · b / gcd(a, b)`, where `gcd` is the greatest common divisor. For `a = 3, b = 6`: `gcd = 3`, so `lcm = 18 / 3 = 6`. For `a = 4, b = 5`: `gcd = 1`, so `lcm = 20`. Notice how different these are, although both splits are "in the middle". The `gcd` matters a lot.

We can also check it against the story directly. For `a = 3, b = 6`, troupe A starts rounds on beats 3, 6, 9, 12 and troupe B on beats 6, 12. The first shared beat is 6. For `a = 4, b = 5`, troupe A starts on 4, 8, 12, 16, 20 and troupe B on 5, 10, 15, 20. The first shared beat is 20. Listing multiples is slow, but it is a reliable way to check a formula on small numbers, and it shows why a shared factor helps: when `a` and `b` share a factor, their multiples meet sooner.

Details that decide the output:

- **`a ≤ b`.** We print the smaller troupe first. So `a` runs from 1 to `n / 2`.
- **Ties go to the smallest `a`.** We will see that ties never actually happen, but the rule makes the output unique anyway.
- **We print 3 numbers:** the beat, then `a`, then `b`.
- **Each festival is separate.** Up to 1000 of them in 1 input.

The shape of the solution, before we know it:

```
for each n: find the best a -> b = n - a -> print lcm(a, b), a, b
```

### Questions about the input

- How many festivals? **Up to 1000.**
- How big is `n`? **From 2 to 10^9.** So a loop over all `a` from 1 to `n / 2` is up to 5 · 10^8 steps for 1 festival. That is already too slow, and there can be 1000 festivals.
- Can `n` be prime? **Yes,** and primes near 10^9 are the slowest case for many methods.

### Questions about the output

- How big is the beat? **At most `n - 1`,** because the split `1 + (n - 1)` always meets on beat `n - 1`. So the answer fits in an `int`.
- But how big are the numbers we might compute on the way? **`a · b` can be about `(n / 2)^2 = 2.5 · 10^17`.** If any formula multiplies `a` by `b`, it needs 64 bits.
- Is the answer unique? **Yes,** with `a ≤ b` and the tie rule.

> **Note:** A small answer does not mean small intermediate values. Here the answer is below 10^9, but `a · b` in the formula `a · b / gcd(a, b)` can pass 10^17. Check the size of every product you write, not only the size of what you print.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The statement never names a technique. The clues: **"multiple of both `a` and `b`"** is an lcm, and lcm is built from the gcd. **`a + b = n`** ties the 2 numbers to `n`, so any common factor of `a` and `b` is also a factor of `n`. And **`n` up to 10^9 with 1000 cases** says: about `sqrt(n)` work per case is fine, `n` work is not. Factors and `sqrt(n)` point to the S4 chapter on number theory basics: the smallest prime factor, trial division up to `sqrt(n)`, and a sieve to make it fast.

Let's work out examples first.

**Example 1:** `n = 9` → `6 3 6`.

**Why this example?** 9 is odd but not prime. The best split, 3 + 6, uses the factor 3 of 9. A solution that knows only "even: halves, odd: 1 and the rest" prints `8 1 8` here.

**Example 2:** `n = 15` → `10 5 10`.

**Why this example?** 15 has 2 prime factors, 3 and 5. The best `a` is 5, not 3. So "use the smallest factor as `a`" is wrong; we need `n` divided by the smallest factor.

**Example 3:** `n = 7` → `6 1 6`.

**Why this example?** 7 is prime. Every split has `gcd(a, b) = 1`, so the lcm is `a · b`, which is smallest when `a = 1`. A prime `n` is also the slowest case for a factor search: no factor is ever found.

Let's start from index 0 and list every split for `n = 9` and `n = 15`, with the gcd and the lcm.

For `n = 9`:

- `1 + 8`: gcd 1, lcm 8.
- `2 + 7`: gcd 1, lcm 14.
- `3 + 6`: gcd 3, lcm 6.
- `4 + 5`: gcd 1, lcm 20.

For `n = 15`:

- `1 + 14`: gcd 1, lcm 14.
- `2 + 13`: gcd 1, lcm 26.
- `3 + 12`: gcd 3, lcm 12.
- `4 + 11`: gcd 1, lcm 44.
- `5 + 10`: gcd 5, lcm 10.
- `6 + 9`: gcd 3, lcm 18.
- `7 + 8`: gcd 1, lcm 56.

Look at the winners: `3 + 6` and `5 + 10`. In both, **`a` divides `b`**, so the lcm is just `b`. And `a` is the largest number up to `n / 2` that divides `n`: for 9 that is 3, for 15 that is 5.

Observations:

- **Any common factor of `a` and `b` divides `n`,** because `n = a + b`. So `gcd(a, b)` is always a divisor of `n`.
- **If `a` divides `n`, then `a` divides `b = n - a`.** Then `lcm(a, b) = b = n - a`. The bigger `a` is, the smaller this beat.
- **If `a` does not divide `b`, the lcm is a multiple of `b` that is not `b` itself, so it is at least `2b`.** And `b ≥ n / 2`, so `2b ≥ n`. Such a split meets on beat `n` or later.
- **A divisor split always meets before beat `n`.** Its beat is `n - a ≤ n - 1`. So divisor splits always win, and among them the largest `a` wins.
- **The largest divisor `a ≤ n / 2` of `n` is `n / p`, where `p` is the smallest prime factor of `n`.** Dividing by the smallest factor gives the largest proper divisor. If `n` is prime, its only divisor below `n` is 1.

So the answer is: **`a = n / p`, `b = n - n / p`, beat `= b`.** For `n = 9`: `p = 3`, `a = 3`, `b = 6`. For `n = 15`: `p = 3`, `a = 5`, `b = 10`. For `n = 7`: `p = 7`, `a = 1`, `b = 6`. For `n = 10`: `p = 2`, `a = 5`, `b = 5`, and `5` divides `5`, beat 5.

### Brute force

The plain way tries every split.

```
for each n:
    best = infinity
    for a = 1 to n / 2:
        b = n - a
        beat = a / gcd(a, b) * b
        if beat < best: best = beat, bestA = a
    print best, bestA, n - bestA
```

It is clearly correct: it computes the first common beat of every allowed split and keeps the earliest. Using `<` keeps the smallest `a` on a tie, because `a` grows.

Notice the order `a / gcd(a, b) * b`. Dividing first keeps the value at most the lcm itself, so it never overflows. The textbook order `a * b / gcd(a, b)` computes `a · b` first, which can be 2.5 · 10^17, so in C++ or Java it needs `long long` or `long`.

How slow is it? For 1 festival it does `n / 2` gcd calls, and each gcd takes up to about 40 steps for numbers near 10^9. With `n = 10^9` that is 5 · 10^8 gcd calls, many seconds in C++. We measured about 5.7 seconds for a single `n = 10^8`, so `n` near 10^9 takes close to a minute, and our tests have 1000 such festivals in 1 input. The limit is 1 second. On small `n` the brute force is a fine checker; it is our `brute.py`.

### Better

The observations tell us we only need 1 number: the smallest prime factor `p` of `n`. The classic way to find it is **trial division**: try `d = 2, 3, 4, ...`, and stop at the first `d` that divides `n`. If no `d` with `d · d ≤ n` divides `n`, then `n` is prime.

Why can we stop at `sqrt(n)`? If `n` has a factor `d`, it also has the factor `n / d`, and one of the 2 is at most `sqrt(n)`. So if `n` is composite, its smallest factor is at most `sqrt(n)`. For `n = 10^9`, `sqrt(n)` is about 31623.

Let's check the stopping rule on 2 numbers. For `n = 91 = 7 · 13`: `d = 2, 3, 4, 5, 6` fail, `d = 7` divides, so `p = 7` and the split is `13 + 78`, beat 78. We stopped at 7, well before `sqrt(91) ≈ 9.5`. For `n = 97`: `d` runs 2 to 9, since `10 · 10 = 100 > 97`, and nothing divides, so 97 is prime and the split is `1 + 96`. We never had to try `d` up to 96.

That is about 31623 steps per festival in the worst case (a prime near 10^9), and 1000 festivals give about 3 · 10^7 steps. Fine in C++ and Java, but heavy in Python, where 3 · 10^7 loop steps take several seconds. And most of those steps are wasted: after `d = 2` fails, every even `d` must fail too, and after `d = 3` fails, every multiple of 3 must fail too.

### Optimal

We remove the wasted steps with a **sieve**: build the list of primes up to 31623 once (there are 3401 of them), and divide only by primes. The smallest factor of `n` is always prime, so no factor is missed. That is at most 3401 divisions per festival, about 3.4 · 10^6 in total, roughly 9 times fewer than plain trial division. The sieve itself costs about 31623 · log log 31623 steps, under 10^5, once for the whole input.

Let's walk the first sample with the method:

- `n = 10`: try `q = 2`: `10 % 2 = 0`, so `p = 2`. `a = 10 / 2 = 5`, `b = 5`. Beat 5.
- `n = 9`: `q = 2` fails, `q = 3`: `9 % 3 = 0`, so `p = 3`. `a = 3`, `b = 6`. Beat 6.
- `n = 7`: `q = 2`: `2 · 2 = 4 ≤ 7`, fails. `q = 3`: `3 · 3 = 9 > 7`, stop. No factor, so `p = 7`. `a = 1`, `b = 6`. Beat 6.
- `n = 15`: `q = 2` fails, `q = 3` divides, `p = 3`. `a = 5`, `b = 10`. Beat 10.

We print `5 5 5`, `6 3 6`, `6 1 6` and `10 5 10`, the expected output.

**Why is it correct?** Let `p` be the smallest prime factor of `n` and `A = n / p`. The split `A + (n - A)` has `A` dividing `n - A` (since `n - A = A · (p - 1)`), so its beat is `n - A ≤ n - 1`. Any split where `a` divides `n` has beat `n - a`, and `a ≤ A` because `A` is the largest divisor of `n` that is less than `n`; so its beat is at least `n - A`, with equality only for `a = A`. Any split where `a` does not divide `n` also has `a` not dividing `b`, so its beat is a multiple of `b` other than `b`, at least `2b ≥ n > n - A`. So `A` gives the unique earliest beat, and the tie rule is never needed.

Now the tempting wrong turns.

The first is to guess from 2 easy cases. Even `n`: halves, beat `n / 2`. Prime `n`: `1 + (n - 1)`, beat `n - 1`. It is tempting to treat every odd `n` as the second case. On the samples 10 and 7 it works. **But this gives the wrong answer!** For `n = 9` it prints `8 1 8`, while `3 + 6` meets on beat 6. Odd numbers can still have factors. The lesson: when your rule has 2 cases, look for numbers that are in neither.

The second wrong turn is the wrong divisor. Having noticed that the best `a` divides `n`, a learner takes `a = p`, the smallest factor itself. For 9 that happens to be right (`p = 3 = 9 / 3`). For 15 it gives `3 + 12`, beat 12, but `5 + 10` meets on beat 10. We want `a` as **large** as possible, so we divide `n` by the smallest factor, which gives the largest divisor below `n`.

> **Note:** "The largest proper divisor of `n`" and "`n` divided by its smallest prime factor" are the same number. Finding the smallest factor is the easy direction: it is small, so trial division finds it quickly.

The third wrong turn is the loop bound. Trial division written as `while (d * d < n)` looks the same as `<=`, and it works for most numbers. But for `n = p · p`, the only small factor is `p` with `p · p = n`, which a strict `<` never tries. For `n = 49`, the loop tries 2 to 6, finds nothing, and treats 49 as prime: it prints `48 1 48` instead of `42 7 42`. Our tests include many prime squares.

The fourth wrong turn is the product. A learner finds the right split, then prints the beat as `a * b / gcd(a, b)` in `int`. For `n = 100000`, `a · b = 50000 · 50000 = 2.5 · 10^9`, already past 2^31 - 1, and the printed beat is garbage. Since `a` divides `b`, the beat is simply `b`; no product is needed.

**C++: sieve once, then trial division by primes.**

```cpp
const int LIM = 31623;
vector<bool> mark(LIM + 1, true);
mark[0] = mark[1] = false;
for (int i = 2; (long long)i * i <= LIM; i++)
    if (mark[i])
        for (int j = i * i; j <= LIM; j += i) mark[j] = false;
vector<int> primes;
for (int i = 2; i <= LIM; i++)
    if (mark[i]) primes.push_back(i);

long long p = n;
for (int q : primes) {
    if ((long long)q * q > n) break;
    if (n % q == 0) {
        p = q;
        break;
    }
}
long long a = n / p;
long long b = n - a;
cout << b << " " << a << " " << b << "\n";
```

The check `(long long)q * q > n` is written in 64 bits out of habit. With `q ≤ 31623` the product fits in an `int` anyway, but the same loop with `n` up to 10^18 would need it, and the cast must be on a factor, not on the result.

**Java: the same.**

```java
final int LIM = 31623;
boolean[] composite = new boolean[LIM + 1];
int[] primes = new int[LIM];
int cnt = 0;
for (int i = 2; i <= LIM; i++) {
    if (composite[i]) continue;
    primes[cnt++] = i;
    for (long j = (long) i * i; j <= LIM; j += i) composite[(int) j] = true;
}

long p = n;
for (int k = 0; k < cnt; k++) {
    long q = primes[k];
    if (q * q > n) break;
    if (n % q == 0) {
        p = q;
        break;
    }
}
long a = n / p;
long b = n - a;
out.append(b).append(' ').append(a).append(' ').append(b).append('\n');
```

The sieve is built once, before reading the festivals. Building it inside the loop would repeat 31623 steps 1000 times, which still passes, but it is wasted work and an easy habit to avoid.

## Writing The Solution

Sanity checks first:

- Is the sieve built once, up to at least `sqrt(10^9) ≈ 31623`?
- Does the trial division stop when `q · q > n`, so that `q · q = n` is still tried?
- If no prime divides `n`, is `p = n`, giving `a = 1`?
- Is `a = n / p` (the large divisor), not `a = p`?
- Is the printed beat `b`, with no `int` product anywhere?
- Is the order of output `beat a b`, with `a ≤ b`?

Why exactly 31623? Because `31622 · 31622 = 999950884` is just below 10^9 and `31623 · 31623 = 1000014129` is just above it. So every composite `n ≤ 10^9` has a prime factor of at most 31622, and a list of primes up to 31623 is enough. If the list stopped too early, say at 30000, then a product of 2 primes between 30000 and 31622 would find no factor in the list and would be wrongly treated as prime. The loop must also stop on `q · q > n` and not just when the list runs out, or every prime `n` would cost all 3401 divisions even when `n` is small.

[[code-tabs]]

All 5 programs build the primes up to 31623 with a sieve, find the smallest prime factor of each `n` by dividing only by primes, and print `b`, `a` and `b`. The beat equals `b` because `a` divides `b`, so no program multiplies `a` by `b`. Java and Python collect the output and print it once. JavaScript numbers are exact far beyond 10^9, so plain numbers are fine there.

## Testing / Reflection

Let's run the code on the first sample and watch each festival find its smallest factor.

[[visual:dhol-split-dry-run]]

10 finds 2, 9 and 15 find 3, and 7 finds nothing, so it is prime. Each time, troupe A gets `n / p` drummers and the beat is the size of troupe B.

**Time complexity:** the sieve costs about O(L log log L) once, with `L = 31623`. Each festival then costs at most 3401 divisions, the number of primes up to 31623, which is O(sqrt(n) / log n). For 1000 festivals that is about 3.4 · 10^6 steps. The brute force needs about 5 · 10^8 gcd calls for **each** festival near 10^9.

**Space complexity:** O(L) for the sieve and the list of primes.

Interesting observations:

- **`a + b = n` makes every common factor of `a` and `b` a factor of `n`.** Sums tie gcds to the total.
- **A split where `a` divides `b` meets before beat `n`; any other split meets on beat `n` or later.** That one inequality, `lcm ≥ 2b ≥ n`, settles the whole problem.
- **The largest proper divisor is `n` over the smallest prime factor.** Search for the small factor, not the big one.
- **A sieve pays off when many numbers are divided by the same small primes.** Here 1000 festivals share 1 list of 3401 primes, built in well under a millisecond.
- **Primes are the worst case for trial division,** and prime squares are the worst case for a wrong bound.
- **The answer is small, but the textbook lcm formula is not.** `a · b` can pass 10^17.

How we tested it:

- Before writing the tests, we ran a small stress test, the habit from the S4 chapter on stress testing: the formula `a = n / p` against the every-split brute force for every `n` from 2 to 5999. All 5998 answers agreed, which also confirmed that ties never happen. A proof is better than a stress test, but a stress test is the fastest way to catch a proof with a hole in it.
- The brute force, trying every split with the gcd, checked every small test.
- Odd composite numbers, like 9, 25, 35 and 91, catch "even or 1".
- Numbers with 2 different prime factors, like 15 and 77, catch `a = p` instead of `a = n / p`.
- Prime squares, from 49 up to squares of primes near 31623, catch `d · d < n`.
- 1000 primes near 10^9 make trial division do its full work, and make the every-split loop run for minutes.
- Even `n` near 10^9 and `n = 100000` make `a · b` pass 2^31 - 1, which catches an `int` product.

Common mistakes:

- **Only 2 cases, even and prime.** Odd composites exist.
- **`a = p` instead of `a = n / p`.** We want the largest divisor below `n`.
- **`d * d < n` instead of `d * d <= n`.** An off-by-one in the loop bound that misses prime squares, the same family as the stage's off-by-one-in-a-window mistake.
- **`a * b` in 32 bits.** The overflow mistake from the stage's list of 10. In this problem the beat is `b`, so no product is needed at all; elsewhere, use `a / gcd(a, b) * b` in 64 bits.
- **Building the sieve inside the loop over festivals.** It works here, but it repeats the same work 1000 times.
- **`(long long)(q * q)` in C++.** The cast comes after the `int` product has already overflowed for larger `q`. Cast a factor: `(long long)q * q`. This is the `(long) a * b` placement mistake from the stage's list.

This problem uses the smallest-prime-factor idea and the sieve from the S4 chapter on number theory basics, with the gcd and lcm facts from the same chapter.

Related problems in this ladder: `double-triple-equal-scores` (another problem where the prime factors of numbers decide everything), `same-parity-coach-split` (another "split `n` into parts" task, with a parity rule instead of an lcm), and `and-beats-xor-pairs`.

Interview follow-ups:

- **What if `n` were up to 10^18?** Trial division up to 10^9 is too slow. Use a fast primality test (Miller-Rabin) and Pollard's rho to find the smallest factor, or note that you only need the smallest factor, which you can find by trial division up to 10^6 and then decide whether the rest is prime.
- **What if you wanted the latest first common beat instead?** That is the largest `lcm(a, b)`, which comes from coprime `a` and `b` as close to `n / 2` as possible: for odd `n`, `(n - 1) / 2` and `(n + 1) / 2`; for even `n`, check `n / 2 - 1` and `n / 2 + 1`, or the next pair that is coprime.
- **What if you had to make `gcd(a, b)` as large as possible instead?** The gcd divides `n` and is at most `a ≤ n / 2`, so it is at most the largest proper divisor `n / p`. Our split reaches it, because `gcd(n / p, n - n / p) = n / p`. The same split answers both questions.
- **What if there were 10^6 festivals with `n` up to 10^7?** Sieve the smallest prime factor of every number up to 10^7 once (an spf array), and answer each festival in O(1).
- **What if you also had to print how many splits share the best beat?** Our proof shows it is always exactly 1.

**Revision card:** best `a = n / p` with `p` the smallest prime factor of `n`; `b = n - a`; `a` divides `b`, so the beat is `b`; prime `n` gives `1` and `n - 1`; sieve primes to 31623 and stop at `q · q > n`.

**When 2 numbers must add up to `n`, their common factors are factors of `n`: find the smallest prime factor, and the best split follows from it.**
