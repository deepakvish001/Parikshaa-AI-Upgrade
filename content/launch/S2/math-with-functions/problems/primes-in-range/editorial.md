## Problem

**Count the prime numbers from `l` to `r`, both included. Write `isPrime(n)`, which checks divisors while `i * i <= n`, and `countPrimes(l, r)`, which calls it for every number in the range.**

```text
Input          Output
1 10           4
```

The primes from 1 to 10 are 2, 3, 5 and 7. The number 1 is not prime, so the answer is `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the loop limits and the edge cases, and asking shows that you think about the whole input, not only the happy path.

Let's break the statement into its **key parts**:

- We get **two numbers** `l` and `r`: one block of seats.
- **Both ends are included.** Seat `l` and seat `r` count, if they are prime.
- A prime is **greater than 1** with no divisors except 1 and itself. **1 is not prime.**
- We print **one number: how many primes**, not the primes themselves.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

long long countPrimes(long long l, long long r) {
    // how many k from l to r have isPrime(k) true
}
```

We don't know the bodies yet. But we know one function answers "is this one number prime?" and the other asks that question for every seat.

### Questions about `l` and `r`

- Can `l` be 1? **Yes**. And 1 must not be counted.
- Can `l` equal `r`? **Yes**. Then the block has one seat, and the answer is 0 or 1.
- How big can `r` be? **Up to 5·10^4.** Small enough to test every seat one by one.
- Is `l ≤ r` always? **Yes**.

> **Note:** "Is the end included?" is one of the most useful questions you can ask. "From `l` to `r`" can mean `r` is in or out, and one word in the answer changes `<` into `<=` in your loop.

### Questions about the output

- One number, from 0 (no prime in the block) up to the count of all primes up to `5·10^4`.
- It is never more than `r - l + 1`, the number of seats.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 10   ->  4
```

**Why this example?** It is the simplest full block, and it starts at 1, the number that looks prime to many people but is not.

```text
24 28  ->  0
```

**Why this example?** There is no prime at all: 24, 26 and 28 are even, 25 = 5 × 5 and 27 = 3 × 9. The answer can be 0, and 25 is a square, which tests the `i * i <= n` limit.

```text
11 29  ->  6
```

**Why this example?** Both ends are prime: 11, 13, 17, 19, 23 and 29. A loop that stops before `r` prints 5.

We will use the first example for the hand run. It is small, it has the 1 trap, and it has both primes and non-primes.

Some observations:

- Every seat must be checked: a prime can be anywhere in the block.
- Even numbers bigger than 2 are never prime, but we do not need that trick here.
- The work is in `isPrime`. `countPrimes` is just a loop with a counter.

### Brute force

The most direct `isPrime`: try every `d` from 2 to `n - 1`. If none divides `n`, it is prime.

```python
def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True
```

This is correct. But for a prime near 5·10^4 it tries almost 5·10^4 divisors, and there are thousands of primes in a big block. In total that is about 10^8 steps: many seconds in Python.

### Optimal

Here is the key insight from the lesson: **divisors come in pairs.** If `i` divides `n`, so does `n / i`, and one of the two is at most √n. So if `n` has any divisor other than 1 and itself, it has one with `i * i <= n`. We can stop there.

```python
def is_prime(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

def count_primes(l, r):
    count = 0
    for k in range(l, r + 1):
        if is_prime(k):
            count += 1
    return count
```

For a number near 5·10^4, √n is about 224, so each check is at most about 220 steps instead of 5·10^4.

Let's run it by hand on `1 10`, starting from `k = 1`:

- `k = 1`: `1 < 2`, so not prime. `count = 0`.
- `k = 2`: `2 * 2 = 4 > 2`, the loop does not run, so prime. `count = 1`.
- `k = 3`: `4 > 3`, prime. `count = 2`.
- `k = 4`: `i = 2`, `4 % 2 = 0`, not prime.
- `k = 5`: `i = 2`, `5 % 2 = 1`; `i = 3`, `9 > 5`, stop. Prime. `count = 3`.
- `k = 6` and `k = 8`: divisible by 2. `k = 9`: `9 % 2 = 1`, then `i = 3` with `3 * 3 = 9 <= 9`, and `9 % 3 = 0`, not prime.
- `k = 7`: `7 % 2 = 1`, then `9 > 7`, prime. `count = 4`.
- `k = 10`: divisible by 2. The loop ends, and we print `4`.

> **Note:** Look at `k = 9`. The divisor 3 is found only because the condition is `i * i <= n` with **`<=`**. With `<` the loop stops at `i = 2` and 9 looks prime. Squares of primes (4, 9, 25, 49) are exactly where this slip shows.

A wrong turn worth seeing: a common first `isPrime` has no `n < 2` line. For `n = 1` the loop never runs, so the function returns true and 1 is counted. Every block that starts at 1 is then off by one. **Lesson: write the special small cases first, before the loop. A loop that never runs still returns something.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` reject `n < 2` before the loop? Yes.
- Is the condition `i * i <= n`, with `<=`? Yes.
- Does the loop in `countPrimes` include `r`? Yes: `k <= r` in C++ and Java, `range(l, r + 1)` in Python.
- Does `count` start at 0 and go up only on a prime? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, seat by seat: each time a prime is found, `count` goes up.

[[visual:primes-dry-run]]

### What is the time complexity?

`isPrime(k)` takes at most about √k steps, and we call it for `r - l + 1` numbers. So the time complexity is `O((r - l + 1) · √r)`. For the whole range up to 5·10^4 it is about 10^6 steps, which is fast even in Python.

### What is the space complexity?

`O(1)` extra: a counter and the loop variables. No array.

### Interesting observations

- Most numbers are not prime, and most of them fail fast: half of them at `i = 2`. Only primes pay the full √n steps.
- Primes get rarer as numbers grow: 25 primes up to 100, but only 98 from 49000 to 50000.
- Splitting the work into `isPrime` and `countPrimes` lets us test each part alone.

### Common mistakes

- Counting 1 as prime.
- Stopping the range loop at `k < r`, so a prime `r` is lost.
- Writing `i * i < n`, so 4, 9 and 25 are called prime.
- Starting the divisor loop at `i = 1`. Every number is divisible by 1, so nothing is prime.

### Edge cases our tests check

`l = 1`, `l = r`, a block with no prime, a block whose ends are both prime, `r` the square of a prime, and the full range from 1 to 5·10^4.

### Interview follow-ups

- "What if there are many queries, or `r` is 10^7?" Then checking every number is too slow. The **Sieve of Eratosthenes** marks all primes up to `r` once, using an array, and every query becomes fast. It comes in a later chapter.
- "Can you skip even numbers?" Yes: handle 2 alone, then test only odd `i`. That halves the work but does not change the complexity.

**Reflection links a new idea to an old one: `countPrimes` is a counting loop like the ones you wrote before, and `isPrime` is the lesson's pair idea in one small function.**
