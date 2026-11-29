## Problem

**A student asks for a pass number `n`. Print the smallest prime number that is greater than or equal to `n`, using a function `isPrime` inside a function `nextPrime`.**

```text
Input          Output
3              2
1              17
14             29
29
```

`1` is not prime, and the first prime after it is `2`. From `14` we walk past `14`, `15` and `16`, which are not prime, and stop at `17`. `29` is already prime, so the student gets `29` itself.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two tiny questions ("Is `n` itself allowed?" and "Is 1 prime?") decide whether the code is right or wrong.

Let's break the statement into its **key parts**:

- We get `t` **students**, and each one gives one number `n`.
- For each student we print **one number: a prime**.
- The prime must be **greater than or equal to `n`**. The words "or equal" matter: if `n` is prime, the answer is `n` itself.
- Among all such primes we want the **smallest** one.
- The problem asks for **two functions**. `isPrime` answers a yes-or-no question about one number. `nextPrime` uses it to search.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isPrime(long long n) {
    // return true if n is prime, false otherwise
}

long long nextPrime(long long n) {
    // return the smallest prime >= n, using isPrime
}
```

We don't know the bodies yet. But we know what goes in, what comes out, and who calls whom. That alone splits one hard question into two easy ones.

### Questions about n

- Can `n` be 0? **Yes**. The smallest `n` is 0.
- Can `n` be 1? **Yes**. And 1 is **not** prime, so the answer for 1 is 2.
- Can `n` be prime? **Yes**, and then the answer is `n`.
- How big can `n` be? **Up to 10^9.**
- How many students? **At most 10.**
- Are the numbers sorted? **No**. Each student is handled on her own, so the order does not matter.
- Can two students ask for the same number? **Yes**, and then they get the same answer. The story does not stop two passes from sharing a number.

> **Note:** "Is 1 prime?" sounds like a school question, but it is a real trap. A prime has **exactly two** divisors: 1 and itself. The number 1 has only one divisor, so it is not prime. 0 is not prime either.

### Questions about the output

- Can the answer be bigger than `n`? **Yes**, when `n` is not prime.
- Can the answer be bigger than `10^9`? **Yes**. For `n = 1000000000` the answer is `1000000007`. It still fits in a 32-bit `int` (the limit is about `2.1 · 10^9`), but we use `long long` / `long` so we never have to think about it.
- Is there always an answer? **Yes**. There are infinitely many primes, so walking up from any `n` always finds one.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
14   ->  17
```

**Why this example?** It is the normal case. `n` is not prime, and we must walk a few steps: `14 = 2 · 7`, `15 = 3 · 5`, `16 = 2 · 8`, and then `17` is prime.

```text
29   ->  29
```

**Why this example?** Here `n` is already prime. It checks that we start the search **at** `n`, not after it. A program that starts at `n + 1` prints `31` here.

```text
1    ->  2
0    ->  2
```

**Why this example?** These are the smallest inputs. They check that `isPrime` says no for 0 and 1. A careless `isPrime` says yes for both, because its loop never runs.

```text
90   ->  97
```

**Why this example?** `91` looks prime but is `7 · 13`. It checks that `isPrime` really tests the divisors and does not guess from the last digit. We walk `90, 91, ..., 96` (seven numbers that are not prime) before we reach `97`.

We will use the first sample (`1`, `14`, `29`) for our hand run: it has the "not prime" case, the "walk a few steps" case and the "already prime" case.

Some observations:

- The answer is always `n` or a little bigger. We never need to look below `n`.
- The search is a simple walk upward: `n`, `n + 1`, `n + 2`, ... The first prime we meet is the smallest one, so we can stop right there.
- All the hard work is inside `isPrime`. `nextPrime` only asks it questions.

### Brute force

Let's write `isPrime` the way the definition says. A prime has no divisor between 2 and `n − 1`, so we try them all:

```python
def is_prime(n):
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True


def next_prime(n):
    candidate = n
    while not is_prime(candidate):
        candidate += 1
    return candidate
```

Let's run `next_prime(14)` by hand, starting from the first call:

- `is_prime(14)`: `14 % 2 = 0`, so no. `candidate` becomes `15`.
- `is_prime(15)`: `15 % 2 = 1`, `15 % 3 = 0`, so no. `candidate` becomes `16`.
- `is_prime(16)`: `16 % 2 = 0`, so no. `candidate` becomes `17`.
- `is_prime(17)`: we try `i = 2, 3, ..., 16`. None divides 17, so yes. We return `17`.

