## Problem

**For each of `t` test cases, print the product of the `n` values and the sum of `a_i · a_j` over all pairs `i < j`, both modulo `10^9 + 7`, as numbers from 0 to `10^9 + 6`.**

```
Input:
3
3
2 3 4
3
-1 2 3
4
1000000000 1000000000 1000000000 1000000000

Output:
24 26
1000000001 1
2401 294
```

The first round is easy: 2 · 3 · 4 = 24, and 2 · 3 + 2 · 4 + 3 · 4 = 26. The other 2 rounds are where the statement's words start to matter.

## Understand The Problem

### Reading the statement

This statement is short, and almost every word in it changes the code. Let's read it the way you read a contest statement: slowly, with a pen, marking the words and the limits that decide the solution.

- **"modulo `10^9 + 7`" and its definition.** The statement says what it means: the unique `r` with `0 ≤ r < m` such that `x − r` is divisible by `m`. So the answer is never negative. For a product of -6 we must print 1000000001, because -6 − 1000000001 = -1000000007, which is divisible by `10^9 + 7`. The misreading: "modulo means the `%` operator". In C++ and Java, `-6 % 1000000007` is -6. A program that prints that gets Wrong Answer.
- **"may be 0 or negative".** A 0 makes the product 0. A negative value makes the sign of the product and of the pair sum flip around. So both outputs can be "negative before the modulo", and both need the fix above.
- **"pairs of positions `i < j`".** Every unordered pair counts once. Not `i = j` (that would add the squares), and not both `(i, j)` and `(j, i)` (that would double the sum).
- **`|a_i| ≤ 10^9`.** 1 value fits in a 32-bit `int`. The product of 2 values reaches `10^18`. That still fits in a 64-bit `long long` (up to about 9.2·10^18), but the product of 3 values does not. So we must reduce after every single multiplication. The misreading: "64 bits is huge, I will take the modulo at the end". That program overflows and gets Wrong Answer.
- **"the sum of `n` over all test cases does not exceed 80000".** This is the most important limit. It says the whole input has at most 80000 values, however they are split into tests. So 1 pass over every test is cheap. But 1 test may have all 80000 values, and then the number of pairs is 80000 · 79999 / 2, about 3.2·10^9. The misreading: "`t` can be 10^4, so each test must be tiny". It is not. A loop over all pairs gets Time Limit Exceeded.
- **"`t` rounds".** Every round starts from nothing. The product starts at 1 and the sums start at 0 again for each test. Forgetting that reset is the classic multi-test bug.

> **Note:** Read the output format as carefully as the input format. "Both numbers must be in the range `[0, 10^9 + 6]`" is the sentence that rules out a negative answer. A wrong verdict on test 1 often comes from 1 skipped sentence, not from a bad algorithm.

Now in our own words. Each round has `n` integers. We want 2 numbers: `P`, the product of all of them, and `Q`, the sum of `a_i · a_j` over all pairs `i < j`. Both are huge, so we print `P mod M` and `Q mod M` with `M = 10^9 + 7`, as values from 0 to `M − 1`.

Questions about the output:

- How many lines? Exactly `t`, 1 per test, with 2 numbers each.
- What if `n = 1`? The product is that 1 value (as a residue). There are no pairs, so `Q` is the empty sum: 0.
- Is any answer missing? No. Every test has exactly 1 correct line.

## Coming Up With The Solution

We work the samples by hand first, then list the edge cases, then write a brute force, and only then look for the fast idea.

**Example 1:** `2 3 4` → `24 26`.

**Why this example?** Nothing is big and nothing is negative, so we can see what `Q` means. The pairs are (2, 3), (2, 4) and (3, 4): 6 + 8 + 12 = 26. A second way to get it: `(2 + 3 + 4)^2 = 81` contains every square once and every pair twice. The squares add up to 4 + 9 + 16 = 29. So `Q = (81 − 29) / 2 = 26`. Keep this formula in mind; we will come back to it.

**Example 2:** `-1 2 3` → `1000000001 1`.

**Why this example?** It is the first negative answer. The product is -6. The pairs give -2 − 3 + 6 = 1. So `Q` is fine as it is, but `P` must be written as -6 + 1000000007 = 1000000001. A program that prints `-6 1` reads the same numbers, does the same arithmetic, and still gets Wrong Answer. Only the output rule is different.

