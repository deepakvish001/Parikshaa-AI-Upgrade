## Problem

**For each `n`, count the pairs `(i, j)` with `1 ≤ i < j ≤ n` and `gcdOf(i, j) = 1`. Write a function `countCoprime(n)` and use it inside a function `countPairs(n)`.**

```text
Input          Output
3              0
1              5
4              9
5
```

With one player there is no pair. For `4` the friendly pairs are `(1, 2)`, `(1, 3)`, `(1, 4)`, `(2, 3)` and `(3, 4)`: five of them, because `(2, 4)` shares the divisor 2. For `5` we keep those five and add `(1, 5)`, `(2, 5)`, `(3, 5)` and `(4, 5)`, so the answer is `9`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In a counting problem the most important question is "**what exactly counts as one item?**" Is `(2, 3)` the same as `(3, 2)`? Can a player pair with themselves? Each answer changes the count.

Let's break the statement into its **key parts**:

- We get `t` **camps**, and each camp has one number `n`: the players wear jerseys `1` to `n`.
- For each camp we print **one number: how many friendly pairs** there are.
- A pair has **two different players**, and **order does not matter**: we count only `i < j`. This is important. `(2, 3)` and `(3, 2)` are one pair, and `(1, 1)` is not a pair at all.
- A pair is friendly when **`gcdOf(i, j) = 1`**.
- The problem asks for **two functions**: `countCoprime(n)` from the previous problem, and `countPairs(n)` that uses it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long countCoprime(long long n) {
    // how many x in 1..n have gcdOf(x, n) == 1
}

long long countPairs(long long n) {
    // how many pairs i < j <= n have gcdOf(i, j) == 1, using countCoprime
}
```

We don't know how `countPairs` will use `countCoprime` yet. But the shape already tells us that the answer for pairs should be built from answers for single numbers.

### Questions about n

- Can `n` be 1? **Yes**. Then there is only one player and the answer is 0.
- How big can `n` be? **Up to 2000.**
- How many camps? **At most 3.**
- Can two camps have the same `n`? **Yes**. Each camp is answered on its own.

> **Note:** A small limit like `n ≤ 2000` is a message from the problem setter. It says that something around `n²` steps is expected to work, at least in a fast language. Always ask: "fast enough in **which** language?"

### Questions about the pairs

- Is `(2, 3)` the same pair as `(3, 2)`? **Yes**. We count it once.
- Can a player pair with themselves, like `(4, 4)`? **No**. And `(1, 1)` is not a pair either, even though `gcdOf(1, 1) = 1`.
- Can player `1` be in a pair? **Yes**, and `gcdOf(1, j) = 1` for every `j`, so player `1` is friendly with everybody. For `n ≥ 2` that alone gives `n − 1` pairs.
- Can two even players be friendly? **Never**: 2 divides both. So at most one number in a friendly pair is even.

These four answers already tell us a lot. The answer is at least `n − 1` (all the pairs with player `1`), and it is far less than all `n · (n − 1) / 2` pairs, because many pairs are both even.

### Questions about the output

- How big can the answer be? The number of all pairs is `n · (n − 1) / 2`, which is `1999000` for `n = 2000`. The answer is smaller, about `1.2 · 10^6`. It fits in an `int`, but we use `long long` / `long` to keep the habit safe.
- Can the answer be 0? **Yes**, only for `n = 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 4:  (1,2) (1,3) (1,4) (2,3) (2,4) (3,4)
         yes   yes   yes   yes   no    yes      ->  5
```

**Why this example?** It is small enough to list every pair, and it has exactly one pair that is not friendly. Listing all six pairs also shows us the rule `i < j`: each pair appears once.

```text
n = 1:  no pairs                                 ->  0
```

**Why this example?** It is the smallest input. It checks that we do not count `(1, 1)`. `gcdOf(1, 1) = 1`, so a careless program counts it as friendly.

```text
n = 5:  the 5 pairs of n = 4, plus (1,5) (2,5) (3,5) (4,5)   ->  9
```

**Why this example?** Going from `4` to `5` adds only the pairs that use player `5`. Because `5` is prime, all four of them are friendly. This shows how the answer grows.

```text
n = 6:  the 9 pairs of n = 5, plus (1,6) and (5,6)             ->  11
```

**Why this example?** Player `6` shares a divisor with `2`, `3` and `4`, so only two new pairs come in. Together with the previous example, it shows that the new pairs depend on **which number** is added.

We will use `n = 5` for our hand runs. It has a non-friendly pair, a prime, and few enough pairs to check.

Some observations:

- Every pair has a **bigger number** `j`. If we group the pairs by `j`, each pair is in exactly one group.
- The group of `j` holds the partners `i < j` that are friendly with `j`. For `j = 4` they are `1` and `3`; for `j = 5` they are `1, 2, 3, 4`.
- So `answer(n) = answer(n − 1) + (number of partners of n)`. The examples show it: `5 + 4 = 9`, `9 + 2 = 11`.

### Brute force

The definition gives a direct plan: try every pair `i < j`, and count those with gcd 1.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def count_pairs(n):
    count = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if gcd_of(i, j) == 1:
                count += 1
    return count
```

