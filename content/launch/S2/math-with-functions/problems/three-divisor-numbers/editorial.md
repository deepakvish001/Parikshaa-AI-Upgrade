## Problem

**For each `n` (up to `10^10`), count how many numbers from 1 to `n` have exactly 3 divisors. Write it with `isPrime` and `countThreeDivisors`.**

```text
Input          Output
3              0
1              3
30             4
50
```

`1` has only one divisor, so the count for `n = 1` is 0. Up to 30, the numbers with exactly three divisors are 4, 9 and 25. Up to 50, the number 49 joins them.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "How big is `n`?". With `n ≤ 10^4` you could check every number. With `n ≤ 10^10` you must first understand **which** numbers have three divisors.

Let's break the statement into its **key parts**:

- We get `t` **questions**, and each one has one number `n`.
- For each question we look at **every number `x` from 1 to `n`, both included**.
- We count the `x` that have **exactly 3 divisors**. Not "at least 3", and not "3 divisors other than 1 and `x`". All divisors count, including 1 and `x` itself.
- `n` can be up to **`10^10`**, which is too many numbers to visit one by one.
- The problem asks for **two functions**: `isPrime` and `countThreeDivisors`, which should use `isPrime`. That is already a hint: primes are somehow involved.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPrime(long long n) {
    // true if n is prime
}

long long countThreeDivisors(long long n) {
    // how many x in [1, n] have exactly 3 divisors, using isPrime
}
```

We don't know the bodies yet. But we know the second function must turn "three divisors" into a question about primes.

### Questions about n

- Can `n` be 1? **Yes**. The only number is 1, and it has one divisor, so the answer is 0.
- How big can `n` be? **Up to `10^10`.** That is bigger than an `int` holds (about `2.1 · 10^9`), so `n` needs `long long` / `long`.
- How many questions? **Up to 3.**
- Are the questions linked? **No**. Each `n` is a fresh question.
- Is `n` itself included? **Yes**, "both included". So for `n = 49` the number 49 counts, and for `n = 48` it does not.

### Questions about the output

- Can the answer be 0? **Yes**, for `n = 1, 2, 3`.
- How big can the answer be? For `n = 10^10` it is **9592**. That is small, but we will see why only after we solve the problem.
- Do we print the numbers or only how many there are? **Only how many.**

> **Note:** When a problem gives a very large `n` but asks only for a count, the count usually has a pattern. Look for the pattern before you look for a faster loop.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, we write all the divisors.

```text
9   ->  1, 3, 9                 (3 divisors: counts)
```

**Why this example?** It is the simplest number that counts. Its divisors are 1, the number itself, and one more in the middle.

```text
6   ->  1, 2, 3, 6              (4 divisors)
16  ->  1, 2, 4, 8, 16          (5 divisors)
```

**Why this example?** These two are traps. 6 looks small and "simple", but it has four divisors. 16 is a perfect square like 9, but it has five divisors. So "small" is not the rule, and "perfect square" is not the rule either.

```text
1   ->  1                       (1 divisor)
```

**Why this example?** It is the smallest case. `1` is a perfect square (`1 × 1`), but it has only one divisor. Any rule we find must leave 1 out.

```text
4   ->  1, 2, 4                 (3 divisors)
25  ->  1, 5, 25                (3 divisors)
49  ->  1, 7, 49                (3 divisors)
```

**Why this example?** Now we have a list of numbers that count: 4, 9, 25, 49. Look at them: `2 × 2`, `3 × 3`, `5 × 5`, `7 × 7`. They are the squares of the primes 2, 3, 5 and 7. And 16 = `4 × 4` failed, where 4 is **not** prime.

Some observations:

- Every number that counts so far is a **square**.
- But not every square counts: 1 and 16 do not.
- The squares that count are squares of **primes**.

### Brute force

The most direct idea: for every `x` from 1 to `n`, count its divisors and keep the `x` with exactly 3. We count divisors in pairs, as in the lesson: walk `i` while `i * i <= x`; each `i` that divides `x` gives two divisors, `i` and `x / i`, except when `i * i == x`, which gives one.

```python
def divisor_count(x):
    count = 0
    i = 1
    while i * i <= x:
        if x % i == 0:
            count += 1 if i * i == x else 2
        i += 1
    return count


def count_three_divisors(n):
    return sum(1 for x in range(1, n + 1) if divisor_count(x) == 3)