**Example 3:** four values of `10^9` → `2401 294`.

**Why this example?** The true product is `10^36`, and nothing in C++ or Java can hold it. Here is a trick that makes it easy by hand: `10^9 = M − 7`, so modulo `M` the value `10^9` behaves exactly like -7. Then the product is `(−7)^4 = 2401`. There are 6 pairs, and each pair is `(−7) · (−7) = 49`, so `Q = 6 · 49 = 294`. This example is in the samples on purpose: it is the one that breaks a program that reduces too late.

Sample 3 in the problem uses the same trick: `-10^9 -10^9 10^9` behaves like `7, 7, −7`. The product is `7 · 7 · (−7) = −343`, printed as 1000000007 − 343 = 999999664. The pairs are `49 − 49 − 49 = −49`, printed as 999999958. The true product `10^27` was positive, and the true `Q = −10^18` was negative: you cannot guess the residue from the sign.

Edge cases, written down before any code:

- `n = 1`: `Q = 0`, and `P` is the value's residue. For `-10^9` that is 7.
- A 0 anywhere: `P = 0`. `Q` is still the sum over the other pairs.
- All values negative: the sign of `P` depends on whether `n` is odd.
- Many tests in a row: the second test must not see the first test's product.
- 1 test with 80000 values of size near `10^9`: the overflow and the time limit, both at once.

### Brute force

Do what the statement says. Multiply all values; for every pair `i < j` add `a_i · a_j`; reduce at the end.

```
for each test:
    P = 1
    for i = 1 .. n: P = P * a_i
    Q = 0
    for i = 1 .. n:
        for j = i + 1 .. n:
            Q = Q + a_i * a_j
    print P mod M, Q mod M      (as values in [0, M - 1])
```

In Python this is plainly correct: its integers never overflow, and `x % M` is already in `[0, M)` when `M` is positive. That makes it a perfect checker for small tests. But it is slow in 2 ways. The pair loop does `n · (n − 1) / 2` products, about 3.2·10^9 for `n = 80000`. And the exact product of 80000 values has hundreds of thousands of digits, so even 1 multiplication becomes expensive. In C++ or Java the brute force is not even correct, because the exact numbers do not fit.

### Optimal

We need 2 ideas: how to keep the numbers small, and how to avoid the pair loop.

**Idea 1: reduce after every step.** Modular arithmetic has 2 rules that make this legal:

```
(x + y) mod M = ((x mod M) + (y mod M)) mod M
(x * y) mod M = ((x mod M) * (y mod M)) mod M
```

So we may replace every value by its residue `r` in `[0, M)` at the start, and reduce after every addition and multiplication. The final residue is the same as if we had computed the huge exact number and reduced once. Each residue is below `M`, about `10^9`, so the product of 2 residues is below `10^18 + 1.4·10^10`, which fits in a 64-bit signed integer. Reduce, and the next multiplication starts again from a number below `M`.

The residue of a negative value: in C++ and Java, `x % M` has the sign of `x`. So we write `r = ((x % M) + M) % M`. For `x = −1` this gives `(−1 + M) % M = M − 1`. For `x = 5` it gives `(5 + M) % M = 5`. Python's `%` already returns a value in `[0, M)`, so `x % M` is enough there.

**Idea 2: the pair sum as a running sum.** Group the pairs by their right end `j`. Value `a_j` pairs with every earlier value, so together those pairs give `a_j · (a_1 + ... + a_{j−1})`. So:

```
Q = sum over j of a_j * (sum of a_1 .. a_(j-1))
```

Walk left to right and keep `pre`, the sum of the values before the current one. For each new value: add `r · pre` to `q`, then add `r` to `pre`. Each pair `i < j` is counted exactly once: at step `j`, inside `pre`, through its left end `i`. No pair is counted with `i = j`, because `r` is added to `pre` only after it was used.

The whole step for 1 value:

```
r   = ((x % M) + M) % M
q   = (q + r * pre) % M
pre = (pre + r) % M
p   = p * r % M
```

