## Problem

**For each recurrence `T(n) = a · T(n / b) + n^d`, say who does most of the work in the recursion tree: the root (`a < b^d`), every level equally (`a = b^d`), or the leaves (`a > b^d`). The comparison must be exact, even when `b^d` has a thousand digits.**

```text
Input              Output
3                  EVEN
2 2 1              LEAVES
8 2 2              ROOT
3 4 1
```

Merge sort, `2 = 2^1`: every level does the same work. `8 > 2^2`: the leaves win. `3 < 4^1`: the root wins.

## Understand The Problem

Let's not jump to code. This problem has two halves. The first half is a piece of theory, the master theorem: why one comparison decides everything. The second half is a piece of careful arithmetic: how to make that comparison without overflow and without rounding. Most wrong answers come from the second half. The theory is short once you see the recursion tree; the arithmetic needs one small idea that is worth keeping for life.

> **Note:** In an interview, when you are asked for the complexity of a divide-and-conquer function, say three things: the recurrence, the values of `a`, `b` and `d`, and who wins. "T(n) = 2T(n/2) + n; a = 2, b = 2, d = 1; every level does n; so O(n log n)." This problem is exactly that third step.

Let's break the statement into its **key parts**:

- `a` is the number of **recursive calls** one call makes.
- `b` is how many times **smaller** each call's input is.
- `n^d` is the work one call does **outside** its recursive calls.
- We compare `a` with `b^d` and print one of three words.
- `a` and `b` go up to `10^18`, and `d` up to 60.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int compareWithPower(long long a, long long b, int d) {
    // return -1 if a < b^d, 0 if a == b^d, 1 if a > b^d
}
```

It returns the sign of `a - b^d`. The main program turns `-1, 0, 1` into `ROOT`, `EVEN`, `LEAVES`.

### Questions about the input

- Can `d` be 0? **Yes.** Then `n^d = 1`: constant work per call. `b^0 = 1`, so only `a = 1` is `EVEN`.
- Can `a` be 1? **Yes.** One call per level, like binary search: `T(n) = T(n/2) + 1` is `EVEN` with `d = 0`.
- How big can `b^d` get? With `b = 10^18` and `d = 60` it is `10^1080`. **No integer type holds it.**

### Questions about the output

- Do we print the bound itself, like `n log n`? **No**, only the word. The bound follows from the word: `ROOT` means `O(n^d)`, `EVEN` means `O(n^d log n)`, `LEAVES` means `O(n^(log_b a))`.
- Is "almost equal" good enough? **No.** `999999999999999999` against `10^18` must be `ROOT`, not `EVEN`.

### Questions about the method

- May we use `log`? **No.** Logarithms are rounded, and the three cases are separated by exact equality.
- May we use `pow` or `double`? **No.** A `double` keeps about 16 significant digits, and our numbers have 18.
- May we use big integers? In Python, yes, as a brute force. In C and C++, there are none. We want a method that works everywhere.

Let's restate the task in our own words: **find the sign of `a - b^d` exactly, using only numbers that fit in 64 bits.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

First, the theory, because it tells us that one comparison is really enough. Draw the recursion tree of `T(n) = a · T(n / b) + n^d`:

```text
level 0:  1 call   of size n          work  n^d
level 1:  a calls  of size n / b      work  a · (n / b)^d   = n^d · (a / b^d)
level 2:  a^2 calls of size n / b^2   work  a^2 · (n / b^2)^d = n^d · (a / b^d)^2
...
level i:  a^i calls of size n / b^i   work  n^d · (a / b^d)^i
```

Every level is the level above it times `r = a / b^d`. The total is a **geometric series** `n^d · (1 + r + r^2 + ...)` with about `log_b n` terms. A geometric series has only three stories:

- `r < 1`: the terms shrink, the first term dominates. The root wins: `O(n^d)`.
- `r = 1`: all terms are equal, `log_b n + 1` of them. `O(n^d log n)`.
- `r > 1`: the terms grow, the last term dominates. The last level has `a^(log_b n) = n^(log_b a)` leaves: `O(n^(log_b a))`.

Let's see the three stories with real numbers. Take `n = 8` and add up each level for three recurrences that only differ in `a`:

```text
                         level 0   level 1   level 2   level 3 (size 1)   total
