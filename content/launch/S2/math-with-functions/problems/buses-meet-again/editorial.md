## Problem

**Two buses leave the depot together, one every `a` minutes and one every `b` minutes. Print after how many minutes they next leave together: the lcm of `a` and `b`. Write `lcmOf(a, b)` as `a / gcdOf(a, b) * b`.**

```text
Input     Output
3         12
4 6       35
7 5       10
10 10
```

A bus every 4 minutes leaves at 4, 8, 12, ... and a bus every 6 minutes at 6, 12, ... so they meet at 12. 7 and 5 have no common divisor except 1, so they meet at 7 · 5 = 35. Two buses with the same gap always leave together, so the answer is 10.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, say the story back in maths before you plan. "They leave together after `m` minutes" means "`m` is a multiple of `a` and a multiple of `b`". The smallest such `m` is the lcm.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, each with two gaps `a` and `b`.
- Both buses leave together at minute 0. We want the **next** time, so the answer is **at least 1**, never 0.
- The answer must be a multiple of **both** gaps, and the **smallest** one.
- We print **one number** per pair.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: the greatest common divisor of a and b
}

long long lcmOf(long long a, long long b) {
    // the least common multiple of a and b, using gcdOf
}
```

We don't know the bodies yet. But we know that `lcmOf` will call `gcdOf`, the same way `maxOfThree` called `maxOfTwo` in the last chapter.

### Questions about the gaps

- Can a gap be 1? **Yes**. A bus every minute meets the other bus at its own gap.
- Can `a` equal `b`? **Yes**. Then the answer is `a`.
- How big can a gap be? **Up to 10^9.**
- Are the gaps coprime? **Sometimes**. Then the answer is the full product.

### Questions about the output

- How big can the answer be? **Close to 10^18**, for two big coprime gaps. It does not fit in `int`. We need `long long` (C++) or `long` (Java).
- One line per pair.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 6     ->  12
```

**Why this example?** It is the simplest pair where the answer is **not** the product. 4 · 6 = 24 is a common time, but 12 comes first.

```text
7 5     ->  35
```

**Why this example?** The gaps are coprime, so the answer is the product. A wrong idea can still pass this one, so it is not enough alone.

```text
1000000000 999999999  ->  999999999000000000
```

**Why this example?** It is the biggest answer the input allows. It checks our data types, not our logic.

We will use 4 6 for our hand run, because the gcd is bigger than 1 and the formula does real work.

Some observations:

- The answer is at most `a · b`, because `a · b` is always a common multiple.
- The answer is at least `max(a, b)`.
- The lesson gave us the link: **gcd(a, b) × lcm(a, b) = a × b.** So the lcm is `a × b / gcd`.

### Brute force

The most direct idea: list the times of the first bus, `a`, `2a`, `3a`, ... and stop at the first one that `b` divides.

```python
def lcm_of(a, b):
    m = a
    while m % b != 0:
        m += a
    return m
```

This is correct. But for two big coprime gaps the loop runs `b` times, about a billion for one pair. With 20,000 pairs, it is far too slow.

### Optimal

Use the link from the lesson. We already know how to get the gcd fast with Euclid, so the lcm is one line. The safe order is **divide first, then multiply**:

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    g = gcd_of(a, b)
    return a // g * b
```

`a / g` is always a whole number, because `g` divides `a`. And it is not bigger than `a`, so the middle value never grows past the final answer.

Let's run it by hand on 4 6, starting from the first call:

- `gcdOf(4, 6)`: the pair goes `(4, 6)`, `(6, 4)`, `(4, 2)`, `(2, 0)`. So `g = 2`.
- `4 / 2 = 2`, then `2 · 6 = 12`.
- `lcmOf` returns 12, and we print it.

> **Note:** With `a, b ≤ 10^9`, even `a * b` fits in `long long`, so `a * b / g` would also work here. But for slightly bigger inputs it overflows while the lcm still fits. "Divide first" costs nothing and is always safe, so make it a habit.

A wrong turn worth seeing: a first guess is "they meet after `a · b` minutes". It passes 7 5 and fails 4 6, where it prints 24. **Lesson: a common multiple is not always the least one. Test a pair that shares a divisor.**

A second wrong turn: the formula is right, but the variables are `int`. For 65536 and 65537 the lcm is 4295032832, past the `int` limit of 2147483647, and the answer wraps to a wrong number.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the C++ function named `lcmOf`, not `lcm`? Yes. With `using namespace std`, a call `lcm(a, b)` on two `int` values can pick the library's `std::lcm<int>`, which works in `int` and overflows.
- Do we divide before we multiply? Yes: `a / g * b`.
- Is every value `long long` / `long`? Yes, including the reads.
- One answer per line? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the gcd, the lcm and what is printed.

[[visual:buses-meet-dry-run]]

### What is the time complexity?

Euclid takes `O(log(min(a, b)))` steps, and the divide and multiply are `O(1)`. So the time complexity is `O(t · log(min(a, b)))`.

### What is the space complexity?

`O(1)` extra, plus the output text.

### Interesting observations

- One small function, `gcdOf`, now powers two problems: the tile problem and this one.
- For coprime gaps the lcm is the product, and the product is the biggest possible answer.
- Writing `a / g * b` instead of `a * b / g` changes nothing in maths, but a lot in a computer with fixed-size numbers.

### Common mistakes

- Printing `a * b`. It is a common time, but not the first one.
- Keeping the numbers in `int`. Every answer above 2147483647 comes out wrong.
- Naming the C++ functions `gcd` and `lcm`. The library versions can be chosen instead of yours.
- Multiplying first in a language with fixed-size numbers, when the inputs are bigger than here.

### Edge cases our tests check

A gap of 1, equal gaps, one gap dividing the other, coprime neighbours like 999999999 and 1000000000 (the biggest answer), answers just past the `int` limit, big common factors, and 20,000 pairs in one test.

### Interview follow-ups

- "Three buses?" Then it is `lcmOf(lcmOf(a, b), c)`, and you must check that it still fits.
- "Can you get the lcm without the gcd?" Yes, from the prime factors: take each prime with its bigger power. It is slower to code and to run.

**Reflection links a new idea to an old one: the lcm is not a new algorithm, it is the gcd you already have, used in the safe order.**
