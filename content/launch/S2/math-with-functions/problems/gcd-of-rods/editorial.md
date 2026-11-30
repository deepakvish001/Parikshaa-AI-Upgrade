## Problem

**A carpenter has `n` rods. He cuts every rod into pieces of one same length, with nothing left over, and wants the pieces as long as possible. Print that length. Write `gcdOf(a, b)` and keep a running gcd while you read the rods.**

```text
Input              Output
5                  3
84 36 60 90 45
```

`3` divides 84, 36, 60, 90 and 45. No bigger length divides all five: `6` divides the first four rods, but not `45`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type and the edge cases, and asking shows that you think about the whole input, not only the happy path.

Let's break the statement into its **key parts**:

- We get **`n` rods**, all on one line.
- Every rod is cut into pieces of the **same length** `L`, and **nothing is left over**. So `L` must **divide** every length.
- We want the **largest** such `L`. "The largest number that divides all of them" is exactly the **gcd** of all the lengths.
- We print **one number**, not the number of pieces.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: return the gcd of a and b
}

int main() {
    // read n, then each length, and keep g = the gcd of the rods read so far
}
```

We don't know the body yet. But we know what goes in, what comes out, and that one small function does the math.

### Questions about the rods

- Can there be only one rod? **Yes**. Then the answer is its own length.
- Can a length be 1? **Yes**. Then the answer is 1.
- How long can a rod be? **Up to 10^12.** That is far beyond `int`, so every length and the running gcd use `long long` (C++) or `long` (Java).
- Can two rods have the same length? **Yes**.
- Do we need to keep all the lengths? **No**. This answer changes the plan, as we will see.

> **Note:** "Do I need to store everything?" is a great question. Some answers can be folded in one value at a time, like a running sum. Then you need no array at all.

### Questions about the output

- One number. It is always at least 1, because 1 divides everything.
- It is never bigger than the shortest rod, because a piece cannot be longer than the rod it comes from.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 18      ->  6
```

**Why this example?** It is the simplest case: two rods, and the answer is just `gcdOf(12, 18)` from the lesson.

```text
6 10 15    ->  1
```

**Why this example?** Every pair shares a factor: 6 and 10 share 2, 10 and 15 share 5, 6 and 15 share 3. But no number bigger than 1 divides all three. So checking pairs is not enough; the answer must see **every** rod.

```text
84 36 60 90 45  ->  3
```

**Why this example?** The answer shrinks step by step, and the **last rod changes it**: before `45` the gcd is `6`. A loop that stops one rod early prints `6`. We will use this example for the hand run.

Some observations:

- The answer divides every rod, so it is at most the shortest rod.
- **`gcd(a, b, c) = gcd(gcd(a, b), c)`.** A number divides `a`, `b` and `c` exactly when it divides `gcd(a, b)` and `c`. This is the same trick as `maxOfThree` built from `maxOfTwo`.
- From the lesson: `gcdOf(0, x) = x`.

### Brute force

Every good length divides the first rod. So we can list the divisors of the first rod with the pair walk from the lesson, test each one against all the rods, and keep the biggest that works.

```python
best = 1
i = 1
while i * i <= first:
    if first % i == 0:
        for d in (i, first // i):
            if d > best and all(r % d == 0 for r in rods):
                best = d
    i += 1
```

This is correct, but it has two costs. It must **store all the rods** to test them again and again, and for a first rod near 10^12 the pair walk alone is 10^6 steps, with up to thousands of divisors to test against 5·10^4 rods. An even simpler idea, trying every length from the shortest rod down to 1, could need 10^12 steps.

### Optimal

Here is the key insight: **the gcd of many numbers can be built two at a time.** Keep one variable `g`: the gcd of the rods read so far. When a new rod comes, `g = gcdOf(g, length)`. When the loop ends, `g` is the gcd of all the rods.

What should `g` be before the first rod? We need a start that does not change the first answer. From the lesson, `gcdOf(0, x) = x`, so **`g = 0`** works: after the first rod, `g` is that rod's length. Starting from the first rod itself is also correct.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a

g = 0
for k in range(n):
    g = gcd_of(g, length)
```

Let's run it by hand on `84 36 60 90 45`, starting from index 0:

- Rod 0 is `84`: `gcd_of(0, 84)`. `0 % 84 = 0`, so we go to (84, 0) and return `84`. Now `g = 84`.
- Rod 1 is `36`: `84 % 36 = 12`, then (36, 12), then `36 % 12 = 0`, so `g = 12`.
- Rod 2 is `60`: `12 % 60 = 12`, so we go to (60, 12), then `60 % 12 = 0`, so `g = 12`.
- Rod 3 is `90`: `12 % 90 = 12`, then (90, 12), `90 % 12 = 6`, then (12, 6), `12 % 6 = 0`, so `g = 6`.
- Rod 4 is `45`: `6 % 45 = 6`, then (45, 6), `45 % 6 = 3`, then (6, 3), `6 % 3 = 0`, so `g = 3`.

> **Note:** Look at rod 2. We called `gcd_of(12, 60)` with the smaller number first, and Euclid fixed it alone: `12 % 60 = 12`, so the first step just swaps the two. You never need to sort `a` and `b` first.

A wrong turn worth seeing: many people start `g = 1`, the way a product starts at 1. But `gcdOf(1, x)` is always 1, so the program prints 1 for every input. **Lesson: the start value must not change the answer. For a sum it is 0, for a product it is 1, and for a gcd it is 0 (or the first value).**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are every length and `g` 64-bit? Yes: `long long` in C++, `long` in Java.
- Does the loop read **all** `n` rods, the last one too? Yes, it runs `n` times.
- Does `gcdOf` return `a` when `b` becomes 0? Yes.
- What if `n = 1`? `g = gcdOf(0, length) = length`. Correct.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, rod by rod: how `g` shrinks, and what is printed.

[[visual:rods-gcd-dry-run]]

### What is the time complexity?

Each `gcdOf` call is Euclid, and the lesson told us it takes fewer than 100 steps even for numbers near 10^18. So the time complexity is `O(n log M)`, where `M` is the longest rod. In practice it is close to `O(n)`: once `g` is small, every call ends in a few steps.

### What is the space complexity?

`O(1)` extra. We read one rod, fold it into `g`, and forget it. No array.

### Interesting observations

- A running gcd works exactly like a running sum or a running maximum: one variable, one update per value.
- The gcd can only go down or stay the same as more rods come in. Once it reaches 1, it stays 1.
- Order does not matter: `gcd(gcd(a, b), c)` is the same as `gcd(a, gcd(b, c))`.

### Common mistakes

- Starting `g` at 1. The answer is always 1.
- Starting `g` at the first rod and then looping one rod too few, so the last rod is never used.
- Keeping lengths in `int`. A rod of 10^12 does not fit.
- Naming the C++ function `gcd`. Our `gcdOf` never clashes with `std::gcd`.

### Edge cases our tests check

One rod, rods of length 1, all rods equal, a last rod that lowers the answer, pairs that share factors while the whole set does not, rods of 10^12, and 5·10^4 rods on one line.

### Interview follow-ups

- "How many pieces will he get?" Add `length / g` for every rod. You need a second pass, or you store the total length and divide it by `g` at the end.
- "What if he wants the shortest length that every rod length divides?" That is the lcm, built the same way with `lcmOf`, but watch for overflow.

**Reflection links a new idea to an old one: a running gcd is just `gcdOf` called again and again, the same way a running maximum is `maxOfTwo` called again and again.**
