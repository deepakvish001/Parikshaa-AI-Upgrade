## Problem

**For each locker number `n`, print `YES` if `n` is prime and `NO` if it is not. Write a function `isPrime(n)` that tries divisors only while `i * i <= n`.**

```text
Input    Output
5        NO
1        YES
2        NO
15       YES
29       NO
49
```

1 is not prime. 2 is prime. 15 = 3 · 5. 29 has no divisor except 1 and 29. 49 = 7 · 7, so it is not prime, even though it is odd.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the smallest input before anything else. Here the answer to "can `n` be 1?" decides one line of the function, and that line is the one people forget.

Let's break the statement into its **key parts**:

- We get `t` **locker numbers**, one per line.
- For each number we print **one word: `YES` or `NO`**. Not `true`, not `1`, not `Yes`.
- A prime is **greater than 1** and has **exactly two divisors**: 1 and itself.
- Numbers go up to **10^9**, so the speed of the check matters.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false if not
}
```

We don't know the body yet. But we know that one number goes in, and one yes-or-no answer comes out. `main` only turns that answer into `YES` or `NO`.

### Questions about the numbers

- Can `n` be 1? **Yes**. And 1 is **not** prime.
- Can `n` be 2? **Yes**. It is the smallest prime and the only even prime.
- How big can `n` be? **Up to 10^9.** It fits in a 32-bit `int`, but we use `long long` for `i` so that `i * i` is always safe.
- Can `n` be a perfect square like 49? **Yes**, and that case needs care.

### Questions about the output

- One word per line, in the order of the input.
- Every number has an answer. There is no "not sure".

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
15   ->  NO   (15 = 3 * 5)
```

**Why this example?** It is the simplest composite number that is odd. A check that only looks at "is it even?" would get it wrong.

```text
29   ->  YES
```

**Why this example?** It is a prime, so the function must try every candidate and find nothing. This shows where the loop can stop.

```text
49   ->  NO   (49 = 7 * 7)
```

**Why this example?** Its only divisor between 1 and 49 is 7, and 7 · 7 is exactly 49. This tests the edge of the loop condition: `<=` or `<`.

We will use 29 for our hand run, because a prime makes the loop run all the way to its end.

Some observations:

- A composite number is caught by its **smallest divisor**, and that divisor is small.
- A prime is the slow case: the loop must try everything before it can say `YES`.
- 1 and 2 are special. 1 has one divisor; 2 is prime with nothing to try.

### Brute force

The most direct idea follows the definition: try every `i` from 2 to `n − 1`. If any `i` divides `n`, it is not prime.

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True
```

This is correct. But for a prime near 10^9 the loop runs about a **billion** times for one locker. With 50 such lockers, that is 50 billion divisions. Too slow.

### Optimal

Here is the key insight from the lesson: **divisors come in pairs.** If `i` divides `n`, then `n / i` divides `n` too. For 36 the pairs are `1 · 36`, `2 · 18`, `3 · 12`, `4 · 9` and `6 · 6`. In every pair, one number is at most √n. So **if `n` has any divisor other than 1 and itself, it has one with `i * i <= n`.**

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
```

For `n = 10^9`, √n is about 31,623. That is about 30,000 times less work than the brute force.

Let's run it by hand on 29, starting from the first candidate:

- `29 < 2`? No, so we go on.
- `i = 2`: `2 * 2 = 4 <= 29`, and `29 % 2 = 1`. No divisor.
- `i = 3`: `9 <= 29`, `29 % 3 = 2`. `i = 4`: `16 <= 29`, `29 % 4 = 1`. `i = 5`: `25 <= 29`, `29 % 5 = 4`.
- `i = 6`: `6 * 6 = 36 > 29`. The loop stops. We return true, so we print `YES`.

> **Note:** We write `i * i <= n`, not `i <= sqrt(n)`. `sqrt` works with decimals, and for big numbers its rounding can be off by one. `i * i <= n` uses only whole numbers, so it is always exact.

A wrong turn worth seeing: many people write `i * i < n`. Try it on 49. The loop runs for `i = 2` to `6`, because at `i = 7` the test `49 < 49` is false. So 7 is never tried, and 49 is called prime. **Lesson: when a loop stops at a boundary, test the number that sits exactly on the boundary.** Here that is the square of a prime.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` handle `n = 1` before the loop? Yes: `n < 2` returns false.
- Is the condition `i * i <= n`, with `<=`? Yes.
- Is `i` a `long long` / `long` in C++ and Java? Yes, so `i * i` cannot overflow.
- Does every path return a value? Yes: inside the loop, and after it.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: where each check stops, and what is printed.

[[visual:prime-locker-dry-run]]

### What is the time complexity?

For one number the loop runs at most about √n times, so it is `O(√n)`. For `t` numbers the time complexity is `O(t · √n)`: about 50 · 31,623, which is under 2 million steps.

### What is the space complexity?

`O(1)` extra. We only keep `n`, `i` and the output text.

### Interesting observations

- The slow inputs are the **big primes**, not the big numbers. 10^9 itself is caught at `i = 2`.
- The worst composite numbers are squares of primes and products of two close primes, like 999634589 = 31607 · 31627. The loop must go almost all the way before it finds the divisor.
- The pair idea is a tool you will use again: listing divisors and counting them use the same loop.

### Common mistakes

- Saying 1 is prime. Without the `n < 2` check, the loop never runs for 1 and the function returns true.
- Looping up to `n − 1`. The answer is right but it is far too slow for big primes.
- Writing `i * i < n`. Every square of a prime, like 4, 9, 25 or 49, is called prime.
- Using `int i` when `n` can be bigger than about 2 · 10^9. Then `i * i` overflows. Here `n` is at most 10^9, but `long long` is the safe habit.

### Edge cases our tests check

`n = 1` alone and many times, `n = 2` and `3`, even numbers, squares of primes up to 999002449 = 31607², products of two close primes, Carmichael numbers like 561, the biggest primes below 10^9, and 50 big primes in one test.

### Interview follow-ups

- "Can you skip half the work?" Check 2 once, then try only odd `i`.
- "What if you need every prime up to 10^6?" Checking each number alone is slow; a sieve does it much faster. You will meet it later.

**Reflection links a new idea to an old one: a prime check is a divisor search that stops early, and the pair idea tells us where to stop.**
