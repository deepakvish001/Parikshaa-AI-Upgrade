## Problem

**For each pair `a b` (each from 1 to 10^9), print the gcd and the lcm on one line. Use `gcdOf(a, b)` with Euclid's rule and `lcmOf(a, b)` built from it. The lcm can be close to 10^18.**

```text
Input          Output
3              6 36
12 18          1 35
7 5            9 9
9 9
```

For `12 18`, the biggest number dividing both is 6, and the smallest number both divide is 36. `7` and `5` share nothing, so the gcd is 1 and the lcm is `7 × 5 = 35`. Equal numbers give the number itself twice.

## Understand The Problem

Let's not jump to code. Both tools are from the last chapter, so the real lesson here is to use them together and to **check them against each other**.

> **Note:** In an interview, when you produce two answers that are linked by a rule, say the rule and use it as a test. Here the rule is `gcd × lcm = a × b`. It catches many bugs for free.

Let's break the statement into its **key parts**:

- We get `t` **pairs**, two numbers per line.
- For each pair we print **two numbers**: the **gcd first**, then the **lcm**, with one space.
- The lcm must come from `gcdOf`: **divide first, then multiply**.
- We print **whole numbers only**. `36.0` is a wrong answer, even though the value is right.

Before any logic, let's write the shape of the code:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid's rule
}

long long lcmOf(long long a, long long b) {
    // a / gcdOf(a, b) * b
}

// in main: print gcdOf(a, b), " ", lcmOf(a, b)
```

`lcmOf` calls `gcdOf`. So if `gcdOf` is right and the order of operations is right, `lcmOf` is right too.

### Questions about the numbers

- Can `a` or `b` be 1? **Yes.** Then the gcd is 1 and the lcm is the other number.
- Can `a` and `b` be equal? **Yes.** Then both answers are `a`.
- Can one number divide the other? **Yes**, like `4 12`. Then the gcd is the small one and the lcm is the big one.
- How big are the numbers? **Up to 10^9.** Each fits in a 32-bit `int`.

### Questions about the answers

- How big can the gcd be? **At most `min(a, b)`**, so it fits in `int`.
- How big can the lcm be? **Close to 10^18.** For `1000000000 999999999` the gcd is 1, and the lcm is `999999999000000000`. That needs `long long` in C++, `long` in Java and `BigInt` in JavaScript.

> **Note:** The inputs fit in `int`, the gcd fits in `int`, and still one answer does not. Overflow hides in the values we compute, not in the values we read.

## Coming Up With The Solution

Let's look at a few examples.

```text
12 18  ->  6 36
```

**Why this example?** It is a normal pair that shares a factor. We can check both answers by hand: `12 = 6 × 2`, `18 = 6 × 3`, and `36 = 12 × 3 = 18 × 2`.

```text
7 5    ->  1 35
```

**Why this example?** The numbers share no factor, so the gcd is 1 and the lcm is the full product. This is the case where the lcm is as big as it can get.

```text
4 12   ->  4 12
```

**Why this example?** One number divides the other. The gcd is the smaller number and the lcm is the bigger one. A good method needs no special case for it.

We will hand run `12 18`. It is small and it has a real common factor.

Some observations:

- `gcd(a, b) ≤ min(a, b)` and `lcm(a, b) ≥ max(a, b)`.
- **`gcd × lcm = a × b`.** Why? Write both numbers as primes. For each prime, the gcd takes the **smaller** power and the lcm takes the **bigger** power. Smaller plus bigger is the sum of the two powers, which is exactly what `a × b` has.
- From that rule, `lcm = a × b / gcd`. And since the gcd divides `a`, we can also write `lcm = a / gcd × b`, which never builds the big product.

### Brute force

The most direct idea for the gcd: try every `d` from `min(a, b)` down to 1, and stop at the first one that divides both. For the lcm: try `max(a, b)`, then `2 × max`, and so on, until the other number divides it.

```python
d = min(a, b)
while a % d != 0 or b % d != 0:
    d -= 1
