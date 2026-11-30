## Problem

**For each pair `a b` (up to 10^18, not both 0), print `gcd(a, b)`, using a recursive function `gcdOf(a, b)` with Euclid's rule.**

```text
Input     Output
3         6
48 18     7
7 0       9
0 9
```

48 laddoos and 18 barfis fit into 6 boxes of 8 laddoos and 3 barfis. With no barfis, 7 laddoos make 7 boxes. With no laddoos, 9 barfis make 9 boxes.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can a number be 0?" matters a lot for gcd, because `% 0` crashes a program.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, two numbers per line.
- For each, we print **one number**: the biggest number that divides both.
- A number can be **0**, but **not both**. `gcd(a, 0) = a`, because every number divides 0.
- We must use **recursion** with Euclid's rule, in a function named **`gcdOf`**.

Before any logic, let's write the shape of the code:

```cpp
long long gcdOf(long long a, long long b) {
    // base case: b == 0
    // recursive case: a smaller pair with the same gcd
}
```

We call it `gcdOf`, not `gcd`, because in C++ `using namespace std` could make a call pick the library's `std::gcd` instead of ours.

### Questions about the input

- Can `a` or `b` be 0? **Yes**, one of them. Never both.
- Can `a` be smaller than `b`? **Yes.** We will see that Euclid handles it by itself.
- How big can they be? **10^18**: `long long` / `long` / `BigInt`.

### Questions about the output

- The answer is between 1 and 10^18.
- One answer per line.

> **Note:** Euclid's rule is fast: the second number at least halves every two calls, so even 10^18 needs fewer than 100 calls. The stack depth is no problem here.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7 0     ->  7
```

**Why this example?** It is the base case, with nothing to do. It also shows that the answer is `a`, not 1.

```text
48 18   ->  6
```

**Why this example?** It is a normal pair with a real common factor, and it takes three steps, so we can follow every frame.

```text
0 9     ->  9
```

**Why this example?** Here `a` is the smaller one, and it is 0. We will see that one step swaps the pair into the base case.

We will use 48 18 for our hand run.

Some observations:

- If `d` divides both `a` and `b`, then `d` also divides `a % b`, because `a % b` is `a` minus a multiple of `b`. And the other way round: a divisor of `b` and `a % b` also divides `a`.
- So **the pair `(a, b)` and the pair `(b, a % b)` have exactly the same common divisors**, and the same gcd.
- `a % b` is always smaller than `b`. So the second number shrinks every call, and must reach 0.

### Brute force

The most direct idea: try every `d` from `min(a, b)` down to 1, and stop at the first that divides both.

```python
d = min(a, b)
while a % d != 0 or b % d != 0:
    d -= 1
```

This is correct for small numbers (and it needs a special case when one of them is 0). But for 10^18 it could try about 10^18 values. We need something much faster.

### Optimal

Let's use the **leap of faith**. Suppose `gcdOf` already works for any pair whose second number is smaller than `b`. The pair `(b, a % b)` is such a pair, and it has the same gcd. So:

```python
def gcd_of(a, b):
    if b == 0:
        return a
    r = a % b
    return gcd_of(b, r)
```

The **base case** is `b == 0`: the answer is `a`. The **recursive case** builds the smaller pair `(b, a % b)` and returns whatever that call returns.

Let's run it by hand on 48 18, starting from the first call:

```text
gcdOf(48, 18): 48 % 18 = 12, ask gcdOf(18, 12)
  gcdOf(18, 12): 18 % 12 = 6, ask gcdOf(12, 6)
    gcdOf(12, 6): 12 % 6 = 0, ask gcdOf(6, 0)
      gcdOf(6, 0): base case, return 6
```

- 48 % 18 = 12, so we ask about (18, 12).
- 18 % 12 = 6, so we ask about (12, 6).
- 12 % 6 = 0, so we ask about (6, 0).
- `b == 0`: the answer is 6, and it travels back up through every frame unchanged.

For `0 9`: `0 % 9 = 0`, so the next call is `gcdOf(9, 0)`, which returns 9. **When `a < b`, the first step simply swaps them.**

> **Note:** The order of the arguments is the whole trick. `gcdOf(b, a % b)` puts the smaller number second, so the second number keeps shrinking.

A wrong turn worth seeing: writing `gcdOf(a % b, b)`. For 48 18 it calls `gcdOf(12, 18)`, then `gcdOf(12, 18)` again, for ever, because `b` never changes. The stack overflows. **Lesson: check that every call really moves towards the base case. Here the base case is about `b`, so `b` must shrink.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `b == 0`, returning `a`? Yes.
- Is the call `gcdOf(b, a % b)`, in this order? Yes.
- Can we ever compute `% 0`? No: we only take `a % b` after checking `b != 0`.
- Are the values 64-bit, and is the C++ function named `gcdOf`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the rule and the order of the arguments.

## Testing / Reflection

Let's watch the code on the first sample: three steps for 48 18, the base case at once for 7 0, and one swap step for 0 9.

[[visual:gcd-recursive-dry-run]]

### What is the time complexity?

Every two calls, the second number at least halves, so one pair takes `O(log min(a, b))` calls, fewer than 100 for 10^18. For all pairs the time complexity is `O(t · log 10^18)`.

### What is the space complexity?

The stack holds at most about 90 frames (for neighbouring Fibonacci numbers, the worst case), so `O(log min(a, b))`.

### Interesting observations

- The answer is found at the bottom of the stack and passed up unchanged, like in the power-of-two problem.
- The deepest chains come from neighbouring Fibonacci numbers, like 832040 and 514229: each step only removes one copy of `b`.
- The recursive code reads exactly like the rule. The loop version in the math chapter does the same steps with `a, b = b, a % b`.

### Common mistakes

- Calling `gcdOf(a % b, b)`: `b` never shrinks, and the stack overflows.
- Returning 1 in the base case instead of `a`.
- Naming the C++ function `gcd`, which can call `std::gcd` by mistake.
- Using 32-bit `int` for values up to 10^18.

### Edge cases our tests check

Pairs with a 0 on either side, equal numbers, one number dividing the other, both orders of the same pair, two primes, neighbouring Fibonacci numbers below 10^18 (the deepest chain), and 10^18 with itself.

### Interview follow-ups

- "Find the lcm too." `lcm(a, b) = a / gcd(a, b) · b`, dividing first so it does not overflow.
- "Why does `b` at least halve every two steps?" If `b ≤ a / 2`, then `a % b < b ≤ a / 2`; otherwise `a % b = a - b < a / 2`.

**Reflection links a new idea to an old one: the gcd loop from the math chapter and this recursion take exactly the same steps; recursion just writes the rule `gcd(a, b) = gcd(b, a % b)` as it is.**