```

Let's run it by hand for `n = 10`, starting from `x = 1`:

- `x = 1`: 1 divisor. `x = 2`, `3`, `5`, `7`: 2 divisors each (primes).
- `x = 4`: `i = 1` gives 1 and 4; `i = 2` with `2 × 2 = 4` gives one more. 3 divisors: **counts**.
- `x = 6`: `i = 1` (1, 6), `i = 2` (2, 3). 4 divisors. `x = 8`: (1, 8), (2, 4). 4 divisors. `x = 10`: (1, 10), (2, 5). 4 divisors.
- `x = 9`: `i = 1` (1, 9), `i = 3` with `3 × 3 = 9` gives 3. 3 divisors: **counts**.

The answer for `n = 10` is 2 (the numbers 4 and 9). Notice how much work went into numbers like 6, 8 and 10 that were never going to count. This is correct, but slow. Counting divisors of `x` takes about √x steps, and we do it for every `x` up to `n`. For `n = 10^10` that is about `(2/3) · n · √n`, roughly `6.7 · 10^14` steps. Far too slow.

Let's think in complexity boxes. `O(n)` would already be 10^10 steps: too slow, so we cannot even **visit** every number. `O(√n)` would be 10^5 steps: very fast. So the target is clear. We must not look at every `x`; we may look at about √n things. What are the √n things up to `n`? The most natural ones are the squares `1 × 1, 2 × 2, ..., r × r`.

### Better

Look at the pair counting again. Divisors come in pairs `(i, x / i)`, and each pair adds **two** to the count. The only way to get an **odd** count is a pair where both members are the same: `i = x / i`, that is, `i × i = x`. So **only perfect squares can have an odd number of divisors**, and 3 is odd.

So we only need to check the squares `x = r × r` for `r = 1, 2, 3, ...` while `r × r <= n`. For `n = 10^10` there are only 10^5 such squares, instead of 10^10 numbers.

But counting the divisors of `r × r` still takes about `r` steps (the square root of `r × r`). Adding `1 + 2 + ... + 10^5` gives about `5 · 10^9` steps. Better, but still too slow, especially in Python.

### Optimal

Let's finish the thinking. Take a square `x = r × r` with `r > 1`. Its divisors always include at least three numbers: **1, `r` and `r × r`**. If `x` has exactly 3 divisors, those three are **all** of them. So `x` has no other divisor.

Now suppose `r` is not prime. Then `r` has some divisor `d` with `1 < d < r`. But then `d` also divides `x = r × r`, and `d` is not 1, not `r` and not `r × r`. That is a fourth divisor. So `r` must be prime.

And the other way round: if `p` is prime, the divisors of `p × p` are exactly 1, `p` and `p × p`. There is nothing else, because the only prime that divides `p × p` is `p` itself.

**So a number has exactly 3 divisors if and only if it is `p × p` for a prime `p`.**

That turns the problem into something we already know how to do: **count the primes `p` with `p × p <= n`**. For `n = 10^10` that means `p` up to `10^5`. We walk `p = 2, 3, 4, ...` while `p * p <= n`, and add 1 every time `isPrime(p)` says yes.

```python
def count_three_divisors(n):
    count = 0
    p = 2
    while p * p <= n:
        if is_prime(p):
            count += 1
        p += 1
    return count
```

Let's run it by hand on `n = 30`, from the first step:

- `p = 2`: `4 <= 30`, and 2 is prime. `count = 1` (the number 4).
- `p = 3`: `9 <= 30`, and 3 is prime. `count = 2` (the number 9).
- `p = 4`: `16 <= 30`, but 4 is not prime. No change.
- `p = 5`: `25 <= 30`, and 5 is prime. `count = 3` (the number 25).
- `p = 6`: `36 <= 30` is false, so we stop. The answer is 3.

For `n = 50` the same steps go one round further: `p = 6` gives `36 <= 50`, but 6 is not prime; `p = 7` gives `49 <= 50`, and 7 is prime, so `count = 4`; `p = 8` gives `64 <= 50`, which is false, and we stop. The answer is 4, as the sample says.

How much work is this? `isPrime(p)` takes at most about √p steps, and √p is at most `√(10^5)`, about 316. Most `p` that are not prime stop after one or two tries. In total, one question with `n = 10^10` needs about `3 · 10^6` steps. That runs in a fraction of a second, even in Python.

> **Note:** We never looked at a number with three divisors directly. We proved what such numbers look like, and then counted something easier. Proving a small fact first is often the fastest way to an efficient program.

A wrong turn worth seeing: after the "Better" step, it is tempting to say "only squares can have an odd count, so count the squares". That gives `⌊√n⌋`, which is 5 for `n = 30` instead of 3. It counts 1 (one divisor) and 16 (five divisors). **Lesson: "only squares can" does not mean "every square does". A necessary condition is not a sufficient one. Always test the rule on the numbers it lets in, not only on the ones it keeps out.**

A second trap: starting the loop at `p = 1` with an `isPrime` that has no `n < 2` check. Then `1 × 1 = 1` is counted, and every answer is one too big.

Let's recap what we found:

1. Divisors come in pairs, so an odd count means a square.
2. A square `r × r` has exactly 3 divisors only when `r` is prime: then they are 1, `r`, `r × r`.
3. So count the primes `p` with `p * p <= n`, using `isPrime`. Keep `p` and `n` in 64 bits.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` return false for 0 and 1? Yes. And the loop starts at `p = 2`, so 1 is never counted anyway.
- Is the loop condition `p * p <= n`, with `<=`? Yes, so for `n = 25` the number 25 is counted.
- Are `p` and `n` 64-bit in C++ and Java? Yes. `n` goes up to `10^10`, and so does `p * p`. With `int p`, `p * p` would overflow once `p` passes 46340.
- For `n = 1, 2, 3`, does the loop run at all? No (`4 > n`), so the answer is 0, as it should be.
- Does `countThreeDivisors` call `isPrime`, as the statement asks? Yes.
- Do we print one line per question, in the order of the input? Yes.
- Did we test the rule on the traps before coding? Yes: 1 and 16 are left out, 4 and 49 are counted.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each prime `p` that is found, its square, and each answer that is printed.

