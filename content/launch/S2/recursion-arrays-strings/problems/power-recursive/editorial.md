## Problem

**For each pair `b e` (the base `b` may be negative), print `b^e % 1000000007` as a number from `0` to `1000000006`, using a recursive function `powMod(b, e)` that multiplies by `b` once per call.**

```text
Input    Output
2        81
3 4      999999999
-2 3
```

`3^4 = 81`. `(-2)^3 = -8`, and the remainder of `-8` in the range `0 .. 1000000006` is `1000000007 - 8 = 999999999`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. With a modulus, ask "what range must the answer be in?" Here it is `0 .. 1000000006`, so a negative printout is wrong even if it is "the same number modulo m".

Let's break the statement into its **key parts**:

- We get `t` **pairs** `b e`.
- `b` can be **negative**; `e` is from 0 to 5000.
- We print **`b^e` modulo `1000000007`**, never negative.
- `powMod(b, e)` is **plain recursion**: one call for each step of `e`, with `%` after every multiply.

Before any logic, let's write the shape of the code:

```cpp
long long powMod(long long b, int e) {
    // base case: e == 0
    // recursive case: b times powMod(b, e - 1), then % 1000000007
}
```

And in `main`, one line **before** the first call: map `b` into `0 .. 1000000006`.

### Questions about the input

- Can `b` be negative? **Yes**, down to `-10^9`.
- Can `b` be 0? **Yes.**
- Can `e` be 0? **Yes**, and then the answer is 1, also for `b = 0`.
- How big is `e`? **5000**, so the recursion is at most 5001 calls deep.

### Questions about the numbers

- Does `b · rest` fit in 64 bits? `b` and `rest` are both below `1000000007` after the mapping, so the product is below about `1.0 · 10^18`. **Yes**, in `long long` / `long`. In JavaScript it does not fit in a normal number, so we use `BigInt`.
- What is `-2 % 1000000007` in C++ or Java? **`-2`.** The sign of `%` follows the left side. Only Python gives `1000000005`.

> **Note:** `(b % m + m) % m` works for every `b` in every language: `b % m` is between `-(m - 1)` and `m - 1`, adding `m` makes it positive, and the last `% m` brings a positive `b` back below `m`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 0    ->  1
```

**Why this example?** It is the base case. `7^0 = 1`. A base case that returns `b` gives 7.

```text
3 4    ->  81
```

**Why this example?** Small and positive, so we can follow every call without thinking about `%` or signs.

```text
-2 3   ->  999999999
```

**Why this example?** A negative base with an odd power, so the true result `-8` is negative. Without the mapping, C++ and Java print `-8`. We will hand run `3 4` and then this one.

Some observations:

- `b^e = b · b^(e - 1)`. The answer for `e` is built from the answer for `e - 1`.
- Each call lowers `e` by 1, so the calls always reach `e = 0`.
- Taking `%` after every multiply keeps every value below `1000000007`, and gives the same remainder as taking it once at the end.

### Brute force

In Python we can compute the exact power and reduce once:

```python
answer = (b ** e) % 1000000007
```

This is correct in Python, and Python's `%` even fixes the sign. But `(10^9)^5000` has about 45,000 digits, and in C++ or Java the exact value overflows long before that. We need small numbers all the way.

### Optimal

We use the **leap of faith**. Suppose `powMod(b, e - 1)` already returns `b^(e - 1) % 1000000007`. Then one more multiply finishes the job:

```python
def pow_mod(b, e):
    if e == 0:
        return 1
    rest = pow_mod(b, e - 1)
    return b * rest % MOD
```

The **base case** is `e == 0`: return 1. The **recursive case** trusts the call on `e - 1`, multiplies by `b` and reduces. And `main` calls it with `b = (b % MOD + MOD) % MOD`.

Let's run it by hand on `3 4`:

```text
powMod(3, 4) waits for powMod(3, 3)      returns 3 · 27 % MOD = 81
  powMod(3, 3) waits for powMod(3, 2)    returns 3 · 9 % MOD = 27
    powMod(3, 2) waits for powMod(3, 1)  returns 3 · 3 % MOD = 9
      powMod(3, 1) waits for powMod(3, 0)   returns 3 · 1 % MOD = 3
        powMod(3, 0): base case          returns 1
```

Now `-2 3`. First the mapping: `-2 % MOD = -2`, plus `MOD` is `1000000005`. Then:

- `powMod(1000000005, 0)` returns 1.
- `powMod(1000000005, 1)` returns `1000000005`, which stands for `-2`.
- `powMod(1000000005, 2)` returns `1000000005 · 1000000005 % MOD = 4`. Indeed `(-2)^2 = 4`.
- `powMod(1000000005, 3)` returns `1000000005 · 4 % MOD = 999999999`, which stands for `-8`.

> **Note:** The mapped base `1000000005` behaves exactly like `-2` under `%`: every result is the true power, shifted into `0 .. 1000000006`. That is why we can map once at the start and never think about signs again.

A wrong turn worth seeing: a common base case is `if e <= 1: return b`, because "`b^1 = b`, and that saves a call". It is right for `e = 1`, and every test with `e ≥ 1` passes. But for `e = 0` it returns `b` instead of 1. **Lesson: check the base case on the smallest input the problem allows, not the smallest one you think of. Here that is `e = 0`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `b` mapped with `(b % MOD + MOD) % MOD` before the first call? Yes.
- Does the base case return 1 for `e == 0`? Yes, also when `b = 0`.
- Is `%` taken after **every** multiply? Yes, in the return.
- Are `b` and `rest` 64-bit, so `b * rest` does not overflow? Yes. In JavaScript they are `BigInt`.
- Is the depth safe? At most 5001 frames.

[[code-tabs]]

Notice how short this part is. The real work was in the mapping and the base case.

## Testing / Reflection

Let's watch the code on the first sample: `powMod(3, 4)` comes back with 3, 9, 27, 81, then the negative base comes back with its shifted values.

[[visual:power-recursive-dry-run]]

### What is the time complexity?

One pair makes `e + 1` calls, each `O(1)`, so `O(e)`. For all pairs, `O(t · e)`, about a million calls at most.

### What is the space complexity?

The stack holds up to `e + 1` frames, so `O(e)`.

### Interesting observations

- Mapping the input once is simpler than fixing signs inside the recursion. Many modular problems start this way.
- This recursion makes `e` calls. The next problem, fast power, halves `e` in each call and needs only about `log2(e)` calls: 30 instead of a billion for `e = 10^9`.
- `(-1)^e` is 1 for an even `e` and `1000000006` for an odd `e`. Our tests use this.

### Common mistakes

- Leaving a negative `b` as it is: C++ and Java print negative numbers.
- Base case `e <= 1` returning `b`: `b^0` becomes `b`.
- Taking `%` only at the end: the exact power overflows 64 bits after a few steps.
- Multiplying in 32-bit `int`: `b * rest` is up to `10^18`.

### Edge cases our tests check

`e = 0` (with `b = 0` too), `e = 1`, `b = 0`, `b = ±1`, negative bases with odd and even powers, `2^30` and `2^31` around the modulus and the `int` limit, `b = ±10^9`, and `e = 5000`, the deepest recursion.

### Interview follow-ups

- "Now `e` can be `10^18`." Plain recursion is far too slow and too deep; use fast power, `b^e = (b^(e/2))²`, times `b` if `e` is odd.
- "Why `1000000007`?" It is a prime, and two values below it multiply to less than `2^63`.

**Reflection links a new idea to an old one: the factorial from the last chapter multiplied by `n` on the way back; power does the same with a fixed `b`, and the only new step is to put a negative `b` into range before the first call.**
