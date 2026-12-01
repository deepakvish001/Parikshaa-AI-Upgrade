## Problem

**For each number `n` (up to 10^12), print the largest prime that divides it. Write one function, `largestPrimeFactor(n)`, that breaks `n` into primes and keeps the biggest.**

```text
Input          Output
3              13
26             3
12             7
49
```

26 = 2 × 13, so the answer is `13`. 12 = 2 × 2 × 3, so the answer is `3`. 49 = 7 × 7, so the answer is `7`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one answer, "how big is `n`?", decides both the data type and the method.

Let's break the statement into its **key parts**:

- We get `t` numbers, one per line. At most 5.
- For each `n` we print **one prime**: the biggest one in its break-up into primes.
- If `n` is itself prime, the answer is **`n` itself**.
- `n` can be as big as **10^12**. That does not fit in a 32-bit `int`, so we need `long long` / `long`.

Before any logic, let's write the shape of the code:

```cpp
long long largestPrimeFactor(long long n) {
    // break n into primes and return the biggest one
}
```

We know what goes in (one big number), what comes out (one prime), and that `solve()` will call it once per number.

### Questions about the input

- Can `n` be 1? **No.** It is at least 2, so there is always an answer.
- Can `n` be prime? **Yes.** Then the answer is `n`.
- Can a prime appear many times, like in 2 × 2 × 2? **Yes.**
- How big can `n` be? **10^12.** Its square root is 10^6.

> **Note:** The square root of the biggest input tells you how far a divisor loop must run. Here it is 10^6, and 5 numbers × 10^6 steps is fine.

### Questions about the output

- One prime per line, in input order.
- The answer can be as small as `2` (for 2, 4, 1024, ...) and as big as `n`.

## Coming Up With The Solution

Let's look at some examples first.

```text
360  ->  5
```

**Why this example?** It has repeated factors (2 three times, 3 twice), and the biggest prime 5 is what is left at the end. It is the example for our hand run.

```text
26  ->  13
```

**Why this example?** After we take out 2, the number 13 is left, and 13 is bigger than every `i` we tried. Code that forgets "what is left" prints 2.

```text
49  ->  7
```

**Why this example?** It is a prime squared. The factor 7 is exactly the square root, so the loop must allow `i * i == n`.

Some observations:

- If we divide out each small factor **completely**, the next factor we find is always a prime. A composite like 4 can never divide, because its 2s are already gone.
- A number has at most one prime factor bigger than its square root. So after the loop, **what is left is either 1 or one big prime**.
- `n` gets smaller as we divide, so the loop condition `i * i <= n` gets easier to break, and the loop ends sooner.

### Brute force

The most direct idea: try every `d` from 2 upward, and divide it out while it divides `n`. Stop when `n` becomes 1. The last `d` that divided is the answer.

```python
d = 2
while n > 1:
    if n % d == 0:
        n //= d
        last = d
    else:
        d += 1
```

This is correct. But when `n` is a big prime like 999999999989, `d` must climb all the way to `n`. That is about 10^12 steps: far too slow.

### Optimal

We keep the brute force idea and add one rule from the chapter: **stop when `i * i > n`**. If no `i` up to the square root divides what is left, then what is left is prime.

There is one more small speed-up: after all the 2s are gone, `n` is odd, so even `i` can never divide it. We try 2 first, then only 3, 5, 7, 9, ...

```python
def largest_prime_factor(n):
    answer = 1
    while n % 2 == 0:
        answer = 2
        n //= 2
    i = 3
    while i * i <= n:
        while n % i == 0:
            answer = i
            n //= i
        i += 2
    if n > 1:
        answer = n
    return answer
```

Let's run it by hand on `360`, starting from the 2s:

- `360 % 2 = 0`: `answer = 2`, `n = 180`. Again: `n = 90`. Again: `n = 45`. `45` is odd, so we stop.
- `i = 3`: `9 <= 45`. `45 % 3 = 0`: `answer = 3`, `n = 15`. Again: `n = 5`. `5 % 3` is not 0.
- `i = 5`: `25 <= 5`? No. The loop ends.
- `n = 5 > 1`, so `answer = 5`. We print `5`.

> **Note:** The `if n > 1` line is the whole trick. The loop stops at the square root, so a big prime factor is never "found" by `i`. It is simply what remains.

A wrong turn worth seeing: a common first try divides with `if` instead of `while`. On 12 it divides by 2 once, so 6 is left. Then `i = 3` and `9 <= 6` is false, so the loop stops and 6 is returned. But 6 is not prime! **Lesson: divide a factor out completely before you move on, or the "leftover is prime" rule breaks.**

Another trap: writing `i < sqrt(n)`. For 49, `sqrt(49) = 7`, so `i` stops at 6 and 49 is returned. With `i * i <= n` we use only whole numbers and include the case `i * i == n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every variable that holds `n`, `i` or the answer a `long long` / `long`? Yes. `i * i` is at most about 10^12, which fits.
- Do we use `while`, not `if`, when dividing? Yes.
- Do we check `n > 1` after the loop? Yes.
- Does the loop use `i * i <= n` with `<=`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every factor it takes out, the leftover, and each answer.

[[visual:largest-prime-factor-dry-run]]

### What is the time complexity?

The loop runs while `i * i <= n`, so at most about `√n / 2` odd values of `i`. The time complexity is `O(√n)` per number, about 5 × 10^5 steps for the biggest primes, and `O(t · √n)` overall.

### What is the space complexity?

`O(1)` extra: only `n`, `i` and `answer`.

### Interesting observations

- This loop is the `isPrime` loop from the last chapter with one change: when `i` divides, we divide it out instead of stopping.
- Numbers with many small factors are fast, because `n` shrinks quickly. The slowest input is a big prime, or a product of two primes close to 10^6.
- Every factor found inside the loop is prime, without ever calling `isPrime`.

### Common mistakes

- Forgetting the leftover, so 26 gives 2 and a prime `n` gives 1.
- Using `if` instead of `while`, so a non-prime like 6 can be returned.
- Using `i < sqrt(n)`, which misses squares of primes like 49.
- Using `int`, which cannot hold 10^12.

### Edge cases our tests check

`n = 2`, powers of 2 such as 2^39, squares of primes such as 49 and 999983^2, numbers of the form 2 × prime, the biggest prime below 10^12, 10^12 itself, and products of two primes close to 10^6.

### Interview follow-ups

- "Print all prime factors, not only the biggest." Print `i` each time it divides, then the leftover.
- "Count the divisors of `n`." The same loop gives each prime and its power, and the count is the product of (power + 1).

**Reflection links a new idea to an old one: breaking a number into primes is the `isPrime` loop that keeps going after it finds a divisor.**
