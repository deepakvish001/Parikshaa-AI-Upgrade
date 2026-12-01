## Problem

**For each line `b e m`, with `b` and `e` up to `10^18` and `m` up to `10^9`, print `b^e mod m`, using a recursive fast power `fastPow(b, e, m)` that computes `b^(e/2)` once and squares it.**

```text
Input          Output
2              24
2 10 1000      0
7 5 1
```

`2^10 = 1024`, and `1024 mod 1000 = 24`. Every number leaves remainder 0 when divided by 1, so `7^5 mod 1 = 0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a power problem, the size of the exponent decides everything. "Is `e` up to 5000 or up to `10^18`?" is the difference between a loop and a completely different idea.

Let's break the statement into its **key parts**:

- We get `t` **lines**, each with three numbers `b`, `e` and `m`.
- For each line we print **one remainder**, from `0` to `m - 1`.
- `b` and `e` can be **as large as `10^18`**. This is important: it rules out any method that takes `e` steps.
- `m` can be as small as **1**.
- We must write `fastPow(b, e, m)` **recursively**, and it must **halve** `e` in every call.

Before any logic, let's write the shape of the code:

```cpp
long long fastPow(long long b, long long e, long long m) {
    // base case: e == 0
    // recursive case: half = fastPow(b, e / 2, m), once
    //                 square it, and one more b if e is odd
}
```

We don't know the body yet. But we know what goes in (three numbers), what comes out (one remainder below `m`), and that the depth must be small, about the number of bits of `e`.

### Questions about `e`

- Can `e` be 0? **Yes.** Then `b^e = 1`.
- How big can `e` be? **Up to `10^18`.** A loop of `10^18` steps, at a billion steps per second, takes more than 30 years.
- Is `e / 2` an integer division? **Yes.** For `e = 5`, `e / 2 = 2`, and one factor is left over.

### Questions about `b`

- Can `b` be 0? **Yes.** `0^e = 0` for `e ≥ 1`, and `0^0` counts as 1 here.
- Can `b` be bigger than `m`? **Yes, much bigger:** `b` up to `10^18`, `m` up to `10^9`.
- Can `b` be negative? **No.** `0 ≤ b`. (The last problem handled negative bases.)

### Questions about `m`

- Can `m` be 1? **Yes.** Then every remainder is 0, including `b^0 mod 1`.
- How big can `m` be? **Up to `10^9`.** It is not always a prime, and it does not need to be.

### Questions about the products

- Does `half · half` fit in 64 bits? `half` is a remainder, so `half < m ≤ 10^9`, and `half · half < 10^18`. **Yes.**
- Does `result · b` fit? **Only if `b` is reduced first.** If `b` stays at `10^18`, `result · b` can reach `10^27`. So we compute `b % m` once, before the first call.

> **Note:** A 64-bit signed number holds up to about `9.2 · 10^18`. Two factors below `10^9` are always safe. One factor of `10^18` and one of `10^9` are never safe. Reducing every factor below `m` before you multiply is the whole overflow rule for this problem.

### Questions about the output

- One line per input line, in the same order.
- The answer is always from `0` to `m - 1`. Since `b ≥ 0`, no remainder is ever negative, so we never need the `+ m` fix from the last problem.
- Is there always an answer? **Yes.** Every `b^e` has a remainder, even `0^0`, which counts as 1.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 10 1000   ->  24
```

**Why this example?** It is small enough to check by hand (`2^10 = 1024`), and the remainder is not the number itself, so we see `% m` at work. The exponent 10 is even, then 5 is odd: both cases of the recursion appear.

```text
7 5 1       ->  0
```

**Why this example?** It tests `m = 1`. Every answer must be 0, and even the base case must return `1 % 1 = 0`, not 1.

```text
2 5 1000    ->  32
```

**Why this example?** An odd exponent. `5 / 2 = 2`, and `(2^2)^2 = 16`, which is not `2^5`. The missing factor 2 must come back. This example catches the "forgot the odd case" mistake on its own.

```text
1000000000000000000 1000000000000000000 999999937   ->  202779993
```

**Why this example?** The largest `b` and `e`. Here a method with `e` steps never finishes, and a `b` that is not reduced overflows.

We will hand run the first example, `2 10 1000`, and then look at `7 5 1`.

Some observations:

- `b^e` has far too many digits to store when `e = 10^18`. We can only ever keep **remainders**, never the true power.
- The remainder of a product depends only on the remainders of the factors: `(x · y) mod m = ((x mod m) · (y mod m)) mod m`. So we may take `% m` after every multiplication.
- Any method that takes `e` steps is too slow. We need something like `log2(e)` steps, about 60.

### Brute force

The most direct idea multiplies `b` into the answer `e` times:

```python
result = 1 % m
for _ in range(e):
    result = result * b % m
```

The plain recursion from the last problem, `powMod(b, e) = b · powMod(b, e - 1)`, is the same idea with the loop turned into calls. Both are correct. Both take `e` steps: fine for `e = 5000`, hopeless for `e = 10^18`. The recursion is even worse here, because it would also be `10^18` calls deep.

