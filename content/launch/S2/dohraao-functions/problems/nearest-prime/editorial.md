## Problem

**For each token number `n`, print the prime number closest to `n`. If a prime below and a prime above are equally close, print the smaller one. Use a function `isPrime` inside a function `nearestPrime`.**

```text
Input          Output
3              2
1              3
4              13
13
```

`1` is not prime, and below it there is only `0`, which is not prime either, so the closest prime is `2`. `4` is `1` away from both `3` and `5`: a tie, so the smaller one, `3`, wins. `13` is already prime, so the visitor gets `13` itself.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. This problem has three small rules hidden in it (a tie, a prime `n`, and `n = 1`), and each one is a question you should ask out loud.

Let's break the statement into its **key parts**:

- We get `t` **visitors**, and each one has a token number `n`.
- For each visitor we print **one number: a prime**.
- The prime must be the **closest** one to `n`. Closest means the smallest distance `|p − n|`. The prime can be **below `n` or above `n`**. This is important: the answer is not always "the next prime".
- If two primes are **equally close**, we print the **smaller** one.
- If `n` itself is prime, its distance is 0, so the answer is `n`.
- The problem asks for **two functions**. `isPrime` answers yes or no about one number. `nearestPrime` uses it to search.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false otherwise
}

long long nearestPrime(long long n) {
    // return the prime closest to n; on a tie the smaller one, using isPrime
}
```

We don't know the bodies yet. But we know what goes in, what comes out, and who calls whom. One hard question has become two easier ones.

### Questions about n

- Can `n` be 1? **Yes**. And 1 is **not** prime. Below 1 there is no prime at all, so the answer is 2.
- Can `n` be prime? **Yes**. Then the answer is `n`.
- Can `n` be exactly between two primes? **Yes**, like `4` between `3` and `5`. Then the smaller prime wins.
- How big can `n` be? **Up to `10^9`.**
- How many visitors? **At most 20.**

> **Note:** "Is 1 prime?" is a real trap, not a school question. A prime has **exactly two** divisors, 1 and itself. The number 1 has only one divisor, so it is not prime. 0 is not prime either. A careless `isPrime` says yes for both, because its loop never runs.

### Questions about the output

- Can the answer be smaller than `n`? **Yes**, like `8 → 7`.
- Can the answer be bigger than `n`? **Yes**, like `28 → 29`.
- Can the answer be bigger than `10^9`? **Yes**. For `n = 1000000000` the closest prime is `1000000007` (7 away), not `999999937` (63 away). It still fits in a 32-bit `int`, but we use `long long` / `long` so we never have to think about it.
- Is there always an answer? **Yes**. There are infinitely many primes, so a prime above `n` always exists.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
28  ->  29
```

**Why this example?** It is the normal case: `n` is not prime, and the closest prime is just above it. `29` is 1 away, while the prime below, `23`, is 5 away.

```text
8   ->  7
```

**Why this example?** Here the closest prime is **below** `n`: `7` is 1 away, and the prime above, `11`, is 3 away. A program that only walks upward prints `11`.

```text
120 ->  113
```

**Why this example?** `120` sits exactly in the middle: `113` is 7 below and `127` is 7 above, and every number in between is not prime. It checks the tie rule, and it makes the search walk a few steps on both sides.

```text
1   ->  2
13  ->  13
```

**Why this example?** These are the two special cases. `1` has no prime below it, and `13` is a prime that must print itself.

We will use the first sample (`1`, `4`, `13`) for our hand run: it has the "nothing below" case, a tie, and a prime `n`.

Some observations:

- The answer is a prime between the prime just below `n` and the prime just above `n`. Nothing farther away can win.
- Closest means smallest distance. So if we look at the numbers **in order of distance** (`n`, then `n − 1` and `n + 1`, then `n − 2` and `n + 2`, ...), the first prime we meet is the answer.
- All the hard work is inside `isPrime`. `nearestPrime` only asks it questions.

### Brute force

The most direct idea: look at **every** number that could be the answer, and keep the best one. Which numbers could be the answer? The prime `2` is always at distance `|n − 2|`, so a better prime must be closer than that, which means it is at most `2n`. So we check every number from 2 to `2n`:

```python
def nearest_prime(n):
    best = None
    for p in range(2, 2 * n + 3):
        if is_prime(p):
            if best is None or abs(p - n) < abs(best - n):
                best = p
    return best
```

We go upward, and we replace `best` only when the new prime is **strictly** closer. So on a tie the earlier prime, which is the smaller one, stays. That gives the tie rule for free.

