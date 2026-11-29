## Problem

**For each `b` and `e`, print `b^e % 998244353` and the depth of the fast-power recursion, the number of frames including the last one with `e = 0`.**

```text
Input     Output
2         1594323 5
3 13      1 1
7 0
```

`3^13 = 1594323`, which is below `998244353`, so it is printed as it is. Fast power goes `e = 13, 6, 3, 1, 0`: five frames. `7^0 = 1`, and it takes a single frame, the base case.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when you see an exponent like `10^18`, ask at once: "Is a loop of `e` steps allowed?" The answer is no, and that one fact decides the whole design.

Let's break the statement into its **key parts**:

- We get `t` **questions**, each a base `b` and an exponent `e`.
- For each, we print **two numbers**: the power **modulo `998244353`**, and the **depth**.
- `e` can be as large as **`10^18`**. This is important: neither a loop of `e` steps nor a recursion `e` calls deep can work.
- The depth counts **every frame**, the last one with `e = 0` too. For `e = 0` the depth is 1.
- `0^0` counts as 1, as the base case says.

Before any logic, let's write the shape of the code:

```cpp
long long fastPow(long long b, long long e) {
    // count this frame
    // base case: e == 0 -> 1
    // half = fastPow(b, e / 2), called once
    // square it, times b if e is odd, % MOD after each product
}
```

We know fast power from the lesson. This problem adds two things to watch: the huge `e`, and an exact count of the depth.

### Questions about the input

- Can `b` be 0? **Yes.** `0^e` is 0 for `e ≥ 1`, and `0^0` is 1.
- Can `b` be 1? **Yes.** The answer is 1 for every `e`.
- Can `b` be at least the modulus? **Yes**, `b` goes up to `10^9`, and `998244353` is a little less. We take `b % 998244353` first.
- Can `e` be 0? **Yes.** Then the answer is `1 1`.
- How big is `e`? **Up to `10^18`**, so it needs a 64-bit type.

### Questions about the numbers

- Does `half · half` fit in 64 bits? `half` is below `998244353 < 2^30`, so the product is below `2^60`. **Yes.**
- Does `result · b` fit? Both are below `2^30` after `% MOD`. **Yes.**
- In JavaScript? A normal number is exact only up to `2^53`. **No**, so we use `BigInt`.

### Questions about the depth

- How deep is the recursion for `e = 10^18`? `e` halves every call: 60 halvings bring it to 0, plus the frame with `e = 0`. **61 frames.**
- Is the depth the same as the number of calls? **Yes**, because `fastPow` calls itself only once, so the calls form a single chain.

> **Note:** These questions look small, but every answer is used in the code: the `% MOD` on `b`, the 64-bit types, `BigInt` in JavaScript, and the frame counter on the first line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 0        ->  1 1
```

**Why this example?** The smallest exponent. Only the base-case frame runs. A depth that forgets this frame prints 0 here.

```text
3 13       ->  1594323 5
```

**Why this example?** Small enough to do by hand, the answer is below the modulus, and `13 = 1101` in binary has both odd and even steps.

```text
2 1000000000000000000  ->  242199768 61
```

**Why this example?** The largest `e`. It proves that the method never goes near `e` steps, and it gives the largest depth, 61.

```text
998244353 5  ->  0 4
```

**Why this example?** Here `b` is exactly the modulus, so `b % 998244353 = 0` and the answer is 0. It checks that we reduce `b` and that `0^5 = 0`.

We will use `3 13` for our hand run.

Some observations:

- If `e` is even, `b^e = (b^(e/2))^2`. If `e` is odd, `b^e = (b^(e/2))^2 · b`, with `e / 2` rounded down.
- So one answer for `e / 2` gives the answer for `e`. Each step halves `e`.
- Halving `10^18` reaches 0 after 60 steps. The work is about 60 steps, not `10^18`.
- The remainder of a product depends only on the remainders of its factors, so we can take `% MOD` after every product and the final answer stays the same.

### Brute force

The first idea is the definition, written as a recursion: `b^e = b · b^(e - 1)`.

```python
def power(b, e):
    if e == 0:
        return 1
    return b * power(b, e - 1) % MOD