The brute force uses only one fact: `b^e = b · b^(e - 1)`. It peels off one factor at a time. To go faster we need a way to peel off **half** of the factors at once.

### Optimal

Look at `2^10`. It is `2 · 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2 · 2`. Split the ten factors into two equal groups of five:

```text
2^10 = (2 · 2 · 2 · 2 · 2) · (2 · 2 · 2 · 2 · 2) = 2^5 · 2^5 = (2^5)²
```

So if we know `2^5 = 32`, one multiplication gives `2^10 = 32 · 32 = 1024`. Now `2^5`: five factors do not split into two equal groups. Two groups of two, and one factor left over:

```text
2^5 = (2 · 2) · (2 · 2) · 2 = (2^2)² · 2
```

That gives the key insight, for integer division `e / 2`:

- **If `e` is even:** `b^e = (b^(e/2))²`.
- **If `e` is odd:** `b^e = (b^(e/2))² · b`.

Each step **halves** `e`. From `10^18`, halving reaches 0 after about 60 steps. Here is the recursion, with `% m` after every product:

```python
def fast_pow(b, e, m):
    if e == 0:
        return 1 % m
    half = fast_pow(b, e // 2, m)
    result = half * half % m
    if e % 2 == 1:
        result = result * b % m
    return result
```

The **base case** is `e == 0`: `b^0 = 1`, written as `1 % m` so that `m = 1` gives 0. The **recursive case** makes **one** call, on `e // 2`, saves the answer in `half`, squares it, and adds the extra factor `b` when `e` is odd.

The **leap of faith** is the same as always: we trust that `fast_pow(b, e // 2, m)` returns `b^(e // 2) mod m`, and we only check that one step turns it into `b^e mod m`. The two formulas above are exactly that check.

Let's run it by hand on `2 10 1000`, starting from the first call. On the way down, `e` halves: 10, 5, 2, 1, 0.

```text
fastPow(2, 10) waits for fastPow(2, 5)      half = 32: 32·32 % 1000 = 24, e even   returns 24
  fastPow(2, 5) waits for fastPow(2, 2)     half = 4:  4·4 = 16, e odd, 16·2 = 32   returns 32
    fastPow(2, 2) waits for fastPow(2, 1)   half = 2:  2·2 = 4, e even              returns 4
      fastPow(2, 1) waits for fastPow(2, 0) half = 1:  1·1 = 1, e odd, 1·2 = 2      returns 2
        fastPow(2, 0): base case            1 % 1000 = 1                            returns 1
```

- `fastPow(2, 0)` is the base case and returns 1.
- `fastPow(2, 1)`: `half = 1`, `1 · 1 = 1`, and `e = 1` is odd, so `1 · 2 = 2`. Indeed `2^1 = 2`.
- `fastPow(2, 2)`: `half = 2`, `2 · 2 = 4`, `e` even. `2^2 = 4`.
- `fastPow(2, 5)`: `half = 4`, `4 · 4 = 16`, `e` odd, `16 · 2 = 32`. `2^5 = 32`.
- `fastPow(2, 10)`: `half = 32`, `32 · 32 = 1024`, and `1024 % 1000 = 24`. We print 24.

Five calls instead of ten multiplications. For `e = 10^18` it is 61 calls instead of `10^18`.

Now `7 5 1`. First `b = 7 % 1 = 0`. The base case returns `1 % 1 = 0`, and every frame above it squares 0 and multiplies by 0, so every frame returns 0. We print 0. With the base case `return 1`, the frames above would still give 0 here, because `e = 5 > 0`. But the line `5 0 1` would print 1: the base case itself is the answer, and it must be `1 % m`.

> **Note:** The exponent `e = 10^18` has 60 binary digits. Each call removes the last binary digit of `e` (that is what `e / 2` does), and the odd check looks at that digit. So the depth is the number of bits of `e`, plus one call for `e = 0`: at most 61.

A wrong turn worth seeing: the formula says `b^e = b^(e/2) · b^(e/2)`, so a natural first version writes it exactly like that:

```python
result = fast_pow(b, e // 2, m) * fast_pow(b, e // 2, m) % m
```

It gives the right answer, and on small tests it looks fine. **But it is not fast at all.** Count the calls for a few exponents:

```text
e            calls with half saved    calls with two calls per level
10           5                        31
1000         11                       2047
10^9         31                       about 2.1 · 10^9
10^18        61                       about 2.3 · 10^18
```

Every call now makes **two** calls, those make four, then eight. The depth is still about 60, but the number of calls doubles at every level, so the total is `2^depth - 1`, counting the base-case level in the depth: between `2e` and `4e` calls. For `2^10` that is 31 calls instead of 5. For `e = 10^9` it is about two billion calls. We are back to the brute force, only slower. **Lesson: when the same call appears twice, compute it once and save it in a variable. The whole speed of fast power comes from `half` being computed once.**

A second wrong turn: forgetting the odd case and always returning `half · half`. For an even `e` that is right, so `2^10` might even come out right by luck. But `2^5` becomes `(2^2)^2 = 16`. **Lesson: integer division throws a remainder away. Whenever you divide by 2, ask where the left-over 1 goes.**

