## Problem

**For each number `n`, count how many numbers `x` from 1 to `n` have `gcdOf(x, n) = 1`. Write it as a function `countCoprime(n)`. The number `n` goes up to `10^10`.**

```text
Input          Output
4              4
12             6
7              1
1              12
36
```

The friends of `12` are `1`, `5`, `7` and `11`, so the answer is `4`. `7` is prime, so all of `1` to `6` are friends of it. For `1` the only number is `1`, and `gcdOf(1, 1) = 1`. And `36` has `12` friends.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "How big can `n` be?", decides everything: for small `n` a simple loop is enough, and for `n = 10^10` we need a new idea.

Let's break the statement into its **key parts**:

- We get `t` **boards**, and each board has one number `n`.
- For each board we print **one number: a count**. We do not print the friends themselves, only how many there are.
- A number `x` is a friend when **`1 ≤ x ≤ n`** and **`gcdOf(x, n) = 1`**. Both ends of the range count: `x = 1` is always included, and `x = n` is included too (it is a friend only when `n = 1`).
- The problem asks for **a function `countCoprime(n)`** that returns the count. The main program only reads, calls and prints.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long countCoprime(long long n) {
    // return how many x in 1..n have gcdOf(x, n) == 1
}
```

We don't know the body yet. But we know what goes in (one big number), what comes out (one count), and that the count can never be bigger than `n`.

### Questions about n

- Can `n` be 1? **Yes**. Then the answer is 1.
- Can `n` be prime? **Yes**. Then every `x` from 1 to `n − 1` is a friend.
- Can `n` have the same prime many times, like `1024 = 2^10`? **Yes**.
- How big can `n` be? **Up to `10^10`.** That does not fit in a 32-bit `int` (the limit is about `2.1 · 10^9`), so we need `long long` in C++ and `long` in Java.
- How many boards? **At most 5.**

> **Note:** "Does `n` fit in `int`?" is a question to ask every time a limit is bigger than `2 · 10^9`. Here even reading `n` into an `int` already breaks the program, before any logic runs.

### Questions about the output

- Can the answer be 0? **No**. `x = 1` is a friend of every `n`.
- How big can the answer be? **Up to `n − 1`**, for a prime `n` near `10^10`. So the answer also needs 64 bits.
- Is the answer always smaller than `n`? **Yes, for `n ≥ 2`**, because `gcdOf(n, n) = n`, which is not 1.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Writing out the friends by hand is slow, but it shows us patterns.

```text
12  ->  friends 1 5 7 11          ->  4
```

**Why this example?** It is small enough to check by hand, and `12 = 2 · 2 · 3` has a prime that appears twice. That repeat is where a common mistake hides.

```text
7   ->  friends 1 2 3 4 5 6       ->  6
```

**Why this example?** A prime has no divisor except 1 and itself, so every smaller number is a friend. It also checks that the code handles a prime factor bigger than the square root of `n`.

```text
1   ->  friends 1                 ->  1
```

**Why this example?** It is the smallest input and the only case where `x = n` is a friend. A program that says "the answer is `n − 1` for primes and less for others" must still get this right.

```text
36  ->  friends 1 5 7 11 13 17 19 23 25 29 31 35  ->  12
```

**Why this example?** `36 = 2 · 2 · 3 · 3` has the same two primes as `12`, and the answer is exactly three times bigger. That is a strong hint: **the answer depends on which primes divide `n`, not on how many times they divide it.**

We will use `12` for our hand runs. It is small, it has a repeated prime, and it has two different primes.

Some observations:

- A number `x` is **not** a friend of `n` exactly when `x` and `n` share some prime. For `12`, the numbers that are not friends are the multiples of 2 or of 3.
- The answer is at most `n`, and it is `n − 1` exactly when `n` is prime.
- `12` and `36` have the same primes, and `4 / 12 = 12 / 36`. So the fraction of friends depends only on the primes.

### Brute force

The definition gives us a direct plan: try every `x` from 1 to `n`, and count the ones whose gcd with `n` is 1. We already have `gcdOf` from the lesson.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def count_coprime(n):
    count = 0
    for x in range(1, n + 1):
        if gcd_of(x, n) == 1:
            count += 1
    return count
```

Let's run it on `12`, starting from `x = 1`:

- `gcd_of(1, 12) = 1`, a friend. Count is 1.
- `gcd_of(2, 12) = 2`, `gcd_of(3, 12) = 3`, `gcd_of(4, 12) = 4`: not friends.
- `gcd_of(5, 12) = 1`, a friend. Count is 2.
- `gcd_of(6, 12) = 6`: not a friend. `gcd_of(7, 12) = 1`: a friend. Count is 3.
- `8`, `9` and `10` share 2 or 3 with `12`. `gcd_of(11, 12) = 1`: count is 4.
- `gcd_of(12, 12) = 12`: not a friend. The answer is **4**.

