## Problem

**A recipe uses `a` cups of rice to `b` cups of dal. Print the same ratio in lowest terms, as `p:q`. Write `gcdOf(a, b)` and divide both sides by it.**

```text
Input          Output
4              3:2
6 4            2:3
10 15          1:1
7 7            5:3
5 3
```

`6:4` and `3:2` are the same ratio: both sides were divided by `2`. `10:15` becomes `2:3` after dividing by `5`. `7:7` is `1:1`. `5:3` is already in lowest terms, so it stays.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type and the edge cases, and asking shows that you think about the whole input, not only the happy path.

Let's break the statement into its **key parts**:

- We get `t` **recipes**, one per line, each with two numbers `a` and `b`.
- "Lowest terms" means **no number bigger than 1 divides both sides**.
- The ratio must stay **the same**. So whatever we divide one side by, we must divide the other side by the same number.
- We print **`p:q`**, with a colon and no spaces, rice first.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long gcdOf(long long a, long long b) {
    // Euclid: return the gcd of a and b
}

// for each recipe: g = gcdOf(a, b), then print a / g, ":", b / g
```

We don't know the body of `gcdOf` yet. But we know it takes two numbers and gives back one, and that the main loop only divides and prints.

### Questions about the numbers

- Can `a` or `b` be 0? **No**. Both are at least 1, so we never divide by 0.
- How big? **Up to 10^12.** That does not fit in `int`, so we use `long long` (C++) and `long` (Java).
- Can `a` and `b` be equal? **Yes**. Then the answer is `1:1`.
- Can `a` be smaller than `b`? **Yes**, and we must keep the order: `10 15` prints `2:3`, not `3:2`.

> **Note:** "Is the order fixed?" sounds too simple to ask. But if you swap the sides to make `a` the bigger one, you print the wrong recipe. Small questions protect you from small slips.

### Questions about the output

- One line per recipe, in the input order.
- If the ratio is already in lowest terms, we print it unchanged.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
6 4    ->  3:2
```

**Why this example?** It is the simplest case that needs work: one common factor, `2`.

```text
5 3    ->  5:3
```

**Why this example?** Nothing to cancel. A good solution must leave such a ratio alone, and the gcd here is `1`.

```text
14 21  ->  2:3
```

**Why this example?** The common factor is `7`. At school we often cancel by 2, 3 and 5 only. This example shows that any factor can be shared, so we need a method that finds **all** of it at once.

```text
84 36  ->  7:3
```

**Why this example?** The common part `12 = 2 × 2 × 3` is made of several factors. We will use this one for the hand run, because Euclid takes two real steps on it.

Some observations:

- If `d` divides both `a` and `b`, then `a/d : b/d` is the same ratio.
- To reach lowest terms in **one** step, we divide by the **largest** such `d`. That is the gcd.
- After dividing by the gcd, the two sides share no factor. If they still shared some `e > 1`, then `g × e` would divide both, and the gcd would be bigger than `g`.

### Brute force

Find the biggest number that divides both sides by testing candidates. Every common divisor divides `a`, so we walk the divisor pairs of `a` (the pair idea from the lesson) and keep the biggest one that also divides `b`.

```python
best = 1
i = 1
while i * i <= a:
    if a % i == 0:
        for d in (i, a // i):
            if d > best and b % d == 0:
                best = d
    i += 1
```

This is correct. But for `a` near 10^12 the walk takes 10^6 steps for **one** recipe, and we have up to 2·10^4 recipes: about 2·10^10 steps in total. Far too slow.

### Optimal

Here is the key insight: **the number we need is exactly `gcd(a, b)`, and Euclid finds it in a few dozen steps.** Then we divide both sides by it.

```python
def gcd_of(a, b):
    while b != 0:
        r = a % b
        a = b
        b = r
    return a

g = gcd_of(a, b)
p = a // g
q = b // g
```

Let's run it by hand on `84 36`, step by step:

- `gcd_of(84, 36)`: `84 % 36 = 12`, so the pair becomes (36, 12).
- `36 % 12 = 0`, so the pair becomes (12, 0). `b` is 0, so we return `12`.
- `p = 84 // 12 = 7` and `q = 36 // 12 = 3`. We print `7:3`.

Check: `7` and `3` share no factor, and `7 × 12 = 84`, `3 × 12 = 36`. The ratio did not change.

> **Note:** Inside `gcd_of`, `a` and `b` change. But they are the function's own copies. In `main`, our `a` and `b` are still `84` and `36` when we divide. A function gets values, not the variables themselves.

A wrong turn worth seeing: a common first try is "divide both sides by the smaller number". For `12 4` it works: `3:1`. But for `6 4` it gives `6 / 4 = 1` and `4 / 4 = 1`, so `1:1`, which is a different recipe. Integer division threw away the remainder. **Lesson: divide only by a number that divides both sides exactly. The gcd is the biggest such number.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we divide **both** `a` and `b` by `g`? Yes, `p = a / g` and `q = b / g`.
- Is `g` at least 1? Yes, because `a` and `b` are at least 1. No division by 0.
- Are `a`, `b`, `g`, `p`, `q` 64-bit? Yes.
- Do we print a colon with no spaces? Yes: `p:q`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, recipe by recipe: the gcd, then the printed ratio.

[[visual:ratio-dry-run]]

### What is the time complexity?

Euclid takes fewer than 100 steps even for numbers near 10^18 (the numbers shrink at least by half every two steps). So one recipe is `O(log M)`, where `M` is the bigger value, and the time complexity is `O(t log M)` overall.

### What is the space complexity?

`O(1)` extra for the logic, plus the output text we build.

### Interesting observations

- The gcd is the **one** number that brings a ratio to lowest terms in a single division. Any smaller common factor leaves work undone.
- `gcdOf(a, b)` does not care about the order of `a` and `b`. Our printing does.
- Fractions work the same way: `84/36` in lowest terms is `7/3`.

### Common mistakes

- Dividing only one side. The ratio changes.
- Dividing by the smaller number. Integer division gives a wrong ratio when it does not divide both.
- Cancelling only 2, 3 and 5 by hand-style rules. A shared 7 or 101 is missed.
- Using `int`. Values up to 10^12 overflow.

### Edge cases our tests check

Equal sides, a ratio already in lowest terms, one side dividing the other, the order `a < b`, shared factors like 7, 11 and 1000003, sides of 1 and 10^12, and 2·10^4 recipes.

### Interview follow-ups

- "Two recipes, `a:b` and `c:d`. Are they the same?" Bring both to lowest terms and compare, or check `a × d = b × c` (watch for overflow).
- "Three items, rice, dal and ghee?" Divide all three by `gcd(gcd(a, b), c)`.

**Reflection links a new idea to an old one: lowest terms, a school topic, is just one call to `gcdOf` and two divisions.**