```

Both loops are correct, but for `1000000000 999999999` the gcd loop runs about 10^9 times and the lcm loop too. Far too slow. The school method (break both numbers into primes, take the smaller power for the gcd and the bigger for the lcm) is correct and fast enough for 10^9, and our checker uses it, but Euclid is shorter and faster.

### Optimal

**Euclid's rule**: `gcd(a, b) = gcd(b, a % b)`, and `gcd(a, 0) = a`.

```python
def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


def lcm_of(a, b):
    return a // gcd_of(a, b) * b
```

Let's hand run `12 18`, starting from the first loop round:

- `a = 12, b = 18`: `12 % 18 = 12`, so now `a = 18, b = 12`.
- `a = 18, b = 12`: `18 % 12 = 6`, so now `a = 12, b = 6`.
- `a = 12, b = 6`: `12 % 6 = 0`, so now `a = 6, b = 0`. `gcd_of` returns 6.
- `lcm_of(12, 18)`: `12 // 6 = 2`, and `2 * 18 = 36`.
- Check: `6 × 36 = 216` and `12 × 18 = 216`. They match. We print `6 36`.

A wrong turn worth seeing: in Python many people write `a * b / gcd`. The value is right, but `/` always gives a float, so the program prints `36.0`. For big pairs the float even loses digits: `999999999000000000` comes out as `9.99999999e+17`. **Lesson: in Python, `/` means float division. For whole numbers, use `//`.**

The C++ and Java version of the same trap is the type: `a * b` with `int` values overflows past 2147483647, even when the result goes into a `long long`. **Lesson: the type of a multiplication is decided by its parts, not by the variable that receives it. Divide first, and keep the parts 64-bit.**

> **Note:** Use the check `gcd × lcm = a × b` while you test. Print both sides for a few pairs. If they ever differ, one of your two functions is wrong.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `gcdOf` return `a` after the loop, not `b`? Yes: when the loop ends, `b` is always 0.
- Does `lcmOf` divide before it multiplies? Yes.
- Are the lcm and its parts 64-bit? Yes, in C++, Java and C; `BigInt` in JavaScript.
- Is the output `g l`, gcd first, with one space? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the order of operations and the types.

## Testing / Reflection

Let's watch the code on the first sample: the gcd, the lcm, and the line printed for each pair.

[[visual:gcd-lcm-dry-run]]

### What is the time complexity?

Euclid takes `O(log(min(a, b)))` rounds, at most about 45 for values up to 10^9. `lcmOf` calls it once more. So each pair is `O(log 10^9)`, and the time complexity is `O(t · log 10^9)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text.

### Interesting observations

- The two answers check each other: `gcd × lcm = a × b`.
- Two numbers with gcd 1 have the biggest lcm: their product.
- `lcmOf` has no loop of its own. It reuses `gcdOf`, so one correct tool gives two answers.

### Common mistakes

- Computing `a * b` in `int` before the division.
- Using `/` in Python and printing `36.0`.
- Returning `b` instead of `a` at the end of Euclid, which gives a gcd of 0 and a division by zero in `lcmOf`.
- Printing the lcm first, or with no space.

### Edge cases our tests check

Pairs with a 1, equal pairs, pairs where one divides the other, pairs with gcd 1 near 10^9 (lcm close to 10^18), pairs whose product passes `2^31` while the lcm is small, neighbour Fibonacci numbers, and 20,000 pairs in one input.

### Interview follow-ups

- "How would you find the gcd and lcm of `n` numbers?" Fold the list: `g = gcdOf(g, x)` and `l = lcmOf(l, x)` for each new `x`.
- "If you know `a`, `b` and the gcd, can you get the lcm with no loop?" Yes: `a / gcd × b`.

**Reflection links a new idea to an old one: when two answers are tied by a rule, the rule is a free test, and here it also gave us the formula for the second answer.**