For comparison, here is the **loop version** of fast power. It reads the bits of `e` from the right, squaring `b` at each step:

```python
result = 1 % m
while e > 0:
    if e % 2 == 1:
        result = result * b % m
    b = b * b % m
    e //= 2
```

It does the same `log2(e)` work with `O(1)` space. In contest code you will often see this form, and it is worth tracing once by hand on `2^10`: the bits of 10 are `1010`, so `result` picks up `2^2` and `2^8`, and `4 · 256 = 1024`. The recursive form is easier to prove correct, because it is just the two formulas; the loop needs a little more thought. With a depth of only 61, the recursion is perfectly safe in every language.

Let's recap what we found:

1. `b^e = (b^(e/2))²` for an even `e`, and `(b^(e/2))² · b` for an odd `e`. Each call halves `e`, so the depth is about 61.
2. `half` must be computed **once**. Two calls per level bring the total work back to more than `2e`.
3. Every factor must be below `m` before it is multiplied: reduce `b` once at the start, and take `% m` after every product. Then nothing passes `10^18`.
4. The base case is `1 % m`, so that `m = 1` gives 0.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `b` reduced with `b % m` **before** the first call? Yes, so every factor is below `m`.
- Does the base case return `1 % m`, not 1? Yes, so `m = 1` gives 0.
- Is the recursive call made **once**, saved in `half`? Yes.
- Is `% m` taken after **every** product, `half · half` and `result · b`? Yes.
- Is the odd case handled with `e % 2 == 1`? Yes.
- Are all values 64-bit (`long long` / `long`)? Yes; `e` itself is up to `10^18`. In JavaScript all four values are `BigInt`, because `10^18` is far above `2^53`.

[[code-tabs]]

Notice how short this part is. The real work was in the two formulas and in computing `half` once.

## Testing / Reflection

Let's watch the code on the first sample: `e` halves on the way down, and each frame squares `half` on the way back, adding `b` when `e` is odd.

[[visual:fast-power-mod-dry-run]]

### What is the time complexity?

Each call halves `e`, so one line makes about `log2(e) + 2` calls, at most 61, each `O(1)`. The time complexity is `O(log e)` per line, and `O(t · log e)` overall: about 600,000 calls for `10^4` lines.

### What is the space complexity?

The call stack holds up to 61 frames, so `O(log e)`. That is tiny; no language has trouble with it. The loop version uses `O(1)`.

### Interesting observations

- Fast power turns a problem of size `e` into one of size `e / 2` with `O(1)` work. That shape, "halve and combine", is **divide and conquer**. You will meet it again in binary search and merge sort.
- The depth of fast power is the number of bits of `e`. The lesson's "number in binary" problem printed those same bits; fast power **uses** them.
- Calling the half twice does not change the depth, only the number of calls. Depth and total work are different questions. Plain Fibonacci recursion has the same problem: small depth, huge tree.
- `% m` works for any `m`, prime or not. Fast power never divides, it only multiplies.

### Common mistakes

- Calling `fastPow(b, e / 2, m)` twice: correct answers, more than `2e` calls.
- Forgetting the extra `b` for an odd `e`.
- Returning 1 instead of `1 % m` in the base case: wrong when `m = 1` and `e = 0`.
- Not reducing `b` first: `result · b` overflows 64 bits.
- Using `int` for `e`: `10^18` does not fit.
- Reading `10^18` into a normal JavaScript number: it is rounded.

### How our tests catch each mistake

- The two-calls version is caught by any line with a large `e`, such as `2 10^18 999999937`: it runs out of time.
- Forgetting the odd factor is caught by tiny odd exponents, such as `2 1 3`, which then prints 1 instead of 2.
- The base case `return 1` is caught by lines like `5 0 1`, which must print 0.
- A `b` that is not reduced is caught by lines with `b` near `10^18` and an odd `e`, where `result · b` overflows.

### Edge cases our tests check

`e = 0` with `m = 1` and with `m > 1`, `0^0` and `0^5`, `m = 1` with huge `b` and `e`, odd exponents such as 5, 7 and 13, `b` larger than `m`, answers of `0` and `m - 1`, `e = 2^59 - 1` (every bit set) and `e = 2^59`, `b = e = 10^18`, and `10^4` lines with the largest values.

### Interview follow-ups

- "Compute `b^e mod m` when `m` is up to `10^18`." Then `half · half` can reach `10^36`. Use a 128-bit product (`__int128` in C++), or multiply by repeated doubling, the same halving idea applied to multiplication.
- "Find the inverse of `a` modulo a prime `p`." By Fermat's little theorem it is `a^(p - 2) mod p`: one fast power.
- "Compute the `n`-th Fibonacci number mod `m` for `n = 10^18`." Raise a 2×2 matrix to the power `n` with the same recursion; only the multiplication changes.

**Reflection links a new idea to an old one: the plain power recursion peeled off one factor per call; fast power peels off half of them by squaring a value it computed once, and that single saved variable turns `10^18` steps into 61.**