This is correct. Each `gcd_of` call takes about `log n` steps, so one board costs `O(n log n)`. For `n = 10^10` that is ten billion calls. Even C++ does only about `10^8` to `10^9` simple steps per second, so this is far too slow.

Let's think in complexity boxes. What could be better than `O(n)`?

- `O(√n)` would mean we only look at numbers up to `10^5`. The lesson had a loop like that: the divisor-pair loop and `isPrime`, both with `i * i <= n`.
- `O(log n)` or `O(1)` would need some formula we do not know yet.

So `O(√n)` is the box to aim for. But a loop up to `√n` cannot look at every `x`. We need a way to **count without listing**.

> **Note:** Don't decide too early which idea will work. Write the boxes down first. The box says "count without looking at every `x`", and that tells us what kind of idea to look for.

### Better

Let's count `12` in a different way: not "who is a friend?" but "who is **not** a friend, and how many of them are there?".

Start with all 12 numbers. The prime 2 divides `12`, so every even number is out. Half of the numbers are even, so **`12 / 2 · 1 = 6`** stay: `1, 3, 5, 7, 9, 11`.

Now the prime 3. Among these 6 odd numbers, every third one is a multiple of 3 (`3` and `9`). So **`6 / 3 · 2 = 4`** stay: `1, 5, 7, 11`. That is our answer.

Why "every third one"? The odd numbers `1, 3, 5, 7, 9, 11` go through the remainders `1, 0, 2, 1, 0, 2` when divided by 3: the pattern repeats, and one place out of every three is a 0. This works because 2 and 3 are **different primes**, so taking away the even numbers does not change how the multiples of 3 are spread.

So we get a rule. Start with `result = n`. For every **distinct** prime `p` that divides `n`, a fraction `1 / p` of the numbers left are multiples of `p`, and we keep the rest:

```text
result = result / p * (p - 1)
```

Let's check it on the other examples. For `36`, the primes are 2 and 3: `36 / 2 · 1 = 18`, then `18 / 3 · 2 = 12`. For `7`, the only prime is 7: `7 / 7 · 6 = 6`. For `1` there is no prime at all, so the result stays `1`. All four match.

> **Note:** Write `result / p * (p - 1)`, dividing **first**. `p` always divides `result` exactly at that moment, so the division loses nothing. If you multiply first, `result * (p - 1)` can be close to `10^10 · 10^10 = 10^20`, which overflows even `long long`.

A wrong turn worth seeing: the first version many people write applies the rule **every time** `p` divides `n`. For `12 = 2 · 2 · 3` it uses 2 twice: `12 / 2 · 1 = 6`, then `6 / 2 · 1 = 3`, then `3 / 3 · 2 = 2`. **But the answer is 4!** The second 2 removes numbers that were already removed. **Lesson: the rule is about which primes divide `n`, so each distinct prime is used exactly once, however many times it appears.**

Now we need the distinct primes of `n`. The simplest way is to try every `p` from 2 to `n`, and use `p` when it divides `n` and `isPrime(p)` is true. That is correct, and it already removes all the `gcd` calls. But the loop still goes up to `n`, which is `10^10` steps in the worst case. **Better, but not good enough.**

### Optimal

We need the distinct primes of `n` in about `√n` steps. Here is the idea, the same one the lesson uses for factorizing: **divide the primes out as you find them**.

Keep a copy `m = n`. Try `p = 2, 3, 4, ...`. When `p` divides `m`, use `p` once in the rule, then divide **every** copy of `p` out of `m`. Then go on with the next `p`.

Two facts make this work:

1. **Every `p` that divides `m` is prime.** By the time we reach `p`, every smaller prime has been divided out of `m`. If `p` were not prime, say `p = 4`, then its prime 2 would divide `m` too, but all the 2s are gone. So `4` can never divide `m`.
2. **We can stop when `p * p > m`.** If `m` still has two prime factors, the smaller one is at most `√m`, and we would have found it. So once `p * p > m`, the `m` that is left is either `1` or **a single prime**.

That second fact gives a step that is easy to forget: **after the loop, if `m > 1`, then `m` is one more prime**, and we must use it in the rule too.

Let's run it on `12`, starting from `p = 2`:

- `m = 12`, `result = 12`.
- `p = 2`: `2 * 2 = 4 <= 12`, and `12 % 2 = 0`. Use 2: `result = 12 / 2 · 1 = 6`. Divide out all 2s: `m = 6`, then `m = 3`.
- `p = 3`: `3 * 3 = 9 <= 3`? No. The loop ends.
- `m = 3 > 1`, so 3 is a leftover prime: `result = 6 / 3 · 2 = 4`. We return **4**.

Now `14 = 2 · 7`:

- `p = 2` divides `14`: `result = 14 / 2 · 1 = 7`, and `m = 7`.
- `p = 3`: `9 <= 7`? No. The loop ends with `m = 7`.
- `m = 7 > 1`: `result = 7 / 7 · 6 = 6`. The answer is **6** (`1, 3, 5, 9, 11, 13`).

