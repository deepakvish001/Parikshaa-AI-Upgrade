## Problem

**Given `n` station codes `a[1..n]`, each from 1 to 1000000006, answer `q` tickets: for a ticket `(l, r)`, print `a[l] · a[l + 1] · ... · a[r]` modulo `M = 1000000007`.**

```
Input:
4 3
2 3 5 7
1 4
2 3
3 3

Output:
210
15
5
```

Stations 1 to 4 give `2 · 3 · 5 · 7 = 210`. Stations 2 to 3 give `3 · 5 = 15`. A ticket for station 3 alone gives its own code, 5.

## Understand The Problem

Let's not jump to code. This problem looks like the range sum problems of the prefix sums chapter, with `·` in place of `+`. Most of that idea carries over. One step does not, and that step is the whole lesson. So let's name the pieces first.

- **The codes:** `a[1..n]`, whole numbers from 1 to `M - 1`. None of them is 0 modulo `M`, and the statement says so on purpose.
- **A ticket:** a range `l..r` of stations, with `l ≤ r`.
- **The check code:** the product of the codes in the range, as a remainder modulo `M`.
- **Many tickets:** up to `10^5` of them, over up to `10^5` stations.

For sums we built running totals `pre[i] = a[1] + ... + a[i]` and answered each range with `pre[r] - pre[l - 1]`. For products the running value is `pre[i] = a[1] · a[2] · ... · a[i]`, with `pre[0] = 1` (the empty product), and the range is `pre[r] / pre[l - 1]`: the first `l - 1` codes cancel. Here are the running products of Sample 1:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a[i] | - | 2 | 3 | 5 | 7 |
| pre[i] | 1 | 2 | 6 | 30 | 210 |

Ticket `(2, 3)` is `pre[3] / pre[1] = 30 / 2 = 15`. Ticket `(3, 3)` is `pre[3] / pre[2] = 30 / 6 = 5`. So far, so easy. **The catch: with real codes, `pre[i]` is a number with up to a million digits, so we can only keep its remainder modulo `M`. And remainders cannot be divided.** The question is how to "divide" `pre[r]` by `pre[l - 1]` when we only know their remainders.

> **Note:** In an interview, when a range question uses `·` instead of `+`, ask 2 things at once: "can a value be 0?" and "is the answer taken modulo a prime?". With no zeros and a prime modulus, division can be replaced by an inverse. With zeros, or a modulus that is not prime, you need a different plan.

The shape of the solution, before we know it:

```
read n, q, a[1..n] -> prefix products mod M -> something that undoes a prefix -> each (l, r) in O(1) -> print q lines
```

### Questions about the input

- How many stations? **From 1 to 10^5.**
- How many tickets? **From 1 to 10^5.**
- How big is a code? **From 1 to 1000000006.** It fits in a 32-bit `int` (which holds up to 2147483647), but a product of 2 codes does not.
- Can a code be 0, or a multiple of `M`? **No.** That is what makes inverses possible.
- Is `l ≤ r` always? **Yes,** and both are between 1 and `n`.

### Questions about the output

- How many lines? **1 per ticket, `q` lines.**
- What range? **From 0 to 1000000006.** In fact never 0: `M` is prime, and a product of numbers that are not multiples of a prime is never a multiple of it.
- Can any multiplication overflow? Every value we keep is a remainder below `M`. The product of 2 of them is below `(10^9 + 7)^2`, about `1.000000014 · 10^18`. A signed 64-bit integer holds up to about `9.22 · 10^18`, so **every product of 2 remainders fits in `long long` or `long`, and none fits in `int`.** We take the remainder right after each multiplication, so no value ever grows past `M` before the next one.

