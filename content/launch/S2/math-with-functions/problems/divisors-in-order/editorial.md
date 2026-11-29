## Problem

**For each `n`, print all its divisors in increasing order on one line. Write `printDivisors(n)` with two loops and no array: one loop goes up and prints the small divisors, the other comes back down and prints their big partners, skipping the square root.**

```text
Input          Output
2              1 2 4 8 16
16             1 2 3 6
6
```

The divisors of 16 are 1, 2, 4, 8 and 16. The number 4 is the square root, and it is printed only once. The divisors of 6 are 1, 2, 3 and 6.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the data type, the loop limits and the edge cases, and asking shows that you think about the whole input, not only the happy path.

Let's break the statement into its **key parts**:

- We get `t` numbers, each on its own line.
- For each one we print **every divisor**, from 1 up to `n` itself.
- The order must be **increasing**. This is the real difficulty.
- We must not **store** the divisors in an array. We print each one when we find it.
- A divisor that is a square root must appear **once**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void printDivisors(long long n) {
    // loop 1: i goes up while i * i <= n, print the small divisors
    // loop 2: i comes back down, print the partners n / i
}
```

We don't know the bodies yet. But we know the function prints one full line, and that there are two loops in a fixed order.

### Questions about `n`

- Can `n` be 1? **Yes**. Then the only divisor is 1.
- How big can `n` be? **Up to 10^10.** That does not fit in `int`, and `i * i` can reach 10^10 too, so `n`, `i` and `i * i` are all `long long` (C++) or `long` (Java).
- Can `n` be a perfect square? **Yes**, like 16 or 10^10. Then one divisor is its own partner.
- Can `n` be prime? **Yes**. Then the line is `1 n`.

> **Note:** For a square like 36, the lesson already told us: the pairs are (1, 36), (2, 18), (3, 12), (4, 9) and (6, 6), so there are 9 divisors, not 10. Keep that pair (6, 6) in mind: it is the trap of this problem.

### Questions about the output

- One line per `n`, numbers separated by single spaces.
- The first number is always 1 and the last is always `n`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
6   ->  1 2 3 6
```

**Why this example?** It is the simplest case with two real pairs: (1, 6) and (2, 3). No square root.

```text
16  ->  1 2 4 8 16
```

**Why this example?** 16 is a perfect square. The pair (4, 4) gives one divisor, not two, so this example catches a 4 printed twice.

```text
1   ->  1
```

**Why this example?** The smallest input. The pair is (1, 1), so even here the square root rule matters.

```text
36  ->  1 2 3 4 6 9 12 18 36
```

**Why this example?** It has five pairs, a square root (6), and enough big partners to see their order. We will use it for the hand run.

Some observations:

- The **small** divisors (`i * i <= n`) come out in increasing order if `i` goes up.
- Each small divisor `i` has a **big** partner `n / i`. When `i` gets **bigger**, `n / i` gets **smaller**.
- So if we walk the small divisors **backwards**, their partners come out in **increasing** order. And every big partner is bigger than every small divisor, so the big ones go after the small ones.

### Brute force

Try every `d` from 1 to `n`, and print `d` when it divides `n`. The order is right for free.

```python
for d in range(1, n + 1):
    if n % d == 0:
        print(d)
```

Correct, but for `n = 10^10` that is 10^10 steps for one number. Far too slow.

A better idea from the lesson: walk only `i * i <= n` and print `i` and `n / i` together. That is fast, but for 36 it prints `1 36 2 18 3 12 4 9 6`. Every divisor is there, but **the order is wrong**. To fix it we would need to store them and sort, and we want no array.

### Optimal

Here is the key insight: **print in two passes over the same `i` values: first going up, then coming back down.**

```python
i = 1
while i * i <= n:
    if n % i == 0:
        print(i)
    i += 1
i -= 1
while i >= 1:
    if n % i == 0 and i * i != n:
        print(n // i)
    i -= 1
```

Why `i -= 1` between the loops? Loop 1 stops at the first `i` with `i * i > n`. One step back gives the last `i` with `i * i <= n`, so loop 2 starts from the biggest small divisor's place.

Let's run it by hand on `36`, starting from `i = 1`:

- Loop 1: `i = 1` divides, print `1`. `i = 2`, print `2`. `i = 3`, print `3`. `i = 4`, print `4`. `i = 5`: `36 % 5 = 1`, skip. `i = 6`: `6 * 6 = 36 <= 36`, divides, print `6`. `i = 7`: `49 > 36`, stop.
- Step back: `i = 6`.
- Loop 2: `i = 6` divides, but `6 * 6 = 36`, so it is the square root: skip. `i = 5`: no. `i = 4`: print `36 / 4 = 9`. `i = 3`: print `12`. `i = 2`: print `18`. `i = 1`: print `36`.

The line is `1 2 3 4 6 9 12 18 36`: nine divisors, in order, and 6 only once.

> **Note:** The loop limit is `i * i <= n`, not `i <= sqrt(n)`. `sqrt` works with decimals and can be off by one for big `n`. `i * i <= n` uses only whole numbers. For `n` near 10^10, `i * i` is near 10^10 too, so `i` must be 64-bit.

A wrong turn worth seeing: a first version of loop 2 often has only `if n % i == 0`. For 16 it prints `1 2 4 4 8 16`: loop 1 printed 4, and loop 2 printed `16 / 4 = 4` again. **Lesson: when you print pairs, always ask what happens when the two parts of a pair are the same thing.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `n` and `i` 64-bit? Yes.
- Do we step `i` back by one between the loops? Yes.
- Does loop 2 skip `i * i == n`? Yes.
- Spaces: 1 is always first, so we print a space before every other number. No space at the start or the end.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the small divisors going up, then the partners coming back down.

[[visual:divisors-dry-run]]

### What is the time complexity?

Each loop runs about √n times, so one number costs about 2√n steps: `O(√n)`. For `n = 10^10` that is about 2·10^5 steps, and with up to 5 numbers the time complexity is `O(t·√n)`, about 10^6 steps in total.

### What is the space complexity?

`O(1)` extra. We keep only `n` and `i`; every divisor is printed and forgotten.

### Interesting observations

- The same `i` values give both halves of the answer: going up gives the small half, coming down gives the big half.
- A number has an odd count of divisors exactly when it is a perfect square: the square root has no separate partner.
- Even a number with many divisors, like 6983776800 with 2304 divisors, needs only about 2·10^5 loop steps.

### Common mistakes

- Printing the square root twice.
- Printing each pair together, so the order is wrong.
- Walking loop 2 upward again, so the big partners come out biggest first.
- Forgetting the step back, or using `int` for `i`, so `i * i` overflows.

### Edge cases our tests check

`n = 1`, `n = 2`, primes, squares of primes like 49, perfect squares like 36 and 10^10, powers of 2, numbers with hundreds of divisors, and five numbers near 10^10.

### Interview follow-ups

- "Only count the divisors?" One loop is enough: add 2 for each pair, 1 for the square root. That is the lesson's `countDivisors`.
- "Print them biggest first?" Swap the two loops: go up printing `n / i`, then come down printing `i`.

**Reflection links a new idea to an old one: the pair walk from `isPrime` and `countDivisors`, run forwards and then backwards, gives every divisor in order without any array.**
