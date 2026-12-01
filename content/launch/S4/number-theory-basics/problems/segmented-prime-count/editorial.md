## Problem

**Given up to 20 windows `[L, R]` with `R ≤ 10^12` and `R - L ≤ 10^6`, count the primes in each window.**

```
Input:
2
1 30
100 120

Output:
10
5
```

From 1 to 30 the primes are `2 3 5 7 11 13 17 19 23 29`: 10 of them, and 1 is not counted. From 100 to 120 they are `101 103 107 109 113`: 5 of them.

## Understand The Problem

Let's not jump to code. Let's first look at the 2 sizes in this problem, because they pull in opposite directions.

The **values** are huge: a serial can be close to `10^12`. The **windows** are short: at most `10^6 + 1` numbers each, and at most 20 windows. So we will never look at most of the numbers up to `10^12`. We only need the primes inside 20 short stretches somewhere on a very long road.

That rules out the 2 tools we already know:

- **A plain sieve up to `R`** needs 1 box per number up to `10^12`. Even at 1 bit per box that is about 125 GB of memory. Impossible.
- **Trial division of every number in the window** needs about `sqrt(x)` steps for each prime `x`. Near `10^12` that is up to `10^6` divisions per prime, and a window of `10^6` numbers holds tens of thousands of primes. Too slow, as we will count below.

The trick will be to combine them: sieve only the window, but with the help of a small, normal sieve.

The details that decide the output:

- **Both ends count.** The window is `L, L + 1, ..., R`, so it holds `R - L + 1` numbers. A window with `L = R` holds 1 number.
- **1 is not a prime.** A window that starts at 1 must not count it.
- **A window can hold small primes.** If `L = 1`, the primes 2, 3, 5, ... are inside, and they must be counted, not crossed out as multiples of themselves.
- **The answer can be 0.** A window like `24 28` has no prime.

The shape of the solution, before we know it:

```
read the windows -> for each window: mark every composite in L..R -> count what stays (not 1) -> print
```

### Questions about the input

- How many windows? **From 1 to 20.**
- How large are `L` and `R`? **From 1 to 10^12.** That is above `2^31 - 1`, so `L`, `R` and every product like `p · p` need `long long` in C++ and `long` in Java. In JavaScript a `Number` is exact up to `2^53`, about `9 · 10^15`, so `10^12` is safe.
- How long is a window? **At most `10^6 + 1` numbers.**

### Questions about the output

- Is there always an answer? **Yes,** a count, possibly 0.
- How big can a count be? **At most `10^6 + 1`,** so an `int` holds it. The window from 1 to `10^6 + 1` holds 78498 primes, the most a window can have.
- Is the answer unique? **Yes.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** windows `1 30` and `100 120` → `10` and `5`.

**Why this example?** The first window starts at 1, so it holds 1 and the small primes 2, 3, 5 themselves. The second is a window away from 1, where no prime of the window is small. Together they show both ways a sieve on a window can go wrong.

**Example 2:** windows `1000000000000 1000000000000` and `999999999989 999999999989` → `0` and `1`.

**Why this example?** Windows of 1 number at the very top of the range. `10^12` is even. `999999999989` is the largest prime below `10^12`, so a program that drops the last number of a window, or uses 32-bit integers, fails here.

**Example 3:** windows `999999999900 1000000000000` and `1 1000` → `4` and `168`.

**Why this example?** A window of 101 numbers just below `10^12`, and a window of 1000 numbers from 1. The count 168 is the well-known number of primes up to 1000, a handy check.

Let's start from index 0 on the second window of Example 1, `100 120`, and decide each number by hand. A composite number `x` always has a prime factor `≤ sqrt(x)`. Here `sqrt(120)` is below 11, so we only need the primes 2, 3, 5 and 7:

- Multiples of 2 in the window: `100 102 104 106 108 110 112 114 116 118 120`.
- Multiples of 3: `102 105 108 111 114 117 120`.
- Multiples of 5: `100 105 110 115 120`.
- Multiples of 7: `105 112 119`.

Every number from 100 to 120 that appears in no list is a prime: `101 103 107 109 113`. That is 5. No division of 101 by anything was needed; we only walked the multiples of 4 small primes.

