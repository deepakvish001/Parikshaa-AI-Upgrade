## Problem

**Meenakshi has `n` laddoos and wants to pack all of them into boxes of one fixed size `k`, with nothing left over. Print how many sizes `k` work, that is, how many numbers divide `n` exactly.**

```
Input:
12

Output:
6
```

The sizes that work for 12 are 1, 2, 3, 4, 6 and 12. A box of 5 does not work: 12 laddoos make 2 full boxes of 5 and 2 laddoos are left over. So the answer is 6.

In maths words, the problem asks for the number of divisors of `n`. That part is easy. The hard part is the size: `n` can be 10^12. A loop over every size from 1 to `n` is far too slow, and this problem is about finding a loop that is short enough and proving that it still finds every divisor.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** Before you write a loop, compare its length with the speed of the judge. A judge machine does roughly 10^8 simple steps per second. If the loop needs 10^12 steps, it needs about 10^4 seconds, which is close to 3 hours.

Break the statement into parts:

- **A size `k` works when `k` divides `n`.** That means `n % k == 0`.
- **Both ends count.** Size 1 (each laddoo in its own box) and size `n` (one box for everything) always work.
- **We print a count, not the list.** We never need to store the divisors.

The shape of the solution, before we know it:

```
answer = number of k in 1..n with n % k == 0
```

### Questions about the input

- How large can `n` be? **Up to 10^12.** That is above the largest 32-bit `int` (2147483647). It needs `long long` in C++ and `long` in Java. In JavaScript, 10^12 is below 2^53, so a plain `Number` is still exact.
- How many numbers? **Just 1 per test.** So the whole time limit is for one `n`.
- Can `n` be 1? **Yes.** 1 has exactly 1 divisor, itself.
- How large can the answer be? **At most 6720.** We will see later that even the number with the most divisors is cheap. The answer is never the problem; the loop length is.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `n = 12` → 6 divisors: 1, 2, 3, 4, 6, 12.

**Why this example?** Look at the divisors in pairs that multiply to 12: (1, 12), (2, 6), (3, 4). Every divisor has a partner. This is the idea that solves the problem.

**Example 2:** `n = 36` → 9 divisors: 1, 2, 3, 4, 6, 9, 12, 18, 36.

**Why this example?** The pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). The last pair has the same number twice. 9 is odd, and that is no accident: only a perfect square has an odd number of divisors.

**Example 3:** `n = 13` → 2 divisors: 1 and 13.

**Why this example?** A prime number has only the pair (1, 13). Any loop must still make sure that nothing else divides it. For a prime, almost every check in the loop says no.

**Example 4:** `n = 1` → 1 divisor.

**Why this example?** The only pair is (1, 1), a perfect square again. A program that always adds 2 per pair prints 2 here.

**Example 5:** `n = 10^12` → 169 divisors.

**Why this example?** It is the largest input. It is also a perfect square, because 10^12 = (10^6)^2, so it has an odd number of divisors. It breaks both the slow loop and the "count the root twice" bug.

### Brute force

Try every size:

```
count = 0
for k = 1 to n:
    if n % k == 0: count += 1
```

This is clearly correct. How slow is it? It runs exactly `n` times. Here is what that means for a few values of `n`:

| n | steps | time at 10^8 steps a second |
|---|---|---|
| 10^6 | 10^6 | 0.01 seconds |
| 10^8 | 10^8 | about 1 second |
| 10^10 | 10^10 | about 100 seconds |
| 10^12 | 10^12 | about 3 hours |

And the `%` on 64-bit numbers is one of the slower simple operations, so the real numbers are even worse. The brute force is O(n), and O(n) is not good enough for `n = 10^12`. We need a much shorter loop.

A first fix that people often try: "no divisor except `n` itself is larger than `n / 2`, so loop only up to `n / 2` and add 1 for `n`." That is true, and the answer stays correct. But the loop is still 5 · 10^11 steps for `n = 10^12`, about 1.5 hours instead of 3. Cutting a loop by a constant factor does not change O(n) into anything better. To beat the time limit we need a loop whose length grows much more slowly than `n` itself.

### Optimal

**The pairing idea.** If `i` divides `n`, then `n / i` also divides `n`, because `i · (n / i) = n`. So divisors come in pairs `(i, n / i)`.

**The key fact: in every pair, the smaller number is at most √n.** Suppose both numbers of a pair were larger than √n. Then their product would be larger than √n · √n = n. But the product is exactly `n`. That is impossible. So at least one number of every pair is at most √n.

This means: if we try every `i` from 1 up to √n, we meet the smaller member of every pair. For each `i` that divides `n`, we count 2 divisors: `i` and its partner `n / i`. The partner is at least √n, so we never meet it again in our loop.

For `n = 10^12`, √n = 10^6. The loop is 10^6 steps instead of 10^12. That is a million times shorter: about 0.01 seconds instead of 3 hours.