**Why may we take the remainder after every step?** Write `x = M · s + x'` and `y = M · t + y'`, where `x'` and `y'` are the remainders. Then `x · y = M · (M · s · t + s · y' + t · x') + x' · y'`, so `x · y` and `x' · y'` differ by a multiple of `M` and have the same remainder. A product of many codes can therefore be reduced after each multiplication, and the final remainder is the same as if we had built the huge true product first. Subtraction works the same way. Division is the 1 operation with no such rule, and the next section shows why.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** Sample 1, `a = 2 3 5 7`, tickets `(1, 4)`, `(2, 3)`, `(3, 3)` → `210`, `15`, `5`.

**Why this example?** Every product is below `M`, so the remainders are the true products and we can check each answer with a pencil. It has a ticket that starts at station 1 (which uses `pre[0]`), a ticket in the middle and a ticket of 1 station.

**Example 2:** Sample 2, `a = 1000000006 1000000006 3`, tickets `(1, 2)`, `(1, 3)`, `(2, 3)` → `1`, `3`, `1000000004`.

**Why this example?** `1000000006` is `-1` modulo `M`. Products of these codes flip between `1` and `M - 1`, and `(-1) · 3 = -3` must come out as the remainder `1000000004`, not as a negative number.

**Example 3:** Sample 3, `a = 100000 100000 100000 7 9`, tickets `(1, 3)`, `(2, 4)`, `(4, 5)` → `993000007`, `999999517`, `63`.

**Why this example?** The codes are small, but `100000 · 100000 = 10^10` already passes 32 bits, and `10^15` passes `M` by far. This is where an `int` overflows and where the remainders stop being the true products.

**Example 4:** `a = 500000004 2 7`, ticket `(2, 3)` → `14`.

**Why this example?** `500000004` is the inverse of 2: `2 · 500000004 = 1000000008 = M + 1`. So `pre[2] = 1`, even though the true product is `1000000008`. A "small" remainder tells nothing about the size of the true number, and the ticket `(2, 3)` will show how dividing remainders breaks.

Let's start from station 1 and work Example 3 by hand, keeping only remainders:

- `pre[0] = 1`.
- `pre[1] = 1 · 100000 = 100000`.
- `pre[2] = 100000 · 100000 = 10^10`, and `10^10 - 9 · 1000000007 = 999999937`.
- `pre[3] = 999999937 · 100000 mod M = 993000007`. (Check: the true value is `10^15 = 10^6 · M - 7000000`, so the remainder is `M - 7000000 = 993000007`.)
- `pre[4] = 993000007 · 7 mod M = 951000007`.
- `pre[5] = 951000007 · 9 mod M = 559000007`.

And Example 2, where the codes are `-1`: `pre[1] = 1000000006`, then `pre[2] = 1000000006 · 1000000006 mod M = 1`, because `(-1) · (-1) = 1`, and `pre[3] = 1 · 3 = 3`. Ticket `(1, 2)` is `pre[2] = 1` and ticket `(1, 3)` is `pre[3] = 3`, both from station 1, so nothing needs to be divided. Ticket `(2, 3)` is `-1 · 3 = -3`, and the remainder of `-3` is `1000000007 - 3 = 1000000004`. Already here, `pre[3] = 3` and `pre[1] = 1000000006` show the problem: no integer division of 3 by 1000000006 gives 1000000004.

Ticket `(2, 4)` is `100000 · 100000 · 7 = 70000000000`, whose remainder is `999999517`. How do we get it from `pre[4] = 951000007` and `pre[1] = 100000`?

Observations:

- **Prefix products work for products like prefix sums work for sums.** `pre[r]` is `pre[l - 1]` times the answer: `pre[r] ≡ pre[l - 1] · answer (mod M)`.
- **So the answer is "`pre[r]` divided by `pre[l - 1]`" in the world of remainders.** We need a number that undoes multiplying by `pre[l - 1]`.
- **No code is 0 modulo `M`, and `M` is prime**, so no `pre[i]` is 0 modulo `M` either.