Observations:

- **A composite `x ≤ 10^12` has a prime factor `≤ 10^6`.** If `x = a · b` with `1 < a ≤ b`, then `a · a ≤ a · b = x`, so `a ≤ sqrt(x) ≤ 10^6`, and the smallest prime factor of `a` is even smaller.
- **So only the primes up to `10^6` ever cross anything out.** There are 78498 of them, and 1 ordinary sieve finds them all. We call them the **base primes**.
- **Crossing out the multiples of `p` inside a window needs only the first one.** After that, we step by `p`.
- **A base prime must not cross itself out.** In the window `1 30`, the prime 2 is a multiple of 2, but it is not composite.

### Brute force

The plain way tests every number of the window by trial division:

```
for each window L R:
    count = 0
    for x = L to R:
        if x >= 2 and no d in 2..sqrt(x) divides x: count += 1
    print count
```

This is clearly correct: a number `x ≥ 2` is prime exactly when no `d` from 2 to `sqrt(x)` divides it. Our `brute.py` does this, with the usual speed-up of testing only 2, 3 and then `6k - 1`, `6k + 1`.

How slow is it? A composite usually fails fast, at a small divisor. A prime never fails, so it pays the full `sqrt(x)` loop. Near `10^12` that is up to `10^6` divisors, about `5 · 10^5` if we skip even ones. How many primes are in a window of `10^6` numbers near `10^12`? About 1 in every `ln(10^12) ≈ 27.6` numbers is prime, so roughly 36000 primes. That gives about `36000 · 5 · 10^5 ≈ 1.8 · 10^10` divisions **per window**, and up to 20 windows. Even C++ at about `10^9` simple steps per second needs about 20 seconds per window. Our tests have exactly such windows, so this idea gets TLE.

> **Note:** Trial division is fast for 1 number, even a large one: `10^6` steps for `x ≈ 10^12`. It becomes slow when you do it for **many** large numbers, and a window of large primes is the worst case, because every prime pays the full price.

### Optimal

The idea is a **segmented sieve**: a sieve that works on 1 window `[L, R]` instead of on `[1, R]`.

**Step 1: the base primes.** Run a normal sieve of Eratosthenes up to `sqrt(max R)`, at most `10^6`. Keep the primes in a list. This is done once for all windows.

**Step 2: one window.** Make an array `seg` of `R - L + 1` boxes, all "not crossed". Box `k` stands for the number `L + k`. For every base prime `p` with `p · p ≤ R`:

- Find the first multiple of `p` that should be crossed: `start = max(p · p, ceil(L / p) · p)`.
- Cross out `start, start + p, start + 2p, ...` up to `R`, that is boxes `start - L`, `start - L + p`, ...

Then clear box 0 if `L = 1`, because 1 is not a prime but no base prime crosses it. Count the boxes that are not crossed: those are exactly the primes of the window.

Compare the memory with the plain sieve. The base sieve has `10^6 + 1` boxes and 1 window has at most `10^6 + 1` boxes, so the program needs about 2 MB in all, whatever `L` is. A plain sieve up to `10^12` would need `10^12` boxes, about 500000 times more. The base primes are shared by all 20 windows, so we sieve them only once, up to the largest `R` of all windows, and every window reuses the same list.

Why `ceil(L / p) · p`? It is the smallest multiple of `p` that is at least `L`. In integers, `ceil(L / p) = (L + p - 1) / p` with integer division. For `L = 100` and `p = 3`: `(100 + 2) / 3 = 34`, and `34 · 3 = 102`, the first multiple of 3 in the window. For `L = 100` and `p = 5`: `(100 + 4) / 5 = 20`, so 100 itself.

Why the `max` with `p · p`? 2 reasons, the same as in the normal sieve:

1. **`p` itself must stay.** If the window holds `p`, then `ceil(L / p) · p` can be `p` itself, and crossing it would delete a prime. `p · p` is the first multiple of `p` that is surely composite **because of `p`**, so starting there keeps `p`.
2. **Smaller multiples are already handled.** A multiple `k · p` with `k < p` has a prime factor smaller than `p` (a factor of `k`), and that smaller prime crosses it out. So starting at `p · p` loses nothing.