Here is the same table as before, now with the short loop next to the long one:

| n | brute force steps | √n loop steps |
|---|---|---|
| 10^6 | 10^6 | 10^3 |
| 10^8 | 10^8 | 10^4 |
| 10^10 | 10^10 | 10^5 |
| 10^12 | 10^12 | 10^6 |

Every time `n` grows 100 times, the brute force grows 100 times, but the √n loop grows only 10 times. That is what O(√n) means in practice.

Let's trace `n = 36`, where √36 = 6:

| i | 36 % i | what we add |
|---|---|---|
| 1 | 0 | 2, for 1 and 36 |
| 2 | 0 | 2, for 2 and 18 |
| 3 | 0 | 2, for 3 and 12 |
| 4 | 0 | 2, for 4 and 9 |
| 5 | 1 | nothing |
| 6 | 0 | ? |

**But this gives the wrong answer!** If we add 2 at `i = 6` too, the total is 2 + 2 + 2 + 2 + 2 = 10. The true answer is 9. At `i = 6` the partner is 36 / 6 = 6, the same number. We just counted the size 6 twice.

The fix is one check: when `i · i == n`, the pair has only 1 number in it, so add 1, not 2. With that, `i = 6` adds 1 and the total is 8 + 1 = 9. Correct.

Let's check the fix on a number that is not a square, `n = 20`. Here √20 is about 4.47, so `i` goes 1, 2, 3, 4. The values 1, 2 and 4 divide 20, with partners 20, 10 and 5. None of them is its own partner, so each adds 2 and the answer is 6. The divisors are 1, 2, 4, 5, 10 and 20. Correct again, and the square check never fired.

> **Note:** This can only happen once per `n`, at `i = √n`, and only when `n` is a perfect square. That is why perfect squares, and only perfect squares, have an odd number of divisors. Always add a perfect square to your own tests for this kind of loop.

**How do we write "up to √n"?** There are two ways.

1. `for (i = 1; i <= sqrt(n); i++)`. This calls a floating-point `sqrt`. For values up to 10^12 it happens to give the right bound. But near 10^18 a `double` cannot even hold `n` exactly, and the root it returns can be off by 1. Then the loop either misses the root or checks one value too many.
2. `for (i = 1; i * i <= n; i++)`. This uses only integers, so it is exact. This is the safer habit.

Option 2 has its own trap. **`i * i` must be computed in 64 bits.** If `i` is a 32-bit `int`, then `i * i` is also computed in 32 bits. At `i = 46341` the true square is 2147488281, which is above 2147483647. In Java the product wraps around to −2147479015. A negative number is always at most `n`, so the test `i * i <= n` stays true and the loop runs on and on, far past √n. In C++ signed overflow is undefined behaviour, so the program may do anything. So declare `i` as `long long` in C++ and `long` in Java. Then `i * i` is at most about 10^12, which fits easily.

> **Note:** "n fits in 64 bits" is not enough. Every value you compute must fit in the type it is computed in. `i` fits in an `int`, but `i * i` does not, and the type of `i` decides the type of `i * i`.

**Does the answer size matter?** No. The loop always runs about √n times, whatever `n` is. The prime 999999999989 has 2 divisors and the loop runs 999999 times. The number 963761198400 has 6720 divisors, the most for any `n ≤ 10^12`, and the loop runs 981713 times. The work is the same. Only the size of `n` decides the time.

**Why does this count the same as the brute force?** The brute force counts each divisor once. Our loop counts each pair once, as 2 divisors, or as 1 divisor when the pair is `(√n, √n)`. Every divisor is in exactly one pair, and every pair has its smaller member in 1..√n. So both loops count the same set, and the answers agree.

## Writing The Solution

If the pairing idea is clear, this part is easy. Sanity checks first:

- Is `n` read as a **64-bit** number? In C++, `long long n; cin >> n;`. In Java, `Long.parseLong` on the line. `Integer.parseInt` throws an exception for any `n` above 2147483647.
- Is the loop variable `i` also 64-bit, so that `i * i` cannot overflow?
- Is the loop condition `i * i <= n`, with `<=`? With `<`, the root of a perfect square is never tried.
- Does a divisor add 2, and the root of a perfect square add only 1?
- Is the counter set to 0 at the start? An `int` counter is enough: the answer is at most 6720.

[[code-tabs]]

Two small points in the code. The C++ and Java loops check `i * i == n` only inside the `n % i == 0` branch, so the extra check costs nothing for the many `i` that do not divide `n`. And the JavaScript version uses plain numbers: `n` and `i * i` are at most about 10^12, below 2^53, so every value is exact. For a version of this problem with `n` up to 10^18, JavaScript would need `BigInt`.

## Testing / Reflection

Let's run the code on the second sample, `n = 36`, and watch every divisor it finds.