and `p = 1, pre = 0, q = 0` at the start of every test.

On Example 2 (`-1 2 3`): after -1, `pre` is `M − 1` and `p` is `M − 1`. After 2, `q` is `2 · (M − 1) mod M = M − 2` (that is, -2), `pre` is 1 and `p` is `M − 2`. After 3, `q` is `(M − 2) + 3 · 1 = M + 1`, reduced to 1, and `p` is `(M − 2) · 3 mod M = M − 6 = 1000000001`. The program prints `1000000001 1`.

**The other road: `(S^2 − sum of squares) / 2`.** Example 1 suggested a formula: `Q = (S^2 − Σ a_i^2) / 2`, where `S` is the plain sum. It is correct, and it is a fine solution. But "divide by 2" needs care under a modulo. The number `X = S^2 − Σ a_i^2` is always even. Its residue may not be. For example, if `X = 1000000008`, its residue is 1, and `1 / 2` in integer division is 0, while the true answer is `X / 2 = 500000004`. The fix is to multiply by the **modular inverse** of 2: the number `inv2` with `2 · inv2 mod M = 1`. Since `2 · 500000004 = 1000000008 = M + 1`, `inv2 = 500000004`. Then `Q mod M = (X mod M) · 500000004 mod M`. Check: `1 · 500000004 = 500000004`. It works because `M` is odd (a prime, in fact), so 2 has an inverse. We use the running sum in our code because it needs no inverse and no special number, but both roads are O(n).

**Wrong turn 1: reduce only at the end.** "A `long long` holds 9.2·10^18, that is a lot of room." So the program makes the residues correctly and then does `p *= r` and `q += r * pre` without `% M`, reducing once before printing. **But this gives the wrong answer!** On Example 3 the residues are 1000000000 each. After 2 of them `p` is `10^18`, fine. The third multiplication makes `10^27`, which does not fit, and the value wraps around. Our version prints `91185564 294` instead of `2401 294`. The `q` here was still right only because it stayed small; on the large tests it wraps too. The rule: never let 2 unreduced products meet.

> **Note:** A good habit for every modulo problem: after each `*`, write `% M` on the same line. A product of 2 numbers below `M` is the largest thing your code should ever hold. Then you never need to think about where the overflow starts.

**Wrong turn 2: a negative residue.** The Java program `r = x % M` reduces after every step, so it never overflows. On Example 2 it prints `-6 1`. On sample 3 it prints `999999664 -49`: the product came out positive by luck of 2 negatives, and the pair sum did not. The statement's definition asks for `[0, M − 1]`, and the checker compares exactly.

**Wrong turn 3: the pair loop.** With correct residues and correct reductions, the double loop gives correct answers, and it passes every small test. On 1 test with `n = 80000` it does 3.2·10^9 multiplications with `%`. Our C++ version ran for more than 10 seconds on that test. The limit is 1 second.

**Wrong turn 4: no reset between tests.** If `p`, `pre` and `q` live outside the test loop, the second test multiplies on top of the first. Sample 1 catches it at once: the second line would start from `p = 24`.

**C++.** `long long` for `p`, `pre`, `q` and `r`, and `((x % M) + M) % M` for each value. `r * pre` is a `long long` times a `long long`, below `10^18 + 1.4·10^10`, safe. If you write `M` as `1e9 + 7`, it is a `double`: write `1000000007LL` instead.

**Java.** The same with `long`. `Math.floorMod(x, M)` is a built-in way to get a value in `[0, M)`. With 80000 values, a byte reader or `StreamTokenizer` keeps the input fast.

**JavaScript.** A product of 2 residues reaches `10^18`, far past `2^53`, so a `number` loses digits. Our reference uses `BigInt` for the arithmetic.

## Writing The Solution

The plan is already code. Sanity checks before typing:

- Are `p`, `pre` and `q` set to 1, 0 and 0 inside the test loop?
- Is every value turned into a residue in `[0, M)` before it is used?
- Is there a `% M` after every `*` and every `+`?
- Is `q` updated before `pre`? (If `pre` is updated first, each value pairs with itself.)
- Is the whole output built in 1 string and printed once?

[[code-tabs]]