Without the leftover step, `14` would print `7`, and every prime `n` would print `n` itself. **Lesson: when a loop stops at the square root, ask what can be left over above the square root.**

And `36`, where the loop finds both primes:

- `p = 2`: `result = 36 / 2 · 1 = 18`, and `m` goes `18, 9`.
- `p = 3`: `9 <= 9` is true (the `=` matters here), `9 % 3 = 0`: `result = 18 / 3 · 2 = 12`, and `m` goes `3, 1`.
- `p = 4`: `16 <= 1`? No. `m = 1`, so there is no leftover. The answer is **12**.

How fast is it? For a prime `n` near `10^10`, nothing ever divides, `m` stays `n`, and `p` goes up to `√n ≈ 10^5`. That is the worst case: `10^5` steps per board, `5 · 10^5` for five boards. When `n` has small primes, `m` shrinks fast and the loop ends even sooner.

Let's recap what we found:

1. `result = n`, and the rule `result = result / p * (p - 1)` is applied once per **distinct** prime.
2. The primes come from a loop `p * p <= m` that divides each prime out of `m` completely.
3. After the loop, a leftover `m > 1` is one more prime.

```python
def count_coprime(n):
    result = n
    m = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result = result // p * (p - 1)
        p += 1
    if m > 1:
        result = result // m * (m - 1)
    return result
```

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `n`, `m`, `p` and `result` all 64-bit in C++ and Java? Yes, `long long` / `long`.
- Is the rule applied once per prime, outside the inner `while`? Yes.
- Does the loop use `p * p <= m`, with `<=` and with `m`, not `n`? Yes, so `36` finds 3 at `9 <= 9`.
- Is the leftover `m > 1` handled after the loop? Yes.
- Does `n = 1` work? The loop does not run, `m = 1` is not a leftover, and we return 1.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each prime the loop uses, each leftover, and each answer that is printed.

[[visual:friendly-count-dry-run]]

### What is the time complexity?

The loop runs while `p * p <= m`, and `m` never grows, so it runs at most about `√n` times. Dividing out the copies of each prime adds at most `log n` steps in total. So the time complexity is `O(√n)` per board, at most about `10^5` steps for `n = 10^10`, and `O(t · √n)` overall.

### What is the space complexity?

`O(1)` extra: four variables. We keep the output text, which is `O(t)` characters.

### Interesting observations

- The brute force asks "is `x` a friend?" `n` times. The optimal code never looks at a single `x`. It counts the friends from the primes alone. **Counting without listing** is one of the most useful moves in maths problems.
- The answer depends only on the **set** of primes of `n`: `12`, `36`, `144` and `1296` all keep exactly `1/3` of their numbers.
- The loop is the same one that finds the largest prime factor or checks for a prime. Learn it once, and it does three jobs.
- Dividing `m` while we go makes the loop stop early for numbers with small primes. `2^33 = 8589934592` takes only one useful step.
- This count has a famous name, **Euler's totient**, written `φ(n)`. You will meet it again in modular arithmetic.

> **Note:** A good way to make an idea stick is to explain it out loud. Try it now: "Start from `n`; each distinct prime keeps `(p − 1) / p` of what is left." If you can say it in one breath, you will find it again in a contest.

### Common mistakes

- Using a prime once per copy. `12` gives 2 instead of 4.
- Forgetting the leftover prime after the loop. `14` gives 7 instead of 6, and every prime `n` gives `n`.
- Multiplying before dividing. `result * (p - 1)` can overflow; `result / p * (p - 1)` cannot.
- Using `int` for `n` or `result`. `10^10` does not fit.
- Writing `p * p <= n` instead of `p * p <= m`. It is still correct, but it never stops early: `2^33` would still run about 92,682 steps instead of one.

### Edge cases our tests check

`n = 1`, `2` and `4`; powers of one prime (`8`, `81`, `1024`, `3125`, `2401`, `2^33`); squares of primes (`49`, `9409`, `9998200081 = 99991 · 99991`); two times a big prime (`14`, `99982`, `9999999874`); primes up to the largest one below `10^10`, `9999999967`; the product `99991 · 100003`, where the loop runs the longest; `6469693230 = 2 · 3 · 5 · ... · 29`; and `n = 10^10`, whose answer `4000000000` needs 64 bits.

### Interview follow-ups

- "Count the `x` from 1 to `n` with `gcdOf(x, n) = d`." Write `x = d · y`. Then `gcdOf(y, n / d) = 1`, so the answer is `countCoprime(n / d)` when `d` divides `n`, and 0 otherwise.
- "Count the pairs `i < j ≤ n` that are coprime." Fix the bigger number `j`; its partners are counted by `countCoprime(j)`. That is the next problem.
- "What if there were `10^5` boards?" Then `10^5 · 10^5` is too slow, and you would first find all primes up to `10^5` with a sieve (a later chapter) and try only those.

**Reflection links a new idea to an old one: the square-root loop you used to test primes now finds every prime of `n`, and one small rule turns those primes into a count.**