T(n) = 2T(n/2) + n^2     64        2·16=32   4·4=16    8·1=8              120
T(n) = 4T(n/2) + n^2     64        4·16=64   16·4=64   64·1=64            256
T(n) = 8T(n/2) + n^2     64        8·16=128  64·4=256  512·1=512          960
```

With `a = 2 < 4` every level is half the one above, and the root's 64 is more than half of the total. With `a = 4 = 2^2` every level is 64. With `a = 8 > 4` every level doubles, and the last level alone is more than half of the total. Same root, same `n`, three different stories, decided only by `a` against `b^d = 4`.

So the whole answer is the sign of `r - 1`, which is the sign of `a - b^d`. Now let's look at a few examples.

```text
a = 2, b = 2, d = 1:   b^d = 2,  a = 2   ->  EVEN    (merge sort, n log n)
```

**Why this example?** It is the most famous recurrence, and it is the boundary case: every level does exactly `n` work.

```text
a = 8, b = 2, d = 2:   b^d = 4,  8 > 4   ->  LEAVES  (n^3)
```

**Why this example?** The `n^2` work of the root looks big, but the eight calls per level grow faster. The tree's leaves do `n^(log_2 8) = n^3` work.

```text
a = 999999999999999999, b = 10, d = 18:   b^d = 10^18 > a   ->  ROOT
```

**Why this example?** It is the trap. The two numbers differ by 1, and that 1 decides the case. Any method that rounds will call it `EVEN`.

### Brute force

In Python the brute force is one line, because Python integers have no size limit:

```python
p = b ** d
answer = "ROOT" if a < p else ("EVEN" if a == p else "LEAVES")
```

It is exact and correct. With `b = 10^18` and `d = 60`, `p` has 1081 digits; Python builds it in a moment, and `10^4` lines are still fast. So for Python this is a fine checker. But in C, C++ and plain JavaScript numbers there are no such integers, and Java needs `BigInteger`. We want an idea that needs nothing special.

The tempting shortcuts are worse than the brute force, because they are **wrong**:

- `log(a) / log(b) == d` in floating point: `log(125) / log(5)` is `3.0000000000000004`, so `125 5 3` is not `EVEN`.
- `pow(b, d)` as a `double`: `(double)999999999999999999` rounds to exactly `10^18`, so `999999999999999999 10 18` looks `EVEN`.
- `p *= b` in a `long long` without a check: `10^18 · 10^18` wraps around to some unrelated number.

### Optimal

We do not need `b^d` itself. We only need to know whether it is smaller than, equal to, or bigger than `a`. And as soon as the partial product passes `a`, we already know the answer: the product only grows (because `b ≥ 2`), so `b^d` will be bigger than `a`.

So multiply step by step, and stop early:

```python
def compare_with_power(a, b, d):
    p = 1
    for _ in range(d):
        if p > a // b:     # then p * b > a
            return -1      # b^d > a: ROOT
        p *= b
    return 0 if p == a else (1 if a > p else -1)
```

Why `p > a // b` and not `p * b > a`? Because `p * b` is exactly the number that can overflow. The two tests mean the same thing for positive integers: `p · b > a` holds exactly when `p > a / b`, and with integer division `p > ⌊a / b⌋` is the same as `p > a / b` because `p` is a whole number. And while we keep going, `p ≤ a // b`, so the next `p * b ≤ a ≤ 10^18`: it always fits in 64 bits.

Why may we stop early and answer `ROOT`? Because the partial products only grow. After `i` steps `p = b^i`. If `b^i · b > a` for some `i < d`, then `b^d = b^(i+1) · b^(d-i-1) ≥ b^(i+1) > a`, since every extra factor is at least 2. So once the product has passed `a`, it can never come back below it, and the answer is fixed.

And is `p > a // b` exactly the same test as `p · b > a`? Let's check it on small numbers with `a = 10`, `b = 3`, so `a // b = 3`:

```text
p    p · 3    p · 3 > 10 ?    p > 10 // 3 = 3 ?
1    3        no              no
2    6        no              no
3    9        no              no
4    12       yes             yes
```

The two columns agree on every row. In general, `p · b > a` means `p > a / b`, and since `p` is a whole number, `p > a / b` is the same as `p > ⌊a / b⌋`. The rounding down never changes the answer.

