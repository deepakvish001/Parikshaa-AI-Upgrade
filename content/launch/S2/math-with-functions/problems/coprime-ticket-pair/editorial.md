## Problem

**Two ticket numbers `a` and `b` are a friendly pair when no number bigger than 1 divides both of them, that is, when `gcdOf(a, b) == 1`. For each pair, print `YES` or `NO`. The numbers go up to 10^12.**

```text
Input          Output
3              NO
84 36          YES
17 5           YES
1 1
```

84 and 36 are both divisible by 12, so they are not friendly. 17 and 5 share only 1. And 1 shares only 1 with every number, even with itself.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Friendly pair" is a story word. Ask what it means in math, and you find the tool you need.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, two numbers per line.
- A pair is friendly when **no number bigger than 1 divides both**. The biggest number that divides both is the **gcd**, so friendly means **gcd = 1**. Such numbers are called **coprime**.
- We print **`YES` or `NO`**, in capital letters, one line per pair.
- The problem asks for **one function**: `gcdOf(a, b)`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // return the greatest common divisor of a and b
}
```

Then the answer for one pair is just `gcdOf(a, b) == 1 ? "YES" : "NO"`.

### Questions about the numbers

- Can a number be 1? **Yes**. gcd(1, x) = 1 for every `x`, so the answer is `YES`.
- Can the two numbers be equal? **Yes**. gcd(a, a) = a, so it is `YES` only for 1 1.
- Can one number divide the other? **Yes**, for example 5 and 100. Then the gcd is the smaller one.
- How big can they be? **Up to 10^12.** That does not fit in a 32-bit `int`, so we use `long long` (C++) and `long` (Java).
- Can a number be 0? **No**. Every ticket number is at least 1.

> **Note:** 10^12 is the line that rules out the simple loop. Trying every `d` up to the smaller number could take 10^12 steps for one pair.

### Questions about the output

- `YES` or `NO`, exactly in capitals.
- Up to 10^4 lines, so we build the output and print it once.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
17 5     ->  YES   (gcd 1)
```

**Why this example?** Two primes. It is the simplest friendly pair, and Euclid takes three short steps on it.

```text
84 36    ->  NO    (gcd 12)
```

**Why this example?** It is the lesson's example: the common factor 12 is not obvious, but Euclid finds it in two steps.

```text
4 6      ->  NO    (gcd 2)
```

**Why this example?** Neither number divides the other, yet they share the factor 2. It catches a common wrong idea, as we will see.

We will use 17 5 for our hand run, because it reaches the gcd 1 and shows every step.

Some observations:

- The answer depends only on `gcdOf(a, b)`.
- The order of `a` and `b` does not matter: gcd(a, b) = gcd(b, a).
- If both numbers are even, the answer is surely `NO`. But odd numbers can share a factor too, like 9 and 15.

### Brute force

The most direct idea: try every `d` from 2 up to the smaller number, and stop at the first `d` that divides both.

```python
def is_friendly(a, b):
    for d in range(2, min(a, b) + 1):
        if a % d == 0 and b % d == 0:
            return False
    return True
```

This is correct. When the numbers share a small factor, it stops early. But for two friendly numbers near 10^12, like 1000000000000 and 999999999999, it runs about 10^12 times. Far too slow.

### Optimal

Here is the key insight from the lesson: **Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.** Any number that divides both `a` and `b` also divides `a % b`, so the pair `(b, a % b)` has the same common divisors. Each step makes the numbers smaller, and when the second one is 0, the first one is the gcd.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a
```

Let's run it by hand on 17 5, starting from the first step:

- `a = 17, b = 5`: `r = 17 % 5 = 2`, so the pair becomes (5, 2).
- `a = 5, b = 2`: `r = 5 % 2 = 1`, so the pair becomes (2, 1).
- `a = 2, b = 1`: `r = 2 % 1 = 0`, so the pair becomes (1, 0).
- `b = 0`, so the loop stops and the gcd is 1. We print `YES`.

> **Note:** If `a < b` at the start, the first step just swaps them: 5 % 17 = 5, so (5, 17) becomes (17, 5). No special case needed.

A wrong turn worth seeing: a common first try says "friendly means neither number divides the other". It gets 3 9 right (`NO`) and 17 5 right (`YES`). But 4 6 shares 2 and neither divides the other, so it prints a wrong `YES`. And 1 1 divides itself, so it prints a wrong `NO`. **Lesson: turn the story word into an exact math rule before you code. "Share no factor" is the gcd, not divisibility.**

Euclid is fast: the numbers at least halve every two steps, so even for 10^12 the loop runs fewer than 100 times.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `a`, `b` and `r` 64-bit? Yes: `long long` in C++, `long` in Java. 10^12 needs it.
- Does the loop stop? Yes: `b` gets smaller every step and reaches 0.
- Do we compare with 1, not with 0? Yes: `gcdOf(a, b) == 1`.
- Did we name the function `gcdOf`, not `gcd`? Yes. In C++, `gcd` can clash with `std::gcd`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each Euclid step, the gcd, and each answer.

[[visual:coprime-dry-run]]

### What is the time complexity?

Euclid runs `O(log min(a, b))` steps, fewer than 100 for 10^12. So the time complexity is `O(t·log(min(a, b)))` overall, at most about 10^6 steps for 10^4 pairs.

### What is the space complexity?

`O(1)` extra for the logic, and `O(t)` for the output text.

### Interesting observations

- Two neighbours like 99 and 100 are always coprime: a common divisor would also divide their difference, 1.
- The slowest pairs for Euclid are two neighbouring Fibonacci numbers, like 89 and 55. Even they need under 60 steps for 10^12.
- The same `gcdOf` gives `lcmOf(a, b) = a / gcdOf(a, b) * b`, which is the tool for the bus problems in this chapter.

### Common mistakes

- Checking "neither divides the other" instead of the gcd.
- Keeping the numbers in `int`. 10^12 does not fit, and Java crashes while reading it.
- Naming the C++ function `gcd`, which can call the library one by mistake.
- Comparing the gcd with 0 instead of 1.

### Edge cases our tests check

Pairs with 1, equal numbers, one number dividing the other, a common factor with no division, neighbours, two primes, the biggest values 10^12, the prime 999999999989, and Fibonacci pairs that make Euclid work hardest.

### Interview follow-ups

- "Are three numbers pairwise coprime?" Check `gcdOf` for each of the three pairs.
- "Can you write `gcdOf` with recursion?" `gcdOf(a, b) = b == 0 ? a : gcdOf(b, a % b)`.

**Reflection links a new idea to an old one: Euclid is just the `%` operator from the first chapter, used again and again until the remainder is 0.**
