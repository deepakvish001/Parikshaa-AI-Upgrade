## Problem

**For each `n` (up to 10^9), print YES if `n` and `n + 2` are both prime, else NO. Write `isPrime(n)`, and `isTwinStart(n)` that calls it twice.**

```text
Input          Output
3              YES
11             NO
7              NO
1
```

11 and 13 are both prime, so YES. 7 is prime, but 9 = 3 × 3, so NO. 1 is not prime, so NO, even though 3 is prime.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For anything about primes, the first question is always "what about 0 and 1?"

Let's break the statement into its **key parts**:

- We get `t` numbers, at most 50.
- For each `n` we answer **YES or NO**. Not the primes themselves.
- The pair is **`n` and `n + 2`**, not `n` and `n + 1`.
- **1 is not prime.** So `n = 1` is a NO, even though `1 + 2 = 3` is prime.
- Two functions, and one calls the other. This is the chapter idea: a tested tool (`isPrime`) used inside a new one.

Before any logic, let's write the shape of the code:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

bool isTwinStart(long long n) {
    // true if n and n + 2 are both prime, using isPrime
}
```

We know what goes in (a number), what comes out (true or false), and who calls whom.

### Questions about the input

- Can `n` be 1? **Yes.** And 1 is not prime.
- Can `n` be 2? **Yes.** 2 is prime, but 4 is not, so the answer is NO.
- Can `n` be even? **Yes.** Then `n` is prime only when `n = 2`.
- How big can `n` be? **10^9.** So `n + 2` is at most 1000000002, and the loop runs up to about 31623.

> **Note:** "Is 1 prime?" sounds like a silly question. It is the one value that a missing `if` gets wrong, and our tests check it.

### Questions about the output

- `YES` or `NO`, in capitals, one per line.
- There is always an answer for every `n`.

## Coming Up With The Solution

Let's look at some examples first.

```text
11  ->  YES
```

**Why this example?** It is the simple case: 11 and 13 are both prime. It shows what a YES looks like.

```text
23  ->  NO
```

**Why this example?** 23 is prime, but 25 = 5 × 5. The divisor 5 is exactly the square root, so code that stops at `i * i < n` misses it and says YES.

```text
1  ->  NO
```

**Why this example?** It is the edge case. 3 is prime, so the answer depends only on knowing that 1 is not.

We will use `23` for our hand run, because it tests the most important line of `isPrime`.

Some observations:

- If `n` is not prime, we do not need to look at `n + 2` at all.
- Apart from 2, every prime is odd. So after checking 2, we only need to try odd divisors.
- A divisor pair `a × b = n` always has one side at most `√n`. That is why `i * i <= n` is enough.

### Brute force

The most direct idea: a number is prime if no `d` from 2 to `n - 1` divides it.

```python
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True
```

This is correct. But for a prime near 10^9 it tries about 10^9 divisors, twice, for each of 50 numbers. That is far too slow.

### Optimal

We use the `isPrime` from the last chapter, with the square-root rule and one small speed-up: handle even numbers first, then try only odd `i`.

```python
def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


def is_twin_start(n):
    return is_prime(n) and is_prime(n + 2)
```

Let's run it by hand on `23`, starting with the first call:

- `is_prime(23)`: not below 2, and `23 % 2 = 1`. `i = 3`: `9 <= 23`, `23 % 3 = 2`. `i = 5`: `25 <= 23`? No. Return true.
- `is_prime(25)`: not below 2, and `25 % 2 = 1`. `i = 3`: `9 <= 25`, `25 % 3 = 1`. `i = 5`: `25 <= 25`, `25 % 5 = 0`. Return false.
- `is_twin_start(23)` is `true and false`, which is false. We print `NO`.

> **Note:** `and` (`&&` in C++ and Java) stops early. If `is_prime(n)` is false, `is_prime(n + 2)` is never called. This "short-circuit" saves work for free.

A wrong turn worth seeing: many people write the loop as `while i * i < n`. It passes 11, 13, 17 and many more. Then 25 arrives: `5 * 5 < 25` is false, so 5 is never tried and 25 is called prime. **Lesson: the square root itself can be a divisor. Always test a perfect square like 9, 25 or 49.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` return false for 0 and 1? Yes: `n < 2`.
- Does it return true for 2? Yes: `n == 2` in the even check.
- Is the loop `i * i <= n`, with `<=`? Yes.
- Do we check `n + 2`, not `n + 1`? Yes.
- Do we use `long long` / `long`, so `n + 2` and `i * i` are safe? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each call to `isPrime`, how it ends, and each answer.

[[visual:twin-prime-check-dry-run]]

### What is the time complexity?

`isPrime(n)` tries at most about `√n / 2` odd values, so it is `O(√n)`. Each number calls it at most twice, so the time complexity is `O(t · √n)`, about 50 × 2 × 15811 steps in the worst case.

### What is the space complexity?

`O(1)` extra: only `n` and `i`.

### Interesting observations

- `isPrime` did not change from the earlier chapter. We only called it twice and joined the answers with `and`.
- `n` and `n + 1` can both be prime only for 2 and 3, because one of two neighbours is always even. That is why the pair uses `n + 2`.
- The slowest input is a real twin pair near 10^9, because both loops run to the end.

### Common mistakes

- Treating 1 as prime, so `n = 1` prints YES.
- Checking `n` and `n + 1` instead of `n` and `n + 2`.
- Using `i * i < n`, so squares like 25 and 49 are called prime.
- Forgetting that 2 is prime when skipping even numbers.

### Edge cases our tests check

`n = 1`, `n = 2`, `n = 3`, even numbers, primes `n` where `n + 2` is the square of a prime (23, 47, 79, 167), the largest twin pair below 10^9, and 50 twin pairs close to 10^9.

### Interview follow-ups

- "Count the twin pairs up to `N`." Call `isTwinStart` for every odd `n` up to `N`, or use a sieve when `N` is big.
- "Why is every twin pair after (3, 5) of the form 6k - 1, 6k + 1?" The number between them is even and a multiple of 3.

**Reflection links a new idea to an old one: a new question about primes is often the old `isPrime` called twice.**