Let's run it on `n = 4`, starting from `p = 2`:

- `p = 2`: prime, distance 2. `best = 2`.
- `p = 3`: prime, distance 1. Closer, so `best = 3`.
- `p = 4`: not prime.
- `p = 5`: prime, distance 1. Not strictly closer, so `best` stays `3`.
- `p = 6` to `10`: `7` is prime but distance 3. The answer is **3**.

This is correct. But for `n = 10^9` it checks two billion numbers, and every prime among them costs up to `√p` steps. That is far too slow.

The waste is clear: the answer is always close to `n`, but this code looks at numbers far away. We need a search that **starts at `n` and stops early**.

### Better

The bus pass problem already taught us a search: start at `n` and walk up until `isPrime` says yes. We can do the same thing downward. So:

1. `up` = the first prime at or above `n`, walking `n, n + 1, n + 2, ...`.
2. `down` = the first prime at or below `n`, walking `n, n − 1, n − 2, ...`, if there is one.
3. Compare `n − down` and `up − n`, and take the closer one; on a tie, take `down`.

This is fast, because primes are close together. But it has two weak spots. For `n = 1` the downward walk finds nothing, so we need a special case. And it always finishes **both** walks, even when one side is much closer: for `n = 1000` the answer `997` is 3 below, yet the upward walk still goes all the way to `1009`.

A wrong turn worth seeing: many people stop after step 1. "Nearest prime" sounds like "next prime", so they only walk upward. For `n = 8` that prints `11`, **but `7` is closer!** **Lesson: read the question word by word. "Closest" has two directions, "next" has one.**

> **Note:** When you reuse an old solution, check that the new problem asks the **same** question. The bus pass code is a good start, but it answers "smallest prime at least `n`", which is a different question.

### Optimal

Let's use the observation about distances. Look at the numbers in order of distance from `n`, and stop at the first prime:

- distance 0: `n`
- distance 1: `n − 1`, then `n + 1`
- distance 2: `n − 2`, then `n + 2`
- and so on.

The first prime we meet has the smallest distance, so it is the answer. And because at each distance we look **below first**, a tie is found at `n − d` before `n + d`, so the smaller prime wins. **The order of the two checks is the tie rule.**

What about `n = 1`? At distance 1 we check `0`, and `isPrime(0)` says no because `0 < 2`. Then we check `2`, which is prime. So `n = 1` needs no special case, as long as `isPrime` says no for every number below 2.

```python
def nearest_prime(n):
    found = is_prime(n)
    if found:
        return n
    d = 1
    while True:
        below = is_prime(n - d)
        if below:
            return n - d
        above = is_prime(n + d)
        if above:
            return n + d
        d += 1
```

Let's run it on the first sample, starting from the first visitor:

- `n = 1`: `isPrime(1)` is no. `d = 1`: `isPrime(0)` is no, `isPrime(2)` is yes. Return **2**.
- `n = 4`: `isPrime(4)` is no. `d = 1`: `isPrime(3)` is yes. Return **3**. We never even look at `5`.
- `n = 13`: `isPrime(13)` is yes. Return **13** at once.

And the tie `n = 120`: distances 1 to 6 give `119 = 7 · 17`, `121 = 11 · 11`, `118`, `122`, `117`, `123`, `116`, `124`, `115`, `125`, `114` and `126`, none of them prime. At `d = 7` we check `113` first, and it is prime. Return **113**, without ever testing `127`.

Another wrong turn: if we swap the two checks and look **above first**, every answer that is not a tie stays the same, so the code passes many tests. But `n = 4` returns `5`, and `n = 120` returns `127`. **Lesson: when a problem has a tie rule, find the exact line of code that decides ties, and test it with an example that sits exactly in the middle.**

Now `isPrime`. It is the one from the lesson: no for `n < 2`, then try divisors `i` while `i * i <= n`. Divisors come in pairs, and the smaller one of each pair is at most `√n`, so if nothing up to `√n` divides `n`, nothing bigger does either. For `n` near `10^9` that is about 31,623 tries.