Why stop at `p · p > R`? Then `start` would be above `R`, and `p` has nothing to cross in this window. Since the base primes are in increasing order, every later prime also has nothing to cross, so we break out of the loop.

Let's walk Example 1. The largest `R` is 120, so the base primes are the primes up to 10: `2 3 5 7`.

**Window `1 30`.** 30 boxes, for the numbers 1 to 30.

- `p = 2`: `p · p = 4`, `ceil(1 / 2) · 2 = 2`, so `start = max(4, 2) = 4`. Cross `4 6 8 ... 30`. The prime 2 stays.
- `p = 3`: `start = max(9, 3) = 9`. Cross `9 12 15 ... 30`. The prime 3 stays.
- `p = 5`: `start = max(25, 5) = 25`. Cross `25` and `30`.
- `p = 7`: `7 · 7 = 49 > 30`, so stop.
- Clear box 0, because `L = 1`.

What stays: `2 3 5 7 11 13 17 19 23 29`. Count 10.

**Window `100 120`.** 21 boxes, for 100 to 120.

- `p = 2`: `start = max(4, 100) = 100`. Cross every even number.
- `p = 3`: `start = max(9, 102) = 102`. Cross `102 105 ... 120`.
- `p = 5`: `start = max(25, 100) = 100`. Cross `100 105 110 115 120`.
- `p = 7`: `start = max(49, 105) = 105`. Cross `105 112 119`.

What stays: `101 103 107 109 113`. Count 5. The same as by hand, of course: the window sieve is exactly the hand method, made systematic.

**Why is it correct?** A number `x` in the window is crossed only when it is a multiple of some base prime `p` and `x ≥ p · p`, so `x = p · m` with `m ≥ p ≥ 2`: a real composite. So no prime is ever crossed. In the other direction, every composite `x` in the window has a smallest prime factor `p ≤ sqrt(x) ≤ sqrt(R)`, so `p` is a base prime with `p · p ≤ x ≤ R`. Then `x` is a multiple of `p`, at least `p · p` and at least `L`, so `x` is on the list that `p` crosses. So every composite is crossed. The number 1 is neither prime nor crossed, and we clear it by hand. What remains is exactly the primes.

How much work is it? For 1 window, the base prime `p` crosses about `(R - L + 1) / p + 1` boxes. Summed over the 78498 base primes, the first part is `(R - L + 1) · (1/2 + 1/3 + 1/5 + ...)`, and the sum of `1/p` over primes up to `10^6` is only about 3. So about `3 · 10^6` crossings, plus 78498 loop steps for the primes themselves. For 20 windows that is about `6 · 10^7` simple steps: fast in C++ and Java. In Python, the inner crossing is 1 slice assignment per base prime, so Python does about `20 · 78498 ≈ 1.6 · 10^6` slice operations, about 1 second in all.

Now the tempting wrong turns.

The first is to start crossing at the first multiple of `p` that is at least `L`, forgetting the `max` with `p · p`. It feels natural: "the window starts at `L`, so start at the first multiple in the window". On Example 1's second window, `100 120`, it even gives 5, because no base prime is inside that window. **But this gives the wrong answer!** On the window `1 30`, the first multiple of 2 that is at least 1 is 2 itself, so 2 is crossed; the same happens to 3 and 5. The program prints 7 instead of 10. The lesson: a sieve crosses **multiples other than `p`**; the `p · p` start is what keeps `p` alive.

The second is forgetting 1. No prime divides 1, so 1 is never crossed, and it is counted as a prime. The window `1 30` then prints 11. Every sieve must clear 1 by hand, and in a segmented sieve that means box 0 when `L = 1`.

The third is the window size. The window `L..R` holds `R - L + 1` numbers. A program that makes `R - L` boxes never looks at `R`, so a window that ends on a prime is 1 short. Example 2's window `999999999989 999999999989` has `R - L = 0` boxes in that version and prints 0. A 1-number window is the cheapest test of window bounds.