```

Let's start from the first call: `power(3, 13)` calls `power(3, 12)`, which calls `power(3, 11)`, and so on down to `power(3, 0)`. That is 14 frames. In general it is `e + 1` frames and `e` multiplications.

For `e = 13` that is fine. For `e = 10^18` it is hopeless twice over. The stack holds perhaps `10^5` frames in C++ and `10^4` in Java, so the program **crashes with a stack overflow** long before the base case. And even as a loop, `10^18` multiplications at `10^9` per second would take about 30 years.

**Lesson: when the input is a number like `10^18`, a method whose depth or time grows with the number itself is dead on arrival. The steps must shrink the number much faster than by 1.**

### Optimal

Let's use the observation: halve `e`, not subtract 1. Use the **leap of faith**: trust that `fast_pow(b, e // 2)` returns `b^(e // 2) % MOD`. Then:

```python
def fast_pow(b, e):
    global frames
    frames += 1
    if e == 0:
        return 1
    half = fast_pow(b, e // 2)
    result = half * half % MOD
    if e % 2 == 1:
        result = result * b % MOD
    return result
```

The **base case** is `e == 0`: `b^0 = 1`. The **recursive case** calls itself **once** on `e // 2`, squares the answer, and multiplies by one more `b` when `e` is odd. Every product is followed by `% MOD`.

The counter `frames` goes up on the first line of every call, before the base case check, so the frame with `e = 0` is counted too. Because each call makes at most one new call, the calls form one straight chain, and the number of calls is exactly the depth.

Let's run it by hand on `3 13`, starting from the first call:

```text
fastPow(3, 13)  frames = 1   waits for half = fastPow(3, 6)
  fastPow(3, 6)   frames = 2   waits for half = fastPow(3, 3)
    fastPow(3, 3)   frames = 3   waits for half = fastPow(3, 1)
      fastPow(3, 1)   frames = 4   waits for half = fastPow(3, 0)
        fastPow(3, 0)   frames = 5   base case, returns 1
      e = 1 odd:   1 · 1 · 3     = 3
    e = 3 odd:   3 · 3 · 3       = 27
  e = 6 even:  27 · 27           = 729
e = 13 odd:  729 · 729 · 3       = 1594323
```

- Going down, `e` is `13, 6, 3, 1, 0`: each is the one before, halved and rounded down. The counter reaches 5.
- `fastPow(3, 0)` returns 1.
- `e = 1` is odd: `1 · 1 · 3 = 3`.
- `e = 3` is odd: `3 · 3 · 3 = 27`.
- `e = 6` is even: `27 · 27 = 729`.
- `e = 13` is odd: `729 · 729 · 3 = 1594323`. All values are below the modulus, so `%` changed nothing here. We print `1594323 5`.

Why is it safe to take `% MOD` in the middle? Take a small modulus to see it: with `m = 7`, `5 · 6 = 30` and `30 % 7 = 2`. Reducing first gives the same: `5 % 7 = 5`, `6 % 7 = 6`, `5 · 6 = 30`, `30 % 7 = 2`. In general `(x · y) % m = ((x % m) · (y % m)) % m`. So every `half` we get back can be the remainder instead of the real, enormous power, and the final remainder is still right. Without this rule, `2^(10^18)` would have about `3 · 10^17` digits, far more than any computer can store.

What does the stack look like for the largest question? `fastPow(b, 10^18)` waits for `fastPow(b, 5 · 10^17)`, which waits for `fastPow(b, 2.5 · 10^17)`, and so on. After 60 halvings `e` is 1, and one more call has `e = 0`. At that moment 61 frames are open, each holding its own `e` and, later, its own `half`. Then they close one by one, each doing at most two multiplications. 61 frames is nothing for any language: Java and JavaScript handle thousands without trouble.

Why reset the counter for every question? `frames` is a global variable, so it keeps its value between calls of `fastPow`, which is exactly what we want inside one question. But the second question must not start from the first one's 5. Setting `frames = 0` in `main`, right before the first call, keeps the questions apart.

Recap of what we found:

1. Halving `e` gives about 60 steps for any `e` up to `10^18`.
2. One call per level, squared, plus one `b` when `e` is odd.
3. The counter on the first line counts every frame, the base case too.

> **Note:** The order in which `e` changes, `13, 6, 3, 1, 0`, is the binary form of 13 read from the right: `13 = 1101`, and each step drops the last binary digit. The odd steps are exactly the `1` digits. So the depth for `e ≥ 1` is the number of binary digits of `e`, plus 1 for the frame with `e = 0`.

That gives a formula to check our counter: for `e ≥ 1`, depth `= floor(log2 e) + 2`. For `e = 13`, `floor(log2 13) = 3`, and `3 + 2 = 5`. For `e = 10^18`, `floor(log2 10^18) = 59`, and `59 + 2 = 61`. For `e = 0` the formula does not apply; the depth is simply 1.

Now a wrong turn worth seeing. A natural first guess for the depth is "the number of halvings", which is the number of binary digits of `e`, or `floor(log2 e) + 1`. It is off by one: it counts the frames with `e = 13, 6, 3, 1` and forgets the frame with `e = 0`, which is a real call that really sits on the stack. For `e = 0` it even prints 0, although one call clearly ran. **Lesson: count frames by putting a counter in the function, not by a formula from memory. Then check the formula against the counter on two small cases.**

A second wrong turn is in the arithmetic. Suppose we write `result = result * b` without `% MOD` when `e` is odd. The value can now be almost `10^18`. One level up, `half · half` is then far above `2^63`, and a 64-bit integer silently wraps around. The output is wrong, and nothing crashes to warn us. **Lesson: take `% MOD` after every single product, not "most" of them.**

A third wrong turn is about speed. Writing `fast_pow(b, e // 2) * fast_pow(b, e // 2)` looks the same as squaring `half`, but it makes **two** calls per level. The calls double at each of the 60 levels, so the total is about `e` calls again, and all the gain is lost. **Lesson: call once, store the answer in `half`, then use it twice.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `b` reduced with `% MOD` before the first call? Yes, in `main`.
- Is the counter reset to 0 before each question, and increased on the first line of `fastPow`? Yes.
- Is there exactly one recursive call? Yes, its answer is kept in `half`.
- Is `% MOD` taken after both products? Yes.
- Are `e`, `half` and `result` 64-bit (or `BigInt` in JavaScript)? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing to halve, and in counting the last frame.

## Testing / Reflection

Let's watch the code on the first sample: the frames for `3^13` going down with `e = 13, 6, 3, 1, 0`, the answers coming back as 1, 3, 27, 729 and 1594323, and then the single frame of `7^0`.

[[visual:fast-power-big-dry-run]]

### What is the time complexity?

Each question makes `floor(log2 e) + 2` calls (or 1 for `e = 0`), at most 61, with `O(1)` work each. So one question is `O(log e)`, and all questions together take `O(t · log e)`, at most about 610,000 calls.

### What is the space complexity?

The stack holds at most 61 frames, so `O(log e)`. Even for the largest `e`, this is tiny.

### Interesting observations

- The depth depends only on `e`, never on `b`. `0^e` and `999999999^e` go exactly as deep.
- Since `998244353` is prime, `b^(998244352) % 998244353 = 1` for every `b` that is not a multiple of it (Fermat's little theorem). Our second sample shows it.
- The plain recursion and fast power compute the same thing. The only difference is how fast `e` shrinks: by 1, or by half. That one choice turns `10^18` steps into 61.
- The same halving idea gives binary search in S3: each step throws away half of what is left.

### A test plan you can write yourself

Before you submit, write the expected output for these by hand:

- `5 0`: `1 1`, only the base case.
- `5 1`: `5 2`, the frames `e = 1` and `e = 0`.
- `2 10`: `1024 5`, frames `10, 5, 2, 1, 0`.
- `0 7`: `0 4`, frames `7, 3, 1, 0`.
- `998244353 3`: `0 3`, because `b % MOD = 0`.

Five lines, and they cover the base case, the depth formula, `b = 0` and the reduction of `b`. Guessing the answer before running the code is one of the best ways to find out what you really understood.

### Common mistakes

- The plain recursion `b · power(b, e - 1)`: `e + 1` frames, a stack overflow for big `e`.
- Counting the depth as the number of halvings, forgetting the frame with `e = 0`.
- Missing `% MOD` after the multiply by `b`: the next square overflows 64 bits.
- Two recursive calls per level instead of one stored `half`.
- A JavaScript `Number` for `e` or for `half · half`: both pass `2^53`.

### Edge cases our tests check

`e = 0` (including `0^0`), `e = 1`, `b = 0` and `b = 1`, `b` equal to the modulus and just above it, `b = 10^9`, powers of two for `e` and numbers like `2^k - 1` (all odd steps), `e = 10^18`, `e = 998244352` (Fermat), and ten thousand random questions with huge exponents.

### Related problems

`power-recursive` is the plain recursion on small exponents, and `fast-power-mod` is fast power with a smaller `e`. `binary-of-number` follows the same halving of a number, digit by digit. `fibonacci-calls-count` is the other side of the coin: a recursion with small depth but a huge number of calls.

### Interview follow-ups

- "Do it without recursion." Keep a running answer, look at `e % 2` in a loop, square `b` and halve `e` each step: the same 60 steps, no stack.
- "What if the modulus is about `10^18`?" Then `half · half` no longer fits in 64 bits; you need 128-bit multiplication or a special multiply.
- "Compute `b^e` for a matrix `b`." The same recursion works for any multiplication that is associative, which is how Fibonacci numbers for `n = 10^18` are found.

**Reflection links a new idea to an old one: the binary digits from the last problem are the steps of fast power, and counting frames on the first line, as with Fibonacci, makes the depth of 61 something we can print and check.**