We can halve that with one more small idea. **If `n` is even, it is prime only when it is 2.** If `n` is odd, no even number can divide it, so we only try the odd `i = 3, 5, 7, ...`. That is about 15,811 tries instead of 31,623.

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
```

> **Note:** Write `i * i <= n`, not `i <= sqrt(n)`. `sqrt` works with decimal numbers and can round wrongly for big `n`. And keep the `=`: for `n = 49`, the divisor `7` is found only because `49 <= 49` is true.

How far can the search go? Below `10^9`, two primes in a row are never more than 282 apart. One of the longest gaps runs from `436273009` to `436273291`. The worst visitor stands right in the middle, at `436273150`: both primes are 141 away (a tie!), and the search checks 282 numbers. Most of those stop at once, because they are even or divisible by 3 or 5. Added up, this visitor costs about 81,000 steps, and twenty such visitors about 1.6 million. That is well under a second, even in Python.

Let's recap what we found:

1. `isPrime` says no for `n < 2`, handles even numbers at once, and tries odd divisors while `i * i <= n`.
2. `nearestPrime` checks `n`, then for `d = 1, 2, ...` checks `n − d` before `n + d`.
3. The first prime found is the answer: the closest one, and the smaller one on a tie.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` return false for 0 and 1? Yes, the first check is `n < 2`.
- Does `isPrime(2)` return true? Yes: `2 % 2 == 0`, and `n == 2` is true.
- Does the loop use `i * i <= n`, with `<=`? Yes, so `49` and `121` are caught.
- At each distance, is `n − d` checked **before** `n + d`? Yes, so ties give the smaller prime.
- Are `n`, `d` and `i` 64-bit in C++ and Java? Yes, `long long` / `long`, so `n + d` and `i * i` never overflow.
- Does `nearestPrime` always return? Yes: a prime above `n` always exists, so the loop always ends.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every question `nearestPrime` asks `isPrime`, and each answer that is printed.

[[visual:nearest-prime-dry-run]]

### What is the time complexity?

One `isPrime(n)` call takes at most about `√n / 2` steps, so it is `O(√n)`. If `g` is the distance from `n` to the answer, `nearestPrime` makes at most `2g + 1` calls, so one visitor costs `O(g · √n)` in the worst case. Here `g` is at most 141, and most calls stop after one or two tries, so the time complexity for all visitors is `O(t · g · √n)` and the program runs in a fraction of a second.

### What is the space complexity?

`O(1)` extra: a few variables. We keep the output text, which is `O(t)` characters.

### Interesting observations

- The **order** in which we search does two jobs at once: it finds the closest prime first, and it settles ties. No extra `if` for ties was needed.
- `n = 1` needed no special case. Because `isPrime` says no for everything below 2, the search simply walks past `0` to `2`.
- The brute force, the two-walk idea and the outward search all use the same `isPrime`. Only the order of the questions changed. That is the strength of splitting a problem into a **check** and a **search**.
- A composite number is cheap to reject; a prime is expensive to accept. Skipping even divisors halved the cost of the expensive case.
- The answer for `10^9` is above `10^9`. Always ask whether the output can leave the input's range.

> **Note:** After solving, say the pattern in your own words: "Search outward from `n`, check the side the tie rule prefers first." Saying it once makes it much easier to recognise next time, for example in "the closest multiple of `k`" or "the closest perfect square".

### Common mistakes

- Searching only upward. `8` gives `11` instead of `7`.
- Checking above before below. `4` gives `5` instead of `3`, and `120` gives `127` instead of `113`.
- Forgetting `if (n < 2) return false`. Then `isPrime(1)` is true and `n = 1` prints `1`.
- Writing `i * i < n`. Squares of primes like `49` and `121` are then called prime.
- Starting `d` at 1 without checking `n` itself first. Then a prime `n` prints a neighbour instead of itself.

### Edge cases our tests check

`n = 1` to `5`; numbers exactly between two primes (`4`, `6`, `9`, `12`, `15`, `18`, `120`, `1344`, `999999972`); squares of primes (`25`, `49`, `121`, `169`); numbers where the closer prime is below and where it is above; the middle of the long gap from `436273009` to `436273291`, twenty times; and `n = 10^9`, whose answer `1000000007` is bigger than `10^9`.

### Interview follow-ups

- "What if the tie went to the larger prime?" Swap the two checks: `n + d` first, then `n − d`.
- "What if `n` itself does not count, and the prize must be a different number?" Start the search at `d = 1` and skip the first check.
- "What if there were `10^5` visitors with `n ≤ 10^7`?" Then calling `isPrime` again and again is too slow. A sieve (a later chapter) marks every prime up to the limit once, and each visitor's search becomes a few array lookups.

**Reflection links a new idea to an old one: `isPrime` is the same check as before, and the search is the old "walk until it works" loop, now walking in two directions at once.**
