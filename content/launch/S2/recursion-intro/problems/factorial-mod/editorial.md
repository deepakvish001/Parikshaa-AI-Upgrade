## Problem

**For each `n`, print `n! % 1000000007`, using a recursive function `factMod(n)` that takes `%` after every multiply.**

```text
Input    Output
3        24
4        1
0        1
1
```

`4! = 4 · 3 · 2 · 1 = 24`. For `0` and `1` the answer is 1: there is exactly one order for no kites, and one order for one kite.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can `n` be 0?" and "how big does the value get before the `%`?" are the two questions that break most factorial code.

Let's break the statement into its **key parts**:

- We get `t` **questions**, one `n` per line.
- For each, we print **`n!` modulo `1000000007`**, the remainder, not the full number.
- `n` can be **0**, and `0! = 1`. This is important.
- We must write `factMod(n)` **recursively**, with `%` **after every multiply**.

Before any logic, let's write the shape of the code:

```cpp
long long factMod(long long n) {
    // base case: n <= 1
    // recursive case: n times factMod(n - 1), then % 1000000007
}
```

We already know the shape from the lesson's factorial. The new part is the modulus and the type.

### Questions about the input

- Can `n` be 0? **Yes.** The answer is 1.
- How big can `n` be? **5000**, so the recursion is at most 5000 frames deep.
- How many questions? **Up to 200**, so at most about a million calls.

### Questions about the numbers

- Does `5000!` fit in 64 bits? **No.** Even `21!` does not fit. That is why we print the remainder.
- Does `n · factMod(n - 1)` fit? `factMod(n - 1)` is below `1000000007` and `n ≤ 5000`, so the product is below about `5.1 · 10^12`. That fits in **64-bit**, not in a 32-bit `int`.

> **Note:** The remainder of a product depends only on the remainders: `(a · b) % m = ((a % m) · (b % m)) % m`. So taking `%` at every step gives exactly the same answer as taking it once at the end, but the numbers stay small.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0   ->  1
```

**Why this example?** It is the trickiest small input. A base case that returns `n` gives 0 here.

```text
4   ->  24
```

**Why this example?** It is small enough to follow by hand, and the remainder is the number itself, so we can check the recursion without thinking about `%`.

```text
21  ->  72847302
```

**Why this example?** `21!` is the first factorial that does not fit in 64 bits. Code that takes `%` only at the end goes wrong exactly here.

We will use `n = 4` for our hand run.

Some observations:

- `n! = n · (n - 1)!`. The answer for `n` is built from the answer for `n - 1`.
- `0!` and `1!` are both 1, so the base case `n ≤ 1` covers both smallest inputs.
- Each call makes `n` smaller by 1, so the calls always reach the base case.

### Brute force

In Python, integers never overflow, so we can compute the exact `n!` and take `%` once:

```python
f = 1
for i in range(2, n + 1):
    f *= i
answer = f % 1000000007
```

This is correct, but `5000!` has more than 16,000 digits, so every multiply is slow, and in C++ or Java the same code overflows after `20!`. We need a way to keep the numbers small.

### Optimal

Let's use the **leap of faith**. Suppose `factMod(n - 1)` already returns `(n - 1)! % 1000000007`. Then `factMod(n)` multiplies by `n` and takes `%` again:

```python
def fact_mod(n):
    if n <= 1:
        return 1
    rest = fact_mod(n - 1)
    return n * rest % MOD
```

The **base case** `n <= 1` returns 1, for both 0 and 1. The **recursive case** trusts the call on `n - 1`, multiplies, and reduces. Every returned value is below `1000000007`.

Let's run it by hand on `n = 4`, starting from the first call:

```text
factMod(4) waits for factMod(3)      returns 4 · 6 % MOD = 24
  factMod(3) waits for factMod(2)    returns 3 · 2 % MOD = 6
    factMod(2) waits for factMod(1)  returns 2 · 1 % MOD = 2
      factMod(1): base case          returns 1
```

- `factMod(1)` is the base case and returns 1.
- `factMod(2)` gets `rest = 1` and returns 2.
- `factMod(3)` gets `rest = 2` and returns 6.
- `factMod(4)` gets `rest = 6` and returns 24. We print 24.

> **Note:** The stack is only 4 frames deep here, but for `n = 5000` it is 5000 frames. That is safe in every language we use, but it is also the reason the limit is 5000, not 10^6.

A wrong turn worth seeing: the base case `if n <= 1: return n`. It looks neat, and it is right for `1! = 1`. But it returns 0 for `0!`. **Lesson: test the base case on every smallest input separately. Here that means checking 0 and 1, not only 1.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return 1 for both 0 and 1? Yes.
- Is `%` taken after **every** multiply? Yes, inside the return.
- Are `n` and `rest` 64-bit (`long long` / `long`)? Yes, so `n * rest` does not overflow.
- In JavaScript, is the product exact? Yes, below `5.1 · 10^12`, far under `2^53`.

[[code-tabs]]

Notice how short this part is. The real work was in the type and the base case.

## Testing / Reflection

Let's watch the code on the first sample: `factMod(4)` returning 2, 6, 24, then the two base-case questions.

[[visual:factorial-mod-dry-run]]

### What is the time complexity?

One question makes `n` calls with `O(1)` work each, so it is `O(n)`. For all questions the time complexity is `O(t · n)`, about a million calls at most.

### What is the space complexity?

The stack holds up to `n` frames, so `O(n)`.

### Interesting observations

- `%` after every step is the standard way to work with huge counts. You will use it again in combinatorics and DP.
- A 64-bit type is needed **not** for the answer (it is below 10^9 + 7) but for the product **before** the `%`.
- The exact `66!` has 64 factors of 2, so in a 64-bit `long` it wraps around to exactly 0. Our tests use this.

### Common mistakes

- `0! = 0` from a base case that returns `n`.
- Taking `%` only at the end: 64-bit values wrap from `21!` on.
- Multiplying in `int`: `n * rest` overflows long before `n = 5000`.
- Base case `n == 1` only: `factMod(0)` calls `factMod(-1)` and never stops.

### Edge cases our tests check

`n = 0` and `n = 1`, `12!` and `13!` around the `int` limit, `20!` and `21!` around the 64-bit limit, `66!`, and `n = 5000`, the deepest recursion.

### Interview follow-ups

- "Answer 10^5 questions with `n` up to 10^6." Compute all factorials once in a loop and look them up.
- "Why `1000000007`?" It is a prime, and the product of two values below it fits in 64 bits.

**Reflection links a new idea to an old one: the factorial from the lesson becomes safe for big `n` when every return value is reduced with `%` before it travels up the stack.**