This is correct. But think about the largest input. For `n = 999999937`, which is prime, the loop tries every `i` from 2 to 999999936: about **10^9 steps for one number**. Ten such students make 10^10 steps. Even C++ does only about 10^8 to 10^9 simple steps per second, so this is far too slow.

Notice where the time goes. For a number that is **not** prime, the loop usually stops very early (most numbers are even, or divisible by 3 or 5). The expensive case is a number that **is** prime: we must try everything to be sure. So we need a faster way to say "yes, prime".

Let's think in complexity boxes. The brute `isPrime` is `O(n)` per call. What could be better?

- `O(log n)` would need some clever trick, and this chapter has none.
- `O(√n)` would mean we try only the small divisors. For 10^9 that is about 31,623 tries: fast enough, even ten times over.
- `O(1)` would need a ready table of all primes up to 10^9, which is far too big to keep.

So `O(√n)` is the box to aim for. The question becomes: **why would the small divisors be enough?**

> **Note:** Don't decide too early which idea will work. Write the boxes down, then ask what each one would need. Here the `O(√n)` box asks a clear question, and the lesson already has the answer.

### Optimal

Here is the key insight from the lesson: **divisors come in pairs**. If `i` divides `n`, then `n / i` also divides `n`. For `n = 36` the pairs are `1 · 36`, `2 · 18`, `3 · 12`, `4 · 9` and `6 · 6`.

In every pair, the smaller number is **at most √n**. Why? If both numbers were bigger than √n, their product would be bigger than `√n · √n = n`. So if `n` has any divisor other than 1 and `n`, it has one that is at most √n. If we try every `i` up to √n and none divides `n`, then nothing bigger can divide it either.

Let's write it as an equation, because it helps to see it once: if `n = a · b` and `a ≤ b`, then `a · a ≤ a · b = n`, so `a ≤ √n`. The smaller partner of every pair lives in the range `2 ≤ a ≤ √n`. That is the only range we need to search.

Look at `n = 91` from our examples. Its pairs are `1 · 91` and `7 · 13`. The small partner `7` is below √91 (about 9.5), so a loop that stops at 9 still finds it. And for a prime like `97` (√97 is about 9.8), trying `2` to `9` and finding nothing is a full proof that `97` is prime.

So we change only the loop condition: try `i` **while `i * i <= n`**.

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

For `n` near 10^9, √n is about 31,623. That is about 30,000 times less work than the brute force.

> **Note:** Write `i * i <= n`, not `i <= sqrt(n)`. `sqrt` works with decimal numbers, and for big `n` its rounding can be off by one. `i * i <= n` uses only whole numbers, so it is always exact. Keep `i` in `long long` (C++) or `long` (Java), so `i * i` never overflows.

Let's run the new `is_prime(17)` by hand. `i = 2`: `4 <= 17`, `17 % 2 = 1`. `i = 3`: `9 <= 17`, `17 % 3 = 2`. `i = 4`: `16 <= 17`, `17 % 4 = 1`. `i = 5`: `25 <= 17` is false, so the loop ends and we return true. Only **3 tries** instead of 15.

Now let's check a square of a prime, because that is where the condition matters most. `is_prime(49)`: `i = 2` (4 ≤ 49, remainder 1), and so on up to `i = 7`: `49 <= 49` is true, and `49 % 7 = 0`, so we return false. If we had written `i * i < n` (strict), the loop would stop before `i = 7` and call 49 prime. **Lesson: the `=` in `<=` is what catches squares of primes like 49, 961 and 999002449.**

A wrong turn worth seeing: a common first `nextPrime` is "start at `n + 1` and walk up until you find a prime". It feels natural, because "next" sounds like "after". On `n = 29` it returns `31`. But the statement says "greater than or **equal**". **Lesson: read the comparison in the statement word by word. "At least `n`" means the search starts at `n`.**

How many times does `nextPrime` call `isPrime`? That depends on how far apart primes are. Primes get rarer as numbers grow, but slowly. Below 10^9 the biggest gap between two primes in a row is less than 300 (one of the longest starts right after `436273009`; the next prime is `436273291`). Near 10^9 the average gap is only about 21. So for each student we call `isPrime` at most a few hundred times, and most of those calls stop after one or two tries because the number is even or divisible by 3.

Let's put a number on the worst student. Take `n = 436273010`, right at the start of that long gap. `nextPrime` asks about 282 numbers. The 281 that are not prime each stop at their smallest divisor; for almost all of them that is 2, 3, 5 or 7, and even the hardest one (its smallest divisor is 17467) stops after about 17,500 tries. Only the last call, on the prime `436273291`, runs the full loop of about 20,900 tries (the square root of `436273291`). Added up, this worst student costs about 142,000 steps. Ten students like her cost about 1.4 million: still well under a second, even in Python.

