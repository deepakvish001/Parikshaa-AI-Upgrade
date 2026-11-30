## Problem

**Two square plots have sides `a` and `b`, each up to `10^9`. Every tile is `1` by `1`. For each pair, print the total tiles `a × a + b × b`, using a function `square(x)` that returns a 64-bit value.**

```text
Input       Output
3           25
3 4         2
1 1         725
10 25
```

In pair 1 the plots need `3 × 3 = 9` and `4 × 4 = 16` tiles, so `25` in total. In pair 2 each plot needs `1` tile. In pair 3 it is `100 + 625 = 725`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the size of the numbers before you write code. The answer decides the data type, and a wrong data type gives a wrong answer with no error message.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, one per line.
- Each pair has **two sides**, `a` and `b`. Both are positive.
- For each pair we print **one number: the total tiles**, which is `a × a + b × b`.
- The problem asks for a function `square(x)` that **returns a 64-bit value**. The word "64-bit" is the real lesson here.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long square(long long x) {
    // return the tiles on a square plot with side x
}
```

We don't know the body yet, but it is not hard to guess. The interesting part is the type: what goes in (`long long`) and what comes out (`long long`).

### Questions about the sides

- Can a side be zero or negative? **No**. Every side is at least `1`.
- How big can a side be? **Up to 10^9.** A side alone fits in a 32-bit `int`, which stops at `2147483647`.
- How big can one square be? **Up to 10^18.** That does **not** fit in an `int`. It fits in a 64-bit `long long`, which goes up to about `9.2·10^18`.
- How big can the total be? **Up to 2·10^18.** It still fits in `long long`.

> **Note:** A 32-bit `int` holds `x × x` only while `x ≤ 46340`, because `46340 × 46340 = 2147395600` and `46341 × 46341 = 2147488281` is too big. A side of `50000` is already past it.

### Questions about the output

- One number per line, in the same order as the pairs.
- Can the answer be zero? **No**. Both sides are at least `1`, so the smallest answer is `2`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 4   ->  25
```

**Why this example?** It is the simplest case with two different sides. We can draw it on paper and count the tiles.

```text
50000 1   ->  2500000001
```

**Why this example?** The side `50000` fits in an `int`, but its square `2500000000` does not. This is where a 32-bit solution breaks first.

```text
1000000000 1000000000   ->  2000000000000000000
```

**Why this example?** This is the biggest answer allowed. If our types survive this one, they survive every test.

For our hand run we will use the first sample: `3 4`, `1 1`, `10 25`. The numbers are small, so we can check every step in our head.

Some observations:

- A square plot with side `x` has `x` rows, and each row has `x` tiles. So it has `x × x` tiles.
- The two plots are separate. We find each one's tiles, then add.
- **The order does not matter**: `3 4` and `4 3` need the same tiles.
- The arithmetic is easy. The danger is only the **size** of the result.

### Brute force

The most direct idea is to count like a person laying tiles: go row by row and add `x` tiles for each of the `x` rows.

```python
def square(x):
    tiles = 0
    for row in range(x):
        tiles += x
    return tiles
```

This is correct. But for a side of `10^9` the loop runs a billion times for just one plot. With `2·10^4` pairs it would never finish. Multiplication does the same counting in one step.

### Optimal

So `square` is one line:

```python
def square(x):
    return x * x
```

In Python that is all, because Python integers grow as big as needed. In C++ and Java the type is the whole story. **The value must be 64-bit before the multiplication happens, not after.** Look at these two C++ lines:

```cpp
long long square(int x) { return x * x; }        // wrong: int * int, then widened
long long square(long long x) { return x * x; }  // right: long long * long long
```

In the first line `x * x` is an `int` times an `int`, so the machine does it in 32 bits. It overflows, and only then the broken result is turned into a `long long`. In the second line the parameter is already 64-bit, so the product is 64-bit.

Let's run the right version by hand on the first sample, starting from pair index 0:

- Pair `3 4`: `square(3) = 9`, `square(4) = 16`, total `9 + 16 = 25`. Print `25`.
- Pair `1 1`: `square(1) = 1`, `square(1) = 1`, total `2`. Print `2`.
- Pair `10 25`: `square(10) = 100`, `square(25) = 625`, total `725`. Print `725`.

> **Note:** `main` calls `square` twice for every pair, once with `a` and once with `b`. One small function, reused, keeps the code short. If the rule for one plot ever changes, we change it in one place.

A wrong turn worth seeing: many beginners write `x ^ 2` for "x squared". In C++, Java, Python and JavaScript, `^` is **bitwise XOR**, not a power. So `3 ^ 2` is `1`, and the sample `3 4` prints `7` instead of `25`. **Lesson: to square a number, multiply it by itself. Never trust `^` as a power sign in code.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the **parameter** of `square` 64-bit, not only its return type? Yes: `long long x` in C++, `long x` in Java.
- Do we read `a` and `b` into 64-bit variables? Yes.
- Is the sum stored in a 64-bit variable too? Yes: `total` is `long long` / `long`.
- In JavaScript, do we use `BigInt`? Yes. A plain number keeps only about 15 or 16 digits exactly, and our answer can have 19.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the size.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each call to `square`, what comes back, and the total that is printed.

[[visual:square-tiles-dry-run]]

### What is the time complexity?

`square` does one multiplication, so it is `O(1)`. Each pair calls it twice, so the time complexity is `O(t)` overall. The row-by-row brute force would be `O(a + b)` per pair, up to `2·10^9` steps.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- The return type alone does not protect you. The **inputs** of the multiplication decide how many bits it uses.
- Python hides overflow completely. That is nice, but it means a Python solution that passes says nothing about the same idea in C++.
- `46340` is a number worth remembering: it is the biggest side whose square fits in an `int`.

### Common mistakes

- Using `int` for the sides or the result. It fails for any side above `46340`.
- Making only the return type `long long` but keeping an `int` parameter. The product overflows before it is widened.
- Writing `x ^ 2`. That is XOR, not a square.
- Adding two `int` squares: even `46340` and `46340` give a sum of `4294791200`, too big for an `int`.

### Edge cases our tests check

Sides `46340` and `46341` (the last square that fits in an `int` and the first that does not), side `65536` (whose square wraps to exactly `0` in 32 bits), two sides of `10^9` (the biggest answer), sides of `1`, the same pair in both orders, and 20,000 pairs of big sides.

### Interview follow-ups

- "What if the side could be up to `10^10`?" Then `x × x` is up to `10^20`, which is more than `long long` holds. You would need `__int128` in C++, `BigInteger` in Java, or Python.
- "Write `cube(x)`." Ask the size question again: with `x` up to `10^9`, a cube is `10^27`, so 64 bits are not enough.

**Reflection links a new idea to an old one: the overflow you met in stage S1 now lives inside a function, and the parameter type of the function decides whether it happens.**