Let's run it by hand on the first sample, from the first line:

```text
a = 2, b = 2, d = 1:  p = 1;  1 > 2 // 2 = 1? no;  p = 2.  end: p == a  -> 0  -> EVEN
a = 8, b = 2, d = 2:  p = 1;  1 > 4? no; p = 2;  2 > 4? no; p = 4.  end: 8 > 4  -> 1  -> LEAVES
a = 3, b = 4, d = 1:  p = 1;  1 > 3 // 4 = 0? yes  -> -1  -> ROOT
```

All three match `EVEN LEAVES ROOT`. Notice the last line: we never multiply at all. `3 // 4 = 0`, and `p = 1 > 0` already tells us that `4^1 > 3`.

Now the second sample, where the shortcuts fail:

```text
a = 10^18,        b = 10, d = 18:  p goes 10, 100, ..., 10^18 (18 steps, each check passes)  -> p == a  -> EVEN
a = 10^18 - 1,    b = 10, d = 18:  at p = 10^17: is 10^17 > (10^18 - 1) // 10 = 99999999999999999? yes  -> ROOT
a = 125,          b = 5,  d = 3:   p = 5, 25, 125  -> p == a  -> EVEN
a = 1,            b = 10^18, d = 0: no steps, p = 1 == a  -> EVEN
a = 2,            b = 10^18, d = 60: 1 > 2 // 10^18 = 0? yes  -> ROOT
```

Every value we touched is at most `10^18`. No logarithm, no `double`, no big integer. The loop did real work only on the lines where `b^d` is close to `a`; for the others it stopped after one or two checks.

A wrong turn worth seeing: "`d` is at most 60 and `b` is at least 2, so `b^d` fits in 64 bits". That is true only for `b = 2`: `2^60` is about `1.15 · 10^18`. For `b = 3`, `3^60` is about `4 · 10^28`, and for `b = 10^18` even `b^2` does not fit. **Lesson: check the largest value the code computes, not just the largest value it reads. Here the inputs fit, and their power does not.**

> **Note:** The early stop is not only a speed trick, it is what makes the arithmetic safe. This "compare before you multiply" pattern comes back whenever a product can overflow: checking `x > LIMIT / y` before `x * y` is the standard way to ask "would `x · y` pass `LIMIT`?" in C, C++ and Java.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the check `p > a / b` done **before** the multiplication? Yes.
- Does `d = 0` work? The loop runs zero times, `p = 1`, and we compare `1` with `a`. Yes.
- Are `a`, `b` and `p` 64-bit (`long long`, `long`)? Yes. In JavaScript they pass `2^53`, so we use `BigInt`.
- Is there any `double`, `log` or `pow`? No.
- Do we print exactly `ROOT`, `EVEN`, `LEAVES`, in capitals? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in the theory that reduces everything to one comparison, and in doing that comparison without overflow. If you can explain those two ideas aloud, you can rewrite this code in any language in a minute.

## Testing / Reflection

Let's watch the code on the first sample: the first line multiplies once and finds equality, the second multiplies twice and stays below `a`, the third stops before multiplying at all.

[[visual:master-case-dry-run]]

### What is the time complexity?

At most `d ≤ 60` multiplications and checks per line, so `O(d)` per line. The time complexity of the whole program is `O(t · d)`, at most `6 · 10^5` small steps. In fact the loop stops even sooner: `p` at least doubles each step and never passes `10^18`, so it runs at most about 60 times even if `d` were bigger.

### What is the space complexity?

`O(1)`: three numbers and a counter.

### What the three words mean for code you write

- `ROOT`: the work at the top dominates. Example: `T(n) = 2T(n/2) + n^2` is `O(n^2)`. Making the recursion smarter does not help; make the top-level work cheaper.
- `EVEN`: every level costs the same, so you pay that cost `log n` times. Merge sort, `O(n log n)`. Binary search, `T(n) = T(n/2) + 1`, is `EVEN` with `d = 0`: `O(log n)`.
- `LEAVES`: the number of calls explodes. Karatsuba, `T(n) = 3T(n/2) + n`, is `O(n^1.585)`; a naive `T(n) = 4T(n/2) + n` is `O(n^2)`. Here, reducing `a` (fewer calls) is what helps.