The fourth is a base sieve that stops 1 short. Suppose the program finds the limit with a floating point square root, `top = (long long) sqrt(R)`. For most `R` that is fine. But a `double` has about 16 digits, and for some `R` near a perfect square the result can come out as `k - 0.0000001` instead of `k`, and the cast cuts it to `k - 1`. Then the base prime `k` is missing. The number `k · k` has no other prime factor, so nothing crosses it, and it is counted as a prime. A concrete case: `999983` is the largest prime below `10^6`, and `999983^2 = 999966000289`. A window that holds `999966000289` must cross it, and only the base prime `999983` can. That is why the references fix the square root: they start from the floating point value, then move it down while `top · top > R` and up while `(top + 1) · (top + 1) ≤ R`. Python's `math.isqrt` and these 2 small loops are exact for every integer.

> **Note:** When an array stands for a range `L..R`, write the 2 maps down once: box `k` is the number `L + k`, and the number `x` is box `x - L`. Then check them on `L = R`: there must be exactly 1 box, box 0.

**C++: the base primes once, then 1 boolean box per number of the window.**

```cpp
for (int i = 0; i < t; i++) {
    long long L = Ls[i], R = Rs[i];
    seg.assign(R - L + 1, 1);
    for (long long p : primes) {
        if (p * p > R) break;
        long long start = std::max(p * p, (L + p - 1) / p * p);
        for (long long m = start; m <= R; m += p) seg[m - L] = 0;
    }
    if (L == 1) seg[0] = 0;
    long long cnt = 0;
    for (char c : seg) cnt += c;
    cout << cnt << "\n";
}
```

`p` is stored as `long long`, so `p * p` and `(L + p - 1) / p * p` are computed in 64 bits. The array `seg` is reused for every window with `assign`, so the program never holds more than `10^6 + 1` boxes. The base primes come from an ordinary sieve up to the exact integer square root of the largest `R`; the reference computes it with `sqrtl` and then fixes it by 1 in either direction, so a rounding error in the floating point square root cannot drop the last base prime.

**Java: the same with a `boolean[]` of crossed numbers.**

```java
for (int i = 0; i < t; i++) {
    long L = Ls[i], R = Rs[i];
    boolean[] crossed = new boolean[(int) (R - L + 1)];
    for (int j = 0; j < np; j++) {
        long p = primes[j];
        if (p * p > R) break;
        long start = Math.max(p * p, (L + p - 1) / p * p);
        for (long m = start; m <= R; m += p) crossed[(int) (m - L)] = true;
    }
    if (L == 1) crossed[0] = true;
    int cnt = 0;
    for (boolean c : crossed) if (!c) cnt++;
    out.append(cnt).append('\n');
}
```

A new `boolean[]` is all `false`, which here means "not crossed yet". The index `m - L` is at most `10^6`, so the cast to `int` is safe, but `m` itself must be a `long`.

## Writing The Solution

If the window sieve is clear, this part is short. Sanity checks first:

- Are the base primes all the primes up to the exact `sqrt(max R)`, not 1 fewer?
- Does every window have `R - L + 1` boxes, with box `k` meaning `L + k`?
- Does crossing start at `max(p · p, ceil(L / p) · p)`?
- Is `ceil(L / p)` computed in integers, as `(L + p - 1) / p`?
- Does the loop over base primes stop once `p · p > R`?
- Is 1 cleared when `L = 1`?
- Are `L`, `R`, `p · p` and `m` 64-bit?

[[code-tabs]]

All 5 programs sieve the base primes once, up to the exact integer square root of the largest `R`, then sieve each window with 1 byte or 1 boolean per number. Python crosses all multiples of 1 base prime with 1 slice assignment, `seg[start - L::p] = bytes(count)`, which is what keeps it near 1 second; it also uses `math.isqrt`, which is exact for any integer. JavaScript computes the first multiple with `L % p` instead of a floating point division, so nothing is rounded. Java reads the input with the `In` reader and collects the output in a `StringBuilder`.

## Testing / Reflection

Let's run the code on Example 1 and watch each base prime find its first multiple in each window.

[[visual:segment-sieve-dry-run]]

In the window `1 30` the primes 2, 3 and 5 start at their squares 4, 9 and 25, so they survive. In the window `100 120` every start is inside the window, at 100, 102, 100 and 105, because the squares are far below `L`. Then the uncrossed boxes are counted.

