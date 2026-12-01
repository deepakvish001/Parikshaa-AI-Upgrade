## Problem

**An order of `n` laddoos must go into boxes that all hold the same number, with nothing left over. For each order, print how many box sizes work. A size works when it divides `n`, so we count the divisors of `n` with a function `countDivisors(n)`.**

```text
Input          Output
3              9
36             2
7              1
1
```

36 laddoos fit in boxes of 1, 2, 3, 4, 6, 9, 12, 18 or 36: nine sizes. 7 laddoos fit only in boxes of 1 or 7. A single laddoo fits only in a box of 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "how big can `n` be?", decides the whole algorithm.

Let's break the statement into its **key parts**:

- We get `t` **orders**, one number `n` per line.
- A box size `s` works when **`n % s == 0`**. So the story is really about **divisors**.
- We print **how many** sizes work, not the sizes themselves.
- The problem asks for **one function**: `countDivisors(n)`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countDivisors(long long n) {
    // return how many numbers from 1 to n divide n
}
```

The answer is a small number (at most a few thousand), so `int` is enough for the count. But `n` itself needs `long long`.

### Questions about n

- Can `n` be 1? **Yes**. Then the only size is 1, and the answer is 1.
- Can `n` be prime? **Yes**. Then the answer is 2.
- Can `n` be a perfect square, like 36? **Yes**, and this is the case to watch.
- How big can `n` be? **Up to 10^10.** That is more than an `int` holds, so `n` and the loop variable are `long long` (C++) or `long` (Java).

> **Note:** "Up to 10^10" is the most important line of the problem. A loop that runs `n` times would take 10^10 steps for one order, which is far too slow.

### Questions about the output

- One line per order, in the order of the input.
- The answer is always at least 1, because size 1 always works.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12   ->  6     (1, 2, 3, 4, 6, 12)
```

**Why this example?** It is a plain number that is not a square. The divisors are easy to list by hand, so we can check any idea on it.

```text
36   ->  9     (1, 2, 3, 4, 6, 9, 12, 18, 36)
```

**Why this example?** 36 is a perfect square. It is the example that breaks the most common bug, so we will use it for our hand run.

```text
7    ->  2     (1, 7)
```

**Why this example?** A prime has only two divisors. It also shows the slow case: a loop to `n` finds nothing between 2 and `n - 1`.

Some observations:

- 1 and `n` always divide `n`.
- If `i` divides `n`, then `n / i` also divides `n`. Divisors come in **pairs**.
- In every pair, one number is at most √n. If both were bigger than √n, their product would be bigger than `n`.

### Brute force

The most direct idea: try every size from 1 to `n`.

```python
def count_divisors(n):
    count = 0
    for size in range(1, n + 1):
        if n % size == 0:
            count += 1
    return count
```

This is correct. But for `n = 10^10` it is 10^10 steps for one order, and with 10 orders it is 10^11 steps. Even C++ does only about 10^8 to 10^9 simple steps in a second. Too slow.

### Optimal

Here is the key insight from the lesson: **walk `i` only while `i * i <= n`, and every `i` that divides `n` gives two divisors, `i` and `n / i`.**

For 36 the pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6). Four pairs give 8 sizes. The last pair is the trap: 6 and 6 are the same box size. **When `i == n / i`, count it once.**

```python
def count_divisors(n):
    count = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                count += 1
            else:
                count += 2
        i += 1
    return count
```

Let's run it by hand on 36, starting from `i = 1`:

- `i = 1`: 36 % 1 = 0, partner 36, different, so `count = 2`.
- `i = 2`: partner 18, `count = 4`.
- `i = 3`: partner 12, `count = 6`.
- `i = 4`: partner 9, `count = 8`.
- `i = 5`: 36 % 5 = 1, nothing.
- `i = 6`: partner 6, the same number, so `count = 9`.
- `i = 7`: 7 × 7 = 49 > 36, so the loop stops. The answer is 9.

> **Note:** We write `i * i <= n`, not `i <= sqrt(n)`. `sqrt` works with decimals and can be off by one for big `n`. Whole numbers are always exact.

A wrong turn worth seeing: a common first try adds 2 for every `i` that divides `n`, with no check. It gives 6 for 12 and 2 for 7, so it looks right. Then 36 gives 10. **Lesson: when you count in pairs, ask what happens when the two halves of a pair are the same.**

For `n = 10^10`, √n is 10^5. So the loop runs about 10^5 times per order instead of 10^10.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `n` and `i` 64-bit? Yes: `long long` in C++, `long` in Java. `i * i` must not overflow.
- Does the loop include `i * i == n`? Yes, the condition is `<=`, so 6 is checked for 36.
- Does `n = 1` work? `i = 1`, partner 1, the same, so the answer is 1.
- Does the function return the count on every path? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair found, the root counted once, and each answer printed.

[[visual:divisor-count-dry-run]]

### What is the time complexity?

The loop runs about √n times for each order, so the time complexity is `O(√n)` per order and `O(t·√n)` overall. For 10 orders of 10^10, that is about 10^6 steps.

### What is the space complexity?

`O(1)` extra. We keep only `i`, `partner` and `count`.

### Interesting observations

- The same pair idea gives `isPrime`: a number is prime when the loop finds only the pair (1, n).
- The answer is odd exactly when `n` is a perfect square, because only the root has no different partner.
- Changing `count += 2` to adding `i + partner` turns this into a sum of divisors. That is the next problem in the chapter.

### Common mistakes

- Counting the square root twice on perfect squares.
- Looping up to `n`. It passes small tests and runs out of time on big ones.
- Using `int` for `n` or `i`. `n` can be 10^10, which does not fit.
- Using `i <= sqrt(n)` with decimals instead of `i * i <= n`.

### Edge cases our tests check

`n = 1`, small and big primes, squares of primes (exactly 3 divisors), powers of 2, perfect squares near 10^10, the biggest `n`, and 6983776800, which has 2304 divisors, the most for any `n` up to 10^10.

### Interview follow-ups

- "Print the divisors in increasing order." Print each `i` in the loop, keep each partner, and print the partners after the loop in reverse.
- "Which numbers have exactly 3 divisors?" Only squares of primes. Try to see why with the pair idea.

**Reflection links a new idea to an old one: the pair trick that made `isPrime` fast also makes counting fast, and it only needs one extra check for the square root.**