The inner loop starts at `i + 1`, so every pair has `i < j`, and no pair is seen twice. Let's run it on `n = 5`, starting from `i = 1`:

- `i = 1`: `j = 2, 3, 4, 5`. `gcd_of(1, j)` is always 1, so all four count. Count is 4.
- `i = 2`: `gcd_of(2, 3) = 1` counts; `gcd_of(2, 4) = 2` does not; `gcd_of(2, 5) = 1` counts. Count is 6.
- `i = 3`: `gcd_of(3, 4) = 1` and `gcd_of(3, 5) = 1`. Count is 8.
- `i = 4`: `gcd_of(4, 5) = 1`. Count is **9**.
- `i = 5`: the inner loop is empty.

This is correct. How fast is it? There are about `n² / 2 = 2 · 10^6` pairs for `n = 2000`, and each `gcd_of` takes a handful of steps (at most about 15 for numbers this size). That is around `10^7` simple steps per camp. In C++ or Java that runs in well under a second. In Python, which does only a few million simple steps per second, three camps of `n = 2000` take many seconds. **The brute force is fine in one language and too slow in another.**

> **Note:** Know the rough speed of your language. C++ and Java do about `10^8` simple steps per second; Python does about `3 · 10^6`. The same idea can pass in one and fail in the other, so the limit `n ≤ 2000` does not promise that `n²` works everywhere.

A wrong turn worth seeing: a common first version runs both loops over `1..n` and only skips `i == j`.

```python
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if i != j and gcd_of(i, j) == 1:
            count += 1
```

For `n = 4` it prints 10, not 5. **But `(2, 3)` and `(3, 2)` are the same pair!** Every pair is counted twice. And if we drop the `i != j` check, `(1, 1)` sneaks in as well. **Lesson: in a pair-counting problem, decide first what one pair is, then make the loops match it. `j` starting at `i + 1` is the usual way to count each unordered pair once.**

### Optimal

Let's use the observation about groups. Fix the bigger number `j`. Its partners are the numbers `i` with `1 ≤ i < j` and `gcdOf(i, j) = 1`.

Now look at the previous problem: `countCoprime(j)` counts the numbers `x` with `1 ≤ x ≤ j` and `gcdOf(x, j) = 1`. That range includes `x = j`. But `gcdOf(j, j) = j`, and for `j ≥ 2` that is not 1, so `x = j` is never counted. **So for `j ≥ 2`, the partners of `j` are counted exactly by `countCoprime(j)`.**

For `j = 1` it is different: `countCoprime(1) = 1`, and the one number it counts is `x = 1` itself, which is the fake pair `(1, 1)`. Player 1 has no smaller partner. So we start at `j = 2`.

This gives us the whole answer as a sum, written as an equation:

```text
countPairs(n) = countCoprime(2) + countCoprime(3) + ... + countCoprime(n)
```

Let's run it on `n = 5`, starting from `j = 2`:

- `j = 2`: `countCoprime(2) = 1` (the partner `1`). Total is 1.
- `j = 3`: `countCoprime(3) = 2` (`1` and `2`). Total is 3.
- `j = 4`: `countCoprime(4) = 2` (`1` and `3`). Total is 5.
- `j = 5`: `countCoprime(5) = 4` (`1, 2, 3, 4`). Total is **9**.

It matches the brute force. And look at the totals along the way: `1, 3, 5, 9` are exactly the answers for `n = 2, 3, 4, 5`. The sum builds the answer one player at a time, just as our observation said.

How does `countCoprime(j)` work inside? It is the same function as before: start with `result = j`, and for each distinct prime `p` of `j` do `result = result / p * (p - 1)`. The primes come from a loop `p * p <= m` that divides each prime out of `m`, and a leftover `m > 1` is one more prime. For `j = 4`: `p = 2` divides, `result = 4 / 2 · 1 = 2`, `m` goes `2, 1`, and there is no leftover, so `countCoprime(4) = 2`.

Let's also run it on `j = 6`, because `6` has two different primes and one of them is left over:

- `m = 6`, `result = 6`.
- `p = 2`: `4 <= 6` and `6 % 2 = 0`. Use 2: `result = 6 / 2 · 1 = 3`. Divide out the 2: `m = 3`.
- `p = 3`: `9 <= 3`? No. The loop ends with `m = 3`.
- `m = 3 > 1` is a leftover prime: `result = 3 / 3 · 2 = 2`.

So `countCoprime(6) = 2`, which matches the two new pairs `(1, 6)` and `(5, 6)` from our examples. The function we wrote for a single number already knows how many partners each player brings.