**Time complexity:** O(sqrt(R) log log R) for the base primes, plus about O((R - L + 1) log log R + π(sqrt(R))) per window, where π(sqrt(R)) ≤ 78498 is the number of base primes. For 20 windows of `10^6` numbers that is about `6 · 10^7` simple steps, against about `3.6 · 10^11` divisions for trial division.

**Space complexity:** O(sqrt(R)) for the base sieve and O(R - L) for 1 window: about 1 MB each.

Interesting observations:

- **Only the base primes matter.** Every composite up to `10^12` has a prime factor up to `10^6`, so a sieve of `10^6` decides a window anywhere below `10^12`.
- **A window needs only the first multiple.** `ceil(L / p) · p` jumps straight into the window; nothing before `L` is touched.
- **`p · p` does 2 jobs:** it keeps `p` alive, and it skips multiples a smaller prime already crossed.
- **The work is almost independent of where the window is.** A window near `10^12` costs about the same as a window near `10^7`, while trial division gets slower as the numbers grow.
- **Primes thin out slowly.** Near `10^12` about 1 in 27.6 numbers is prime, so a window of `10^6` still holds about 36000 primes.

Known values make good sanity checks for any prime counter, and they cost nothing to try: there are 25 primes up to 100, 168 up to 1000, 1229 up to 10000 and 78498 up to `10^6`. So the window `1 1000001` must print 78498, because `1000001 = 101 · 9901` is not a prime. A window near the top, like the last 101 numbers up to `10^12`, has no famous answer, but it can be checked against the brute force, which is still fast for 101 numbers: only about 4 of them are primes, and only those pay the full `5 · 10^5` divisions.

How we tested it:

- The brute force, trial division of every number, checked every small test and the samples, including windows near `10^12`.
- Windows that start at 1 and hold the small primes catch crossing from the first multiple at least `L`, and counting 1.
- Windows whose last number is a prime, including 1-number windows, catch `R - L` boxes.
- Windows around `999983^2`, the square of the largest base prime, check that the base sieve reaches the exact square root.
- 20 windows of `10^6 + 1` numbers near `10^12` make trial division run far over the time limit.
- A window of 10 numbers with no prime, and single squares, check that a count of 0 prints.

Common mistakes:

- Crossing `p` itself by starting at the first multiple at least `L`.
- Counting 1 as a prime.
- Making `R - L` boxes instead of `R - L + 1`.
- Computing `ceil(L / p)` with floating point division.
- Keeping `L`, `R` or `p · p` in 32 bits.
- Sieving the base primes only up to `sqrt(R) - 1` because of a rounded square root.
- Allocating 1 array up to `R` instead of 1 window.

Related problems in this chapter: `prime-count-queries` (a normal sieve and prefix counts, when every `n ≤ 10^6`), `sieve-primes-factorize-big` (the same base primes, used for trial division of a few numbers up to `10^12`), and `prime-gap-largest` (a walk over a normal sieve).

Interview follow-ups:

- **What if the window can be `10^9` long?** Cut it into blocks of about `10^6` and sieve the blocks one after another with the same base primes. That is the full segmented sieve, and it lists all primes up to `10^9` in a few MB of memory.
- **What if `R` goes up to `10^14`?** The base primes go up to `10^7` (664579 of them), still 1 normal sieve. The per-window cost grows with the number of base primes, so very many short windows become the slow case.
- **What if you must list the primes of the window, not count them?** Walk the boxes and print `L + k` for every uncrossed box `k`.
- **What if you need the smallest prime factor of every number in the window?** Instead of a boolean, store the first base prime that reaches each box; numbers left untouched are primes, or 1.
- **What if there are `10^5` windows of length 1 each?** The window sieve wastes 78498 steps per window then. A deterministic Miller–Rabin test with fixed bases decides 1 number up to `10^12` in a few hundred multiplications, which is the better tool for many single numbers.

**Revision card:** base primes up to `sqrt(max R)` by 1 sieve; per window `R - L + 1` boxes; for each `p` with `p · p ≤ R` cross from `max(p · p, (L + p - 1) / p · p)` in steps of `p`; clear 1; count; 64-bit.

**When the numbers are huge but the window is small, sieve the window, not the road: the small primes up to `sqrt(R)` know every composite you will meet.**