[[visual:three-divisors-dry-run]]

### What is the time complexity?

The loop visits every `p` from 2 to `√n`, so it runs about `√n` times. Each `isPrime(p)` takes at most `√p`, which is at most `n^(1/4)`. So the worst case is `O(√n · n^(1/4))`. In practice most `p` are rejected almost at once, and only the primes (9592 of them below 10^5) run their full loop, which gives about `3 · 10^6` steps for `n = 10^10`. With `t ≤ 3` questions the time complexity is well within the limit.

### What is the space complexity?

`O(1)` extra: a few variables. The output is at most 3 lines.

### Interesting observations

- The answer is simply **the number of primes up to √n**. For `n = 10^10` that is the number of primes below 10^5, which is 9592.
- The same pair argument shows that **the numbers with an odd number of divisors are exactly the perfect squares**. That is a famous fact on its own.
- The problem looked like a divisor problem, but the code has no divisor counting at all. A short proof replaced `6.7 · 10^14` steps with `3 · 10^6`.
- `isPrime` from the previous problems was reused as it is. Building small, trusted functions pays off again and again.
- The answer grows slowly. Primes thin out, so the count up to √n is roughly `√n / ln(√n)`: about 8,700 for `n = 10^10`, a rough guess a little under the true 9592.
- The rule extends: a number has exactly `k` divisors for a prime `k` only when it is `p^(k − 1)` for a prime `p`. For `k = 3` that is `p × p`.

> **Note:** Writing down three or four examples with all their divisors felt slow, but it is where the whole idea came from. Seeing 4, 9, 25, 49 next to 1 and 16 made the pattern jump out. Make examples on paper before you make code.

### Common mistakes

- Counting every perfect square up to `n`. It counts 1, 16, 36, 64 and so on, which do not have three divisors.
- Counting 1. It has one divisor, not three. This happens when the loop starts at 1 and `isPrime(1)` wrongly says true.
- Checking every number up to `n`. Correct, but hopeless for `n = 10^10`.
- Using `int` for `p` or `n` in C++ or Java. `n` itself does not fit, and `p * p` overflows past 46340.
- Writing `p * p < n` with a strict `<`. Then `n = 49` misses 49 itself.
- Speeding up the loop by trying only odd `p` and forgetting that 2 is prime. Then 4 is never counted, and every answer from `n = 4` on is one too small.

### Edge cases our tests check

`n = 1, 2, 3`, where the answer is 0; `n = 4`, the first number that counts; `n = 8`, `9`, `15` and `16`, around a prime square and a non-prime square; `n = 24`, `25`, `36`, `48`, `49` and `100`; the boundaries around `31 × 31 = 961` and `97 × 97 = 9409`; the largest prime square below `10^10`, `99991 × 99991 = 9998200081`, and the number just below it; and `n = 10^10` itself, with answer 9592.

### Interview follow-ups

- "Which numbers have exactly 4 divisors?" Two kinds: `p × q` for two different primes, and `p × p × p`. Counting them up to `n` is a good harder exercise.
- "What if there were `10^5` questions?" Then you would find all primes up to `10^5` once (with a sieve, in a later chapter) and answer each question by counting the primes up to `√n`.
- "What is the **sum** of all numbers up to `n` with exactly 3 divisors?" The same loop, but add `p * p` instead of 1. For `n = 50` that is `4 + 9 + 25 + 49 = 87`.
- "How many numbers up to `n` have an odd number of divisors?" The perfect squares, so the answer is `⌊√n⌋`. Notice how that wrong solution becomes the right answer to a different question.

**Reflection links a new idea to an old one: the divisor pairs from the lesson told us which numbers to look at, and `isPrime` from the earlier problems did the counting. A new problem is often two old ideas joined by one small proof.**