How fast is it now? `countCoprime(j)` takes at most about `√j` steps, and `√2000` is about 45. Over all `j` up to 2000 that is at most `2000 · 45 = 90000` steps, and in practice fewer, because `m` shrinks fast for most numbers. That is over a hundred times less than the brute force, and Python handles three camps easily.

> **Note:** We did not write a new loop for coprime numbers. We **reused** the function from the previous problem. When a new problem looks hard, ask: "Can I split it into pieces I have already solved?"

Before we join the two functions, let's test each one alone, the way the lesson suggests. Put a few calls in `main` with answers we know by hand: `countCoprime(1) = 1`, `countCoprime(4) = 2`, `countCoprime(6) = 2` and `countCoprime(7) = 6`. Then `countPairs(1) = 0`, `countPairs(4) = 5` and `countPairs(5) = 9`. Even better, run the brute force and the new code side by side for every `n` from 1 to 100 and check that they always agree. The brute force is too slow for the real limits, but it is a perfect **checker** for small inputs, because it follows the definition word by word.

> **Note:** A slow but obviously correct solution is not wasted work. Keep it, and use it to test the fast one on many small inputs. Comparing two solutions finds bugs that a few hand-picked examples miss.

Let's recap what we found:

1. Group every pair by its bigger number `j`.
2. For `j ≥ 2`, the group of `j` has exactly `countCoprime(j)` pairs.
3. Add them up for `j = 2` to `n`. Starting at `j = 1` would add the fake pair `(1, 1)`.

```python
def count_pairs(n):
    total = 0
    for j in range(2, n + 1):
        part = count_coprime(j)
        total += part
    return total
```

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop in `countPairs` start at `j = 2`? Yes, so `(1, 1)` is never counted and `n = 1` gives 0.
- Does it go up to `j <= n`, with `=`? Yes, so the pairs that use player `n` are counted.
- Is `countCoprime` the full version, with the leftover prime? Yes; without it, every prime `j` would add `j` instead of `j − 1`.
- Is `total` a 64-bit integer? Yes, `long long` / `long`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each player `j`, how many smaller partners it brings, and the running total.

[[visual:friendly-pairs-dry-run]]

### What is the time complexity?

`countCoprime(j)` is `O(√j)`, and `countPairs(n)` calls it for `j = 2` to `n`. The sum of `√j` for `j` up to `n` is about `(2 / 3) · n · √n`, so the time complexity is `O(n √n)` per camp: about `6 · 10^4` steps for `n = 2000`. The brute force is `O(n² log n)`.

### What is the space complexity?

`O(1)` extra: a few variables. We keep the output text, which is `O(t)` characters.

### Interesting observations

- **Fix one element of the pair.** Grouping pairs by the bigger number turned a question about pairs into `n` questions about single numbers. This trick works for many counting problems.
- The answer grows by `countCoprime(n)` each time a player joins. So if you need the answers for many `n`, you can compute them all in one pass.
- About 61% of all pairs are friendly: for `n = 2000` the answer is `1216587` out of `1999000` pairs. That share gets closer to `6 / π² ≈ 0.608` as `n` grows, a famous result about random pairs of numbers.
- When a prime `n` joins, the answer jumps by `n − 1`, the most it can. When a number with many small primes joins, like `210 = 2 · 3 · 5 · 7`, it brings only `48` partners.
- The brute force was not wrong, only slow in Python. Choosing an idea depends on the limits **and** on the language.

### Common mistakes

- Counting ordered pairs. Both loops over `1..n` count `(2, 3)` and `(3, 2)`, and the answer doubles.
- Counting `i ≤ j`, or starting the sum at `j = 1`. The fake pair `(1, 1)` adds 1 to every answer, so `n = 1` prints 1 instead of 0.
- Stopping the outer loop at `j < n`. No pair that uses player `n` is counted.
- Forgetting the leftover prime in `countCoprime`. Then every prime `j` adds `j` instead of `j − 1`.

### Edge cases our tests check

`n = 1`, `2` and `3`; primes (`7`, `17`, `31`, `97`, `1997`, `1999`); powers of 2 (`8`, `16`, `32`, `128`); products of small primes (`30`, `210`); and three camps of `n = 2000`, the largest input, where a Python double loop is too slow.

### Interview follow-ups

- "What if the order mattered?" Count `(i, j)` and `(j, i)` separately: the answer is `2 · countPairs(n)`. If `i = j` is also allowed, add 1 for `(1, 1)`.
- "What if `n` were `10^6`?" Then `n √n = 10^9` is too slow. A sieve (a later chapter) can compute `countCoprime(j)` for every `j` up to `n` together, in about `n log log n` steps.
- "Count the pairs with `gcdOf(i, j) = d`." Divide both numbers by `d`: the answer is `countPairs(n / d)`.

**Reflection links a new idea to an old one: a pair question became a sum of single-number questions, and each single-number question was already solved by `countCoprime`.**