Let's recap what we found:

1. `isPrime` returns false for `n < 2`.
2. It tries divisors only while `i * i <= n`, about 31,623 tries at most.
3. `nextPrime` starts **at** `n` and walks up, calling `isPrime` until it says yes.

```python
def next_prime(n):
    candidate = n
    while True:
        found = is_prime(candidate)
        if found:
            return candidate
        candidate += 1
```

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `isPrime` return false for 0 and 1? Yes, the first line checks `n < 2`.
- Does the loop use `i * i <= n`, with `<=`? Yes, so 49 is caught at `i = 7`.
- Is `i` a 64-bit integer in C++ and Java? Yes, `long long` / `long`.
- Does `nextPrime` start at `n` itself? Yes, `candidate = n`.
- Does `nextPrime` return a value on every path? It returns inside the loop, and the loop always ends because a prime always comes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each question `nextPrime` asks `isPrime`, and each answer that is printed.

[[visual:next-prime-dry-run]]

### What is the time complexity?

One call of `isPrime(n)` takes at most about √n steps, so it is `O(√n)`. `nextPrime` calls it once for every number it walks over. If `g` is the number of candidates it tries, one student costs `O(g · √n)` in the worst case. Here `g` is under 300 and most composite candidates stop after one or two tries, so the real cost is usually close to one full `isPrime`, about 31,623 steps, and even the longest gap costs only about 142,000. For `t ≤ 10` students the time complexity is `O(t · g · √n)` and the program runs in a fraction of a second.

### What is the space complexity?

`O(1)` extra: a few variables. We keep the output text, which is `O(t)` characters.

### Interesting observations

- The brute force and the optimal code differ in **one line**: `i < n` became `i * i <= n`. A small change in the loop bound changed 10^9 steps into 31,623.
- A composite number is cheap to reject; a prime is expensive to accept. Speeding up the "yes" case is what mattered.
- Splitting the work into `isPrime` and `nextPrime` made each part easy to test on its own. You can check `isPrime(1)`, `isPrime(49)` and `isPrime(97)` before `nextPrime` even exists.
- The answer for `n = 10^9` is bigger than 10^9. Always ask whether the output can leave the input's range.
- The two functions have very different jobs. `isPrime` is a **check** (yes or no). `nextPrime` is a **search** (walk until the check says yes). Many problems are exactly this pair: a check function, and a loop that calls it.

> **Note:** A good way to remember a pattern is to say it in your own words right after solving. Try it now: "To find the first number with a property, write the property as a function, then walk and ask." Saying it once makes it much easier to find again next week.

### Common mistakes

- Starting the search at `n + 1`. It fails whenever `n` is already prime.
- Forgetting `if (n < 2) return false`. Then `isPrime(0)` and `isPrime(1)` say true, because the loop never runs, and the answers for 0 and 1 come out as 0 and 1.
- Looping `i` up to `n − 1`. It is correct but too slow for primes near 10^9.
- Writing `i * i < n` with a strict `<`. Squares of primes like 49 are then called prime.
- Using `int i` in C++ or Java with bigger limits. Here `i * i` stays below about 10^9 and fits, but in the next problem with `n` up to 10^12 it would overflow.

### Edge cases our tests check

`n = 0`, `n = 1` and `n = 2`; small primes and small composites; squares of primes (4, 9, 25, 49, 994009 = 997 · 997 and 999002449 = 31607 · 31607); four large primes near 10^9 that must print themselves; the start of a long prime gap (`436273010`, whose answer is `436273291`); and `n = 10^9`, whose answer `1000000007` is bigger than 10^9.

### Interview follow-ups

- "What if there were 10^5 students, not 10?" Then 10^5 full `isPrime` calls of 31,623 steps each is about 3 · 10^9 steps: too slow. You would first find all primes up to a limit at once with a sieve (a later chapter), or speed up `isPrime` by testing 2 and 3 first and then only numbers of the form `6k ± 1`.
- "Can you find the largest prime that is at most `n`?" The same idea, walking down, and you must handle `n < 2`, where there is no answer.
- "Why are there always primes ahead?" Because there are infinitely many primes. A short proof: multiply any finite list of primes and add 1; the result has a prime factor that is not in the list.

**Reflection links a new idea to an old one: the √n bound from `isPrime` makes the search fast, and the search itself is just the "walk until it works" loop you already know.**
