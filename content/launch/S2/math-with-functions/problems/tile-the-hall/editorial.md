## Problem

**A hall floor is `a` by `b` centimetres. Find the side of the biggest square tile that covers it exactly, and how many such tiles are needed. Use a function `gcdOf(a, b)` built on Euclid's rule.**

```text
Input       Output
3           6 6
12 18       1 35
7 5         6 1
6 6
```

For 12 by 18, a 6 cm tile fits 2 times along one wall and 3 times along the other, so 6 tiles. For 7 by 5 nothing bigger than 1 cm divides both, so 35 small tiles. A 6 by 6 floor needs one big tile.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, turn the story into maths before you plan. "A square tile covers the floor exactly" becomes "the side divides both `a` and `b`". Once you say it that way, the problem is a known one.

Let's break the statement into its **key parts**:

- We get `t` **halls**, each with two sides `a` and `b`.
- The tile side `s` must **divide both** `a` and `b`. Otherwise a tile is cut at a wall.
- We want the **biggest** such `s`. That is the **gcd** of `a` and `b`.
- We print **two numbers**: the side, then the count of tiles.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // return the greatest common divisor of a and b
}
```

We don't know the body yet. But we know what goes in (two numbers), what comes out (one number), and that `main` will use it to find both answers.

### Questions about the sides

- Can a side be 1? **Yes**. Then the tile side is 1.
- Can `a` equal `b`? **Yes**. The floor is a square and one tile covers it.
- How big can a side be? **Up to 10^9.**
- Is `a` always the bigger one? **No**. The order is any.

### Questions about the output

- How big can the count be? **About 10^18**, for two big coprime sides. It does not fit in a 32-bit `int`, so the count must be `long long` (C++) or `long` (Java).
- One line per hall: side, a space, count.

> **Note:** "How big can the answer get?" is a question about the output, not the input. Here the inputs fit in `int`, but the count does not. Ask it every time you multiply.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 18  ->  6 6
```

**Why this example?** It is small enough to draw: a 12 by 18 grid cut into 6 cm squares, 2 rows of 3.

```text
7 5    ->  1 35
```

**Why this example?** The sides are **coprime**: their gcd is 1. The tile is as small as it can be, and the count is the full area.

```text
6 6    ->  6 1
```

**Why this example?** Both sides are equal. The answer is one tile, and it checks that our count does not come out as 0.

We will use 12 18 for our hand run. It has a gcd bigger than 1 and needs a few Euclid steps.

Some observations:

- The tile side is `gcd(a, b)`. Any common divisor works, and the biggest one gives the fewest tiles.
- Along the wall of length `a` there are `a / side` tiles; along `b` there are `b / side`. So **count = (a / side) · (b / side)**.
- The gcd is at most `min(a, b)`.

### Brute force

The most direct idea: try every side from `min(a, b)` down to 1, and stop at the first one that divides both.

```python
def gcd_of(a, b):
    d = min(a, b)
    while a % d != 0 or b % d != 0:
        d -= 1
    return d
```

This is correct, and it stops early when the gcd is big. But for two big coprime sides, like 1000000000 and 999999999, it tries almost a billion sides for one hall. With 20,000 halls, that is hopeless.

### Optimal

The lesson gave us a much faster tool: **Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.** Any number that divides `a` and `b` also divides `a % b`, so the pair `(a, b)` and the pair `(b, a % b)` have the same common divisors. Each step makes the numbers smaller, and when the second one is 0, the first one is the answer.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a
```

Let's run it by hand on 12 18, starting from the first step:

- `(12, 18)`: `12 % 18 = 12`, so the pair becomes `(18, 12)`. The first step just swaps them.
- `(18, 12)`: `18 % 12 = 6`, so the pair becomes `(12, 6)`.
- `(12, 6)`: `12 % 6 = 0`, so the pair becomes `(6, 0)`. The second number is 0, so the gcd is 6.
- Count: `(12 / 6) · (18 / 6) = 2 · 3 = 6`. We print `6 6`.

Euclid is fast: the numbers shrink at least by half every two steps, so for sides up to 10^9 the loop runs fewer than 50 times.

A wrong turn worth seeing: a natural way to write the count is "area of the floor divided by area of a tile", `a * b / (side * side)`. In maths it is right. In code with `int` sides, `a * b` is worked out in `int` first, even if the result goes into a `long`, and for `a = b = 100000` it already overflows. **Lesson: divide first, then multiply. `(a / side) * (b / side)` never makes a middle value bigger than the answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `gcdOf` stop when `b` becomes 0, and return `a`? Yes.
- Is the function called `gcdOf`, not `gcd`? Yes. In C++ with `using namespace std`, a function named `gcd` can clash with `std::gcd`.
- Is the count a `long long` / `long`, and do we divide before we multiply? Yes.
- Do we print the side first and the count second? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each Euclid step, and the line that is printed.

[[visual:tile-hall-dry-run]]

### What is the time complexity?

Euclid takes `O(log(min(a, b)))` steps for one hall, and the count is `O(1)`. So the time complexity is `O(t · log(min(a, b)))` overall, under a million steps for 20,000 halls.

### What is the space complexity?

`O(1)` extra. We keep a few numbers and the output text.

### Interesting observations

- The story was about tiles, but the maths was the gcd. Turning words into "divides both" is the real step.
- The brute force is fast when the gcd is big and slow when it is small. The worst case is coprime sides.
- Two neighbours like `n` and `n + 1` are always coprime, because any common divisor would also divide their difference, 1.

### Common mistakes

- Using `a * b / side` as the count. That divides the area by a length, not by the tile area.
- Computing `a * b` in `int`. It overflows for big halls even when the count is stored in a 64-bit variable.
- Trying every side down from `min(a, b)`. Correct but too slow for big coprime sides.
- Naming the C++ function `gcd`, which can pick the library one by mistake.

### Edge cases our tests check

Sides of 1, equal sides, one side dividing the other, neighbours like 999999999 and 1000000000 (the biggest count, 999999999000000000), big common factors, coprime sides near 10^9, and 20,000 halls in one test.

### Interview follow-ups

- "What if the tiles may be rectangles?" Then one tile of size `a` by `b` covers it. The square rule is what makes the gcd appear.
- "What if the hall has three side lengths, a box to fill with cubes?" The side is `gcd(gcd(a, b), c)`.

**Reflection links a new idea to an old one: the biggest tile is a gcd, and Euclid finds it by remainders, the same `%` you already know.**