**A wrong turn first.** The direct translation of the sum formula: `pre[r] / pre[l - 1]` with integer division on the remainders. On Example 3, ticket `(2, 4)`: `951000007 / 100000 = 9510`. **But this gives the wrong answer!** The answer is `999999517`. On Example 4, ticket `(2, 3)`: `pre[3] = 7` and `pre[1] = 500000004`, so `7 / 500000004 = 0`, while the answer is `2 · 7 = 14`. Integer division works on true numbers. `pre[4]` is the true product minus some multiple of `M`, and that multiple of `M` does not divide evenly by `pre[1]`. **Lesson: remainders survive `+`, `-` and `·`, never `/`.**

What does survive is multiplication by an **inverse**. The inverse of `x` modulo the prime `M` is the number `x^(-1)` from 1 to `M - 1` with `x · x^(-1) mod M = 1`. It exists for every `x` that is not a multiple of `M`. And Fermat's little theorem gives it in 1 line: `x^(M - 1) mod M = 1`, so **`x^(-1) = x^(M - 2) mod M`**, 1 fast power of about 30 steps. Then

```
answer(l, r) = pre[r] · inverse(pre[l - 1]) mod M
```

On Example 3, ticket `(2, 4)`: the inverse of `100000` times `951000007` is `999999517`, the right answer. On Example 4, ticket `(2, 3)`: the inverse of `500000004` is 2 (they are each other's inverses), and `7 · 2 = 14`.

**A second wrong turn.** With the inverses in hand, someone writes `pre[r] · inverse(pre[l])`. On Example 1, ticket `(3, 3)`: `pre[3] · inverse(pre[3]) = 1`. **But this gives the wrong answer!** The answer is 5. Dividing by `pre[l]` also removes `a[l]`, the first station of the ticket. The stations before the ticket are `1..l - 1`, so we divide by `pre[l - 1]`. **Lesson: the same `l - 1` as in prefix sums. A ticket of 1 station is the quickest test for it.**

**Recap.** So far we have 3 insights. (1) Running products give every range as "`pre[r]` with `pre[l - 1]` taken out". (2) Taking it out cannot be a division of remainders; it is a multiplication by the inverse of `pre[l - 1]`. (3) The inverse exists because `M` is prime and no code is a multiple of `M`, and Fermat gives it as a power. What is left is only a question of speed.

### Brute force

The plain way multiplies the codes of each ticket:

```
for each ticket (l, r):
    prod = 1
    for i = l .. r:
        prod = prod * a[i] mod M
    print prod
```

It is clearly correct: it is the definition, with the remainder taken after each multiplication. Every product has both factors below `M`, so it fits in 64 bits.

How slow is it? A ticket can cover all `10^5` stations, and there can be `10^5` tickets: up to `10^10` multiplications. In our largest tests there are `5 · 10^4` tickets that each cover about 90% of `10^5` stations, about `4.5 · 10^9` multiplications, and the C++ version runs for more than 20 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Every ticket multiplies almost the same codes again. The prefix products do that work once.

### Better

Build `pre[0..n]` once. For each ticket, compute `inverse(pre[l - 1]) = pre[l - 1]^(M - 2)` with fast power and multiply. The exponent `M - 2 = 1000000005` has 30 binary digits, so each fast power is about 30 squarings and at most 30 more multiplications. That is O(n) to build and O(log M) per ticket: about `10^5 · 30 = 3 · 10^6` fast power steps for `10^5` tickets. This is already fast enough here, and it is a perfectly good solution. But there is a neat trick that makes every ticket O(1), and it is worth knowing, because the same trick builds inverse factorials in `ncr-mod-prime-queries`.

### Optimal

Let `ipre[i]` be the inverse of `pre[i]`. We could compute each one with its own fast power, `n + 1` fast powers in all. But they are linked:

```
pre[i - 1] = pre[i] / a[i]   so   ipre[i - 1] = ipre[i] · a[i]
```

In words: to undo the first `i - 1` codes, undo the first `i` codes and then multiply `a[i]` back in. So we need **only 1 fast power**, for `ipre[n] = pre[n]^(M - 2)`, and then walk back from `i = n` to `i = 1` with 1 multiplication each. At the end `ipre[0]` must be 1, which is a nice self-check.

Then each ticket is `pre[r] · ipre[l - 1] mod M`, 1 multiplication.

Let's walk Example 1. `pre = 1, 2, 6, 30, 210`. `ipre[4] = 210^(M - 2) mod M = 604761909`. Walking back:

- `ipre[3] = ipre[4] · a[4] = 604761909 · 7 mod M = 233333335`, the inverse of 30.
- `ipre[2] = 233333335 · 5 mod M = 166666668`, the inverse of 6.
- `ipre[1] = 166666668 · 3 mod M = 500000004`, the inverse of 2.
- `ipre[0] = 500000004 · 2 mod M = 1`. The self-check holds.

The tickets: `(1, 4)` is `pre[4] · ipre[0] = 210 · 1 = 210`. `(2, 3)` is `pre[3] · ipre[1] = 30 · 500000004 mod M = 15`. `(3, 3)` is `pre[3] · ipre[2] = 30 · 166666668 mod M = 5`. All 3 match the hand run, and none of them divides anything.

Check a value: `30 · 233333335 = 7000000050 = 7 · 1000000007 + 1`. So `233333335` really is the inverse of 30.

**Why walk back, and not forward?** Forward would be `ipre[i] = ipre[i - 1] · inverse(a[i])`, which needs the inverse of every code: `n` fast powers again. Walking back needs no inverse of any code, only multiplications by the codes themselves, because going from `i` to `i - 1` removes a code from the prefix, and removing `a[i]` from an inverse means multiplying it back in. The single fast power at the top, `pre[n]^(M - 2)`, pays for all `n + 1` inverses.

> **Note:** All of this needs every `pre[i]` to be nonzero modulo `M`. One code that is a multiple of `M` makes `pre[n] = 0`, which has no inverse, and then `ipre` is 0 everywhere. This problem promises codes from 1 to `M - 1`. If zeros were allowed, you would count the zeros in each range with a prefix count and keep the products of the nonzero codes only.

**C++.**

```cpp
vector<long long> pre(n + 1, 1), ipre(n + 1, 1);
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] * a[i] % MOD;
}
ipre[n] = power_mod(pre[n], MOD - 2);
for (int i = n; i >= 1; i--) {
    ipre[i - 1] = ipre[i] * a[i] % MOD;
}
// for each ticket (l, r):
long long ans = pre[r] * ipre[l - 1] % MOD;
```

`a`, `pre` and `ipre` are all `long long`. Each multiplication has both factors below `M`: `pre[i - 1]` and `a[i]`, `ipre[i]` and `a[i]`, `pre[r]` and `ipre[l - 1]`. So each product is below about `1.000000014 · 10^18` and fits. If `a` were a `vector<int>`, `pre[i - 1] * a[i]` would still be computed in `long long`, because 1 factor is `long long`; but making everything `long long` avoids having to think about it. `power_mod` is the usual iterative fast power, named so that it does not clash with `pow`.

**Java.**

```java
long[] pre = new long[n + 1], ipre = new long[n + 1];
pre[0] = 1;
for (int i = 1; i <= n; i++) {
    pre[i] = pre[i - 1] * a[i] % MOD;
}
ipre[n] = powerMod(pre[n], MOD - 2);
for (int i = n; i >= 1; i--) {
    ipre[i - 1] = ipre[i] * a[i] % MOD;
}
// for each ticket (l, r):
long ans = pre[r] * ipre[l - 1] % MOD;
```

`new long[n + 1]` starts with zeros, so `pre[0] = 1` must be set by hand (in C++ the vectors start at 1). Java's `long` is 64-bit and the same bound holds. With `int` arrays, `pre[i - 1] * a[i]` would be an `int` product: it wraps silently as soon as it passes `2147483647`, long before the `% MOD`. On Sample 3, `100000 * 100000` in `int` is `1410065408`, not `10000000000`, and every value after it is garbage. Nothing crashes and nothing warns.

**Why is it correct?** `pre[r] = pre[l - 1] · (a[l] · ... · a[r])` holds for true numbers, so it holds modulo `M`. Multiply both sides by `ipre[l - 1]`, for which `pre[l - 1] · ipre[l - 1] ≡ 1`: the left side becomes `pre[r] · ipre[l - 1]` and the right side becomes the answer. And `ipre[i - 1] = ipre[i] · a[i]` is right because `pre[i - 1] · ipre[i] · a[i] = pre[i] · ipre[i] ≡ 1`. By walking back from a correct `ipre[n]`, every `ipre[i]` is correct.

**Complexity boxes.** The brute force is O(n · q). What could be better? O(n + q · log M) with 1 fast power per ticket, which is already fine. O(n + q) for the tickets plus 1 fast power is the best possible, because we must at least read `n + 2q` numbers. Sorting or binary search do not help here: the stations must stay in order, and the products are not monotone.

## Writing The Solution

If the 2 arrays and the walk back are clear, the code is short. Sanity checks first:

- Are `pre` and `ipre` of size `n + 1`, with `pre[0] = 1`?
- Is every value a 64-bit integer, and is the remainder taken right after every multiplication?
- Is `ipre[n]` the only fast power, and is the walk back `ipre[i - 1] = ipre[i] · a[i]` for `i = n` down to 1?
- Is `ipre[0]` equal to 1 at the end? (A quick assert while testing.)
- Is the answer `pre[r] · ipre[l - 1]`, with `l - 1`, not `l`?
- Is `MOD` the integer `1000000007`, not `1e9 + 7`?
- Are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have `10^5` codes and `5 · 10^4` tickets, close to 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A small script that makes random codes and tickets with `n` and `q` up to 10, runs both solutions and compares, finds the `ipre[l]` slip at once (any ticket with `a[l] ≠ 1` shows it). It finds dividing remainders as soon as a prefix passes `M`, which needs codes above about 30000 or long tickets. And it finds `int` products only with codes above about 46341, so make the random codes big.

[[code-tabs]]

The C++, Java and C versions are the same program: read the codes, build `pre` in 1 loop, compute `ipre[n]` with 1 fast power, walk back, and answer each ticket with 1 multiplication. The Python version uses the built-in `pow(pre[n], MOD - 2, MOD)` for the 1 inverse. JavaScript numbers are exact only up to `2^53`, about `9 · 10^15`, and a product of 2 remainders reaches `10^18`. Instead of `BigInt` for `2 · 10^5` multiplications, the JavaScript version uses a small `mulMod` that splits 1 factor into its high and low 16 bits, so every partial product stays below `2^47`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the prefix products grow, the inverses come back from 1 fast power, and each ticket answered with 1 multiplication.

[[visual:ticket-codes-dry-run]]

`pre` becomes 2, 6, 30, 210, the walk back gives the inverses of 30, 6, 2 and 1, and the tickets give 210, 15 and 5.

**Time complexity:** O(n) for `pre`, O(log M) for the 1 fast power, O(n) for the walk back, and O(1) per ticket, so O(n + q + log M) in all: about `3 · 10^5` multiplications for `n = q = 10^5`, against up to `10^10` for the brute force.

**Space complexity:** O(n) for `a`, `pre` and `ipre`.

**Better versus optimal, in practice.** With `10^5` tickets, 1 fast power per ticket is about `3 · 10^6` multiplications, a few milliseconds in C++. So on these limits the walk back is not needed to pass; it is a cleaner design with a free self-check (`ipre[0] = 1`), and it matters when the inverses are used many times, as in a table of inverse factorials that answers `10^6` questions about `C(n, r)`.

Interesting observations:

- **Prefix sums become prefix products by swapping `+` for `·` and `-` for an inverse.** `pre[0]` becomes 1 instead of 0.
- **Remainders cannot be divided, but they can be multiplied by an inverse.** That needs a prime modulus and a value that is not a multiple of it.
- **1 fast power is enough for all `n + 1` inverses.** Walk back with `ipre[i - 1] = ipre[i] · a[i]`.
- **A small remainder says nothing about the true size.** `pre[2] = 1` in Example 4 stands for `1000000008`.
- **No answer is ever 0 here.** A 0 in the output means a bug.

**A property check without the brute force.** For any `l ≤ m < r`, the ticket `(l, m)` times the ticket `(m + 1, r)` must equal the ticket `(l, r)` modulo `M`, because the 2 ranges together cover `l..r` exactly once. And the ticket `(1, n)` must equal `pre[n]`. A test script can check these on a large random input, where the brute force is too slow, and it catches an off-by-one at `l - 1` or `r` at once.

How we tested it:

- The brute force, multiplying each range, checked every small test.
- Tickets of 1 station and tickets from station 1 catch `ipre[l]` and check `ipre[0]`.
- Codes of `50000` and `100000` catch `int` products.
- Codes like `500000004`, and products that pass `M`, catch dividing remainders.
- Codes of `1000000006` (`-1`) check that answers stay in `0..M - 1`.
- `10^5` stations with `5 · 10^4` tickets that cover about 90% of them catch multiplying per ticket.

Common mistakes:

- `pre[r] / pre[l - 1]` on remainders.
- Keeping `pre` or the codes in 32-bit `int`.
- `ipre[l]` instead of `ipre[l - 1]`.
- Starting `pre[0]` at 0 (Java's default), which makes every product 0.
- Computing a fresh fast power for every `ipre[i]` and calling it O(n): it is O(n · log M), fine, but not the trick.

Related problems in this chapter: `fair-share-fraction-mod` (a range average printed as `P · Q^(-1)`, prefix sums with an inverse of the length), `ncr-mod-prime-queries` (the same walk back builds inverse factorials from 1 Fermat inverse) and `divisor-sum-from-factorization` (inverses of `p - 1`, with the case where the inverse does not exist).

Interview follow-ups:

- **What if a code can be 0?** Keep a prefix count of zeros. A ticket with a zero inside answers 0; for the others, use prefix products of the nonzero codes (treat 0 as 1 in `pre`).
- **What if the modulus is not prime, say `10^9`?** Inverses may not exist. Use a sparse table or a segment tree of products, which needs only `·`: O(log n) or O(1) per ticket.
- **What if a code can change between tickets?** Prefix arrays go stale. A segment tree of products answers and updates in O(log n).
- **What if a ticket asks for the product of all codes except those in `l..r`?** That is `pre[l - 1] · (pre[n] · ipre[r])`, still O(1).
- **What if the modulus is another prime, like `998244353`?** Everything works the same way; only the exponent of the inverse changes to that prime minus 2. The 64-bit bound still holds, because both factors stay below the modulus.
- **What if the tickets come online, each one depending on the last answer?** Nothing changes: both arrays are built before the first ticket, and each answer is still O(1).
- **What if you need the inverses of all numbers 1 to `n`?** There is an O(n) recurrence, `inv[i] = -(M / i) · inv[M mod i] mod M`, and inverse factorials use the same walk back as here.

**Revision card:** `pre[0] = 1`, `pre[i] = pre[i - 1] · a[i] mod M`; `ipre[n] = pre[n]^(M - 2)`, `ipre[i - 1] = ipre[i] · a[i]`; answer `pre[r] · ipre[l - 1] mod M`; O(n + q + log M); 64-bit for every product.

**To divide a remainder by a prefix, multiply by its inverse, and get all the prefix inverses from 1 fast power by walking back.**