### A check by counting

You can see the three stories with a tiny experiment. Write a function that does `n^d` steps of a loop and then calls itself `a` times on `n / b`, and count the steps for `n = b^k` with growing `k`. For `2 2 1` the count divided by `n` grows by about 1 each time `k` grows: that is the `log n` of `EVEN`. For `8 2 2` the count divided by `n^3` settles near a constant: that is `LEAVES` with `n^(log_2 8) = n^3`. For `2 2 2` the count divided by `n^2` settles near 2: that is `ROOT`. The lesson used the same check for `3T(n/2) + n`, where the count stayed about 3 times the number of leaves.

### Where the master theorem does not fit

The three words cover a lot, but not everything. The theorem needs `a` calls of the **same** size `n / b`, a work term of the form `n^d`, and a size that shrinks by a **factor**. `T(n) = T(n - 1) + 1` (a loop written as recursion) shrinks by 1, not by a factor; its tree is a chain of `n` calls. `T(n) = 2T(n - 1) + 1` (the towers of Hanoi) doubles at every level of a chain and is `O(2^n)`. `T(n) = T(n/2) + T(n/4) + n` has two different sizes. For all of these, go back to the recursion tree and add the levels yourself; the theorem is only a shortcut for the most common shape.

### Interesting observations

- The size of `n` never appears in the answer. Only the **shape** of the recursion matters.
- `a = 1` and `d = 0` is the only `EVEN` case with `d = 0`; every other `a` gives `LEAVES`, because constant work per call times many calls is dominated by the number of leaves.
- `EVEN` cases are rare among random numbers: `a` must be an exact power of `b`. That is why our tests contain many of them on purpose.

### Common mistakes

- Comparing `log(a) / log(b)` with `d` in `double`: wrong on exact powers like `125 5 3` and `1000 10 3`.
- `pow(b, d)` in `double`: cannot tell `10^18 - 1` from `10^18`.
- Multiplying `p *= b` without the check: overflow, and the wrapped value can be anything, even 0.
- Checking `p * b > a` instead of `p > a / b`: the check itself overflows.
- Forgetting `d = 0`: some code starts with `p = b` and gets `b^1` for `d = 0`.

### How to test your own code

Compare with the Python brute force (`b ** d`) on random lines, and add three families on purpose: exact powers `a = b^d`, their neighbours `b^d - 1` and `b^d + 1`, and huge `b^d` with big `b` or big `d`. The exact powers with 16 or more digits catch every floating-point method; the huge ones catch every overflow.

### Edge cases our tests check

`d = 0` with `a = 1` and `a > 1`, exact powers whose logarithms are not exact (`125 5 3`, `243 3 5`, `1000 10 3`, `10^15 10 15`), one below and one above an exact power, `10^18 - 1` against `10^18`, `b = 10^18` with `d = 60`, `2^59` and `10^18` as exact powers at the top of the range, and `10^4` lines of each family.

### Interview follow-ups

- "Print the bound too." For `LEAVES`, print `n^(log_b a)`; when `a` is an exact power of `b` the exponent is an integer, otherwise say "about" and give a decimal.
- "What if `f(n)` is `n^d log n`?" The extended master theorem: in the `EVEN` case it becomes `n^d log^2 n`. The comparison of `a` with `b^d` is still the first step.
- "What about `T(n) = T(n - 1) + n`?" The size does not shrink by a factor, so the master theorem does not apply. Draw the chain: the levels are `n, n - 1, ..., 1`, so `O(n^2)`.
- "Two different calls, like `T(n) = T(n/2) + T(n/3) + n`?" The children's sizes add up to `5n/6 < n`, so each level does less work than the one above, and the root wins: `O(n)`. The problem `exam-bundle-three-way` in this chapter computes a recurrence with three different calls exactly, and draws its tree.
- "Is `a ≤ 10^18` realistic?" Not for real code, but it forces an exact method. The same `p > LIMIT / b` check is what you write in real code to stop a growing capacity or a counter before it overflows.

**Reflection: the recursion tree turns a recurrence into a geometric series, and a geometric series only cares whether its ratio is below, at, or above 1. The theory reduces the problem to one comparison; careful arithmetic, stopping before the product can overflow, makes that comparison exact.**