[[visual:divisor-dry-run]]

The loop tries `i` from 1 to 6. The values 1, 2, 3 and 4 divide 36, and each adds 2: the count goes 2, 4, 6, 8. The value 5 does not divide 36. At `i = 6`, `6 · 6 = 36`, so it adds only 1 and the count is 9. Then `i = 7` gives 49, which is more than 36, and the loop stops.

Now think about the largest input, `n = 10^12`, without the visual. `10^12 = 2^12 · 5^12`. The loop runs `i` from 1 to 10^6. The last value, `i = 10^6`, is the root, because 10^6 · 10^6 = 10^12. It adds 1. The other 168 divisors come in 84 pairs, and each pair adds 2. That gives 168 + 1 = 169. The loop did 10^6 steps in all.

If you test your own code, pick inputs that each break one idea. Take 1, the smallest perfect square. Take a prime such as 13 or 999999999989, which has only 2 divisors. Take 36 and 10^12, perfect squares where the root must be counted once. Take 2147483648, which is 2^31, to catch a 32-bit `i * i`. Take 963761198400 for the largest answer. The expected answers are 1, 2, 2, 9, 169, 32 and 6720.

**Time complexity:** O(√n). For `n ≤ 10^12` that is at most 10^6 loop steps, a few milliseconds in C++ and Java and well under a second in Python.

**Space complexity:** O(1). We only keep `i` and the count.

Interesting observations:

- **Pairing halves the work, and √n cuts it to almost nothing.** It is not "half of n". It is "the square root of n", and for large `n` that is a huge difference: 10^6 against 10^12.
- **Only perfect squares have an odd number of divisors.** Every pair adds 2, except the root pair.
- **The answer can be small even when the work is large.** A prime near 10^12 has only 2 divisors, but we still have to check all 999999 candidates to be sure.

Common mistakes:

- Looping `k` from 1 to `n`. It is correct but O(n), and that is a TLE for `n` near 10^12.
- Adding 2 at `i = √n`. Perfect squares like 36 or 10^12 then come out 1 too big.
- Keeping `i` in an `int`. `i * i` wraps from `i = 46341`, and for `n` above 2^31 the loop does not stop in time.
- Writing `i * i < n` instead of `<=`. The root of a perfect square is then never counted.
- Using `sqrt` from floating point as the loop bound without care. It can be off by one for big values.

Related problems in this chapter: `halve-or-step` (another loop that looks long but is provably short) and `stacked-cups-total` (where a formula replaces a slow loop).

Interview follow-ups:

- **Print the divisors in increasing order.** In the loop, put each `i` in a list `small` and each partner `n / i` in a list `big` (skip the partner when it equals `i`). Then print `small`, then `big` in reverse. The partners come out from large to small, so reversing them gives increasing order. The cost is still O(√n).
- **Count divisors for many numbers at once, say every number from 1 to 10^6.** Calling the √n loop 10^6 times costs about 10^6 · 10^3 = 10^9 steps. Faster: for every `d` from 1 to 10^6, add 1 to every multiple of `d`. The total work is 10^6 · (1 + 1/2 + 1/3 + ...), which is about 10^6 · 14, so roughly 1.4 · 10^7 steps.
- **Use the prime factors instead.** If `n = p1^e1 · p2^e2 · ...`, the number of divisors is `(e1 + 1) · (e2 + 1) · ...`, because a divisor picks each exponent from 0 up to its maximum. For 12 = 2^2 · 3 that gives 3 · 2 = 6. For 10^12 = 2^12 · 5^12 it gives 13 · 13 = 169. For 963761198400 = 2^6 · 3^4 · 5^2 · 7 · 11 · 13 · 17 · 19 · 23 it gives 7 · 5 · 3 · 2^6 = 6720. Finding the factors by trial division is also O(√n) in the worst case, but it often finishes early.
- **What if `n` could be 10^18?** Then √n is 10^9, and the loop needs about 10^9 steps with a 64-bit `%` in each. That is several seconds, too slow. A common fix is to divide out every prime factor up to 10^6 first. What is left over is 1, a prime, a square of a prime, or a product of 2 different primes, and each case has a known divisor count. That idea is for a later chapter; the point here is that the bound tells you exactly when the √n loop stops being enough.
- **Sum of divisors instead of the count.** Same loop: add `i + n / i` for each pair, and only `i` when `i · i = n`. The sum can be several times larger than `n`, so it needs a 64-bit total.

**Revision card:** divisors pair up as `(i, n / i)` with `i ≤ √n`, so loop while `i * i <= n`: at most 10^6 steps for `n ≤ 10^12`. Add 2 per divisor and 1 when `i * i == n`. Keep `i` in `long long` / `long`, never `int`.

**You do not have to look at every number to find every divisor; looking up to the square root already meets one member of every pair.**