The C++ code reads `t`, and for each test reads `n` and then the values 1 at a time; it never needs to store them. The Java code is the same with a small byte reader for speed. The Python code reads all tokens at once and walks through them with a position `pos`. All 3 print 1 line per test at the end.

## Testing / Reflection

First, let's watch the code on 2 small tests: `2 3 4` and `-1 2 3`.

[[visual:pair-product-dry-run]]

For `2 3 4`: after 2, `p = 2`, `pre = 2`, `q = 0`. After 3, `q = 0 + 3 · 2 = 6`, `pre = 5`, `p = 6`. After 4, `q = 6 + 4 · 5 = 26`, `pre = 9`, `p = 24`. The line `24 26` is printed, and the 3 numbers start again. For `-1 2 3` the residues are 1000000006, 2 and 3, and the line `1000000001 1` comes out, exactly as we worked it by hand.

Before submitting, run all 3 samples and compare every character. Then check the edge cases from step 2 by hand:

- `1` test, `n = 1`, value `-1000000000`: `r = 7`, so the line is `7 0`.
- `3 0 -2 7 1`: `p` becomes 0 at the second value and stays 0. The pair sum is `(9^2 − 63) / 2 = 9`. The line is `0 9`.
- `-1 -1 -1`: product -1, printed as 1000000006; pairs `1 + 1 + 1 = 3`.

Then the stress test: the brute force against the fast code on many tiny inputs.

```
for i in $(seq 1 300); do
  echo "$i 3 7 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Each input has 3 tests of 7 values from -5 to 5, so 0s, negative products and negative pair sums come up all the time. The reference agreed with the brute force on all 300. The Java version with `x % M` failed on the first seed that had a negative result.

> **Note:** Small values do not hide the negative bug, but they do hide the overflow bug: with values from -5 to 5 a product never comes near 2^63. That is why the tests also have 80000 values near `10^9`. A stress test is only as good as the inputs it tries.

**Time complexity:** O(n) per test, so O(sum of n) = O(80000) for the whole input. Each value costs 3 multiplications and 3 `%`.

**Space complexity:** O(1) beyond the input: the values are used once and never stored.

Interesting observations:

- **`10^9 = M − 7`.** Values near `10^9` behave like small negative numbers modulo `M`. That is a quick way to check big examples by hand.
- **A residue says nothing about the sign.** A positive product can print as 999999664; a negative one can print as 1.
- **Pairs by their right end.** "Sum over pairs" often becomes "for each `j`, `a_j` times the sum before it". The same running-sum idea counts pairs with equal values, pairs with a given difference, and more.
- **Dividing under a modulo is multiplying by an inverse.** It exists here because `M` is prime and 2 is not a multiple of `M`.

How we tested it:

- The brute force checked every small test, including many tests in 1 input.
- Values near `10^9` with 80000 values catch reducing too late.
- Inputs with only negative values catch a negative residue.
- 1 test with `n = 80000` stops the pair loop.

Common mistakes:

- Printing `x % M` for a negative `x` in C++ or Java.
- Reducing only at the end.
- Writing `M` as `1e9 + 7` (a `double`) in C++.
- Updating `pre` before `q`, which adds the squares.
- Forgetting to reset between tests.

Related problems in this chapter: `many-tests-light-reset` (what to clear between tests, and what not) and `any-valid-pair` (another statement where "the sum of `n`" decides the method).

Interview follow-ups:

- **What if we want the sum over all triples `i < j < k`?** Keep 2 running sums: `pre1` (sum of values) and `pre2` (sum over pairs so far). For each value: `triples += r · pre2`, then `pre2 += r · pre1`, then `pre1 += r`.
- **What if `M` were not prime, say `10^9`?** The running-sum method still works, because it never divides. The inverse of 2 would not exist for an even `M`.
- **What if values reached `10^18`?** Reduce each value first: its residue is still below `M`, so nothing else changes.

**Revision card:** turn each value into `((x % M) + M) % M`; reduce after every `*` and `+`; pair sum = for each value, `q += r · pre` then `pre += r`; reset `p = 1, pre = 0, q = 0` per test.

**A modulo answer is a number from 0 to M − 1: make every residue non-negative, reduce after every product, and let the running sum count the pairs.**
