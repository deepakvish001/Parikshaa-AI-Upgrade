## Problem

**Add up the proper divisors of `n` (every divisor except `n` itself). Print `PERFECT` if the sum equals `n`, `ABUNDANT` if it is bigger, and `DEFICIENT` if it is smaller. Use two functions, `properDivisorSum(n)` and `classify(n)`, for `n` up to 10^10.**

```text
Input          Output
4              PERFECT
6              ABUNDANT
12             DEFICIENT
16             DEFICIENT
1
```

6 = 1 + 2 + 3, so 6 is perfect. 12 has 1 + 2 + 3 + 4 + 6 = 16, which is more than 12. 16 has 1 + 2 + 4 + 8 = 15, one short. And 1 has no proper divisor, so its sum is 0.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Proper divisor" sounds simple, but ask: is 1 included? Is `n` included? The two answers change the sum.

Let's break the statement into its **key parts**:

- We get `t` numbers, one per line.
- The **proper divisors** of `n` are all its divisors **except `n` itself**. 1 is included (for `n > 1`).
- We compare the **sum** with `n` and print **one of three words**, in capitals.
- The problem asks for **two functions**: `properDivisorSum(n)` does the maths, and `classify(n)` only compares.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long properDivisorSum(long long n) {
    // sum of the divisors of n that are smaller than n
}

string classify(long long n) {
    // compare properDivisorSum(n) with n
}
```

`classify` is three lines once `properDivisorSum` works. All the care goes into the sum.

### Questions about n

- Can `n` be 1? **Yes**. It has no proper divisor, so the sum is 0 and the answer is `DEFICIENT`.
- Can `n` be prime? **Yes**. Its only proper divisor is 1, so it is always `DEFICIENT`.
- Can `n` be a perfect square? **Yes**, and then the root must be added once.
- How big can `n` be? **Up to 10^10.** `n` and the sum need `long long` (C++) or `long` (Java). The sum can be bigger than `n` itself.

> **Note:** Perfect numbers are rare. Up to 10^10 there are only six: 6, 28, 496, 8128, 33550336 and 8589869056. Our tests include all of them.

### Questions about the output

- One word per line: `PERFECT`, `ABUNDANT` or `DEFICIENT`.
- Every `n` gets exactly one word.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
6    ->  1 + 2 + 3 = 6           PERFECT
```

**Why this example?** It is the smallest perfect number, and every divisor is easy to see.

```text
16   ->  1 + 2 + 4 + 8 = 15      DEFICIENT
```

**Why this example?** 16 is a perfect square. If we add its root 4 twice, the sum becomes 19 and the answer flips to `ABUNDANT`. We will use it for our hand run.

```text
1    ->  (nothing) = 0           DEFICIENT
```

**Why this example?** It is the one number where "start the sum at 1" is wrong.

Some observations:

- This is the divisor pair loop from the lesson, but we **add** instead of count.
- 1 is a proper divisor of every `n > 1`, and `n` is never one. So the pair (1, `n`) gives only 1.
- That is why the loop can start at `i = 2` with the sum already at 1.

### Brute force

The most direct idea: try every `d` from 1 to `n − 1`.

```python
def proper_divisor_sum(n):
    s = 0
    for d in range(1, n):
        if n % d == 0:
            s += d
    return s
```

This is correct, and it even handles `n = 1` (the loop is empty). But for `n = 10^10` it takes 10^10 steps for one number. Too slow.

### Optimal

Here is the key insight from the lesson: **divisors come in pairs `(i, n / i)`, and one of each pair is at most √n.** So walk `i` from 2 while `i * i <= n` and add both halves of each pair. The pair (1, `n`) is handled by starting the sum at 1.

```python
def proper_divisor_sum(n):
    if n == 1:
        return 0
    total = 1
    i = 2
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                total += i
            else:
                total += i + partner
        i += 1
    return total
```

Let's run it by hand on 16, starting from `i = 2`:

- `n` is not 1, so `total = 1`.
- `i = 2`: 16 % 2 = 0, partner 8, so `total = 1 + 2 + 8 = 11`.
- `i = 3`: 16 % 3 = 1, nothing.
- `i = 4`: partner 4, the same number, so `total = 11 + 4 = 15`.
- `i = 5`: 5 × 5 = 25 > 16, so the loop stops. The sum is 15, and 15 < 16, so `DEFICIENT`.

> **Note:** `total` is the name in our code because `sum` is a built-in function in Python. In C++ and Java you could call it `sum`, but one name in every language makes the code easy to compare.

A wrong turn worth seeing: a common first try copies the divisor-count loop and starts at `i = 1`. Then the first pair is (1, `n`), and it adds `n` itself. For 6 the sum becomes 12, so 6 looks `ABUNDANT`; in fact every `n > 1` looks `ABUNDANT`. **Lesson: when you reuse a loop, check what its first step does. Here the first pair holds the one divisor we must leave out.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n = 1` handled before the loop? Yes, it returns 0.
- Does the sum start at 1 and the loop at 2? Yes, so `n` is never added.
- Is the root added once? Yes, the `if i == partner` branch.
- Are `n`, `i` and `total` 64-bit? Yes. The sum for 10^10 is 14987792457.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each pair added, the root added once, and each word printed.

[[visual:perfect-number-dry-run]]

### What is the time complexity?

The loop runs about √n times, so the time complexity is `O(√n)` per number and `O(t·√n)` overall. For 10 numbers near 10^10 that is about 10^6 steps.

### What is the space complexity?

`O(1)` extra. We keep only `i`, `partner` and `total`.

### Interesting observations

- Every prime is `DEFICIENT` with sum exactly 1.
- Every power of 2 is `DEFICIENT` with sum `n − 1` (16 gives 15). When it is also a square (a power of 4), adding the root twice flips the answer.
- Most abundant numbers are even. The smallest odd one is 945.

### Common mistakes

- Adding `n` itself by starting the loop at 1.
- Forgetting `n = 1`. Starting the sum at 1 makes 1 look `PERFECT`.
- Adding the square root twice on perfect squares.
- Using `int` for the sum. For `n` near 10^10 the sum can pass 10^10.

### Edge cases our tests check

`n = 1`, primes, powers of 4 up to 4294967296, all six perfect numbers up to 10^10, small and odd abundant numbers, the biggest `n`, and numbers with many divisors.

### Interview follow-ups

- "Find all perfect numbers up to 10^4." Call `classify` for each `n`: about 10^4 × 100 steps.
- "Two numbers are amicable when each one's proper divisor sum is the other (220 and 284). Check a pair." Call `properDivisorSum` twice.

**Reflection links a new idea to an old one: counting divisors, summing them and checking a prime are all the same pair loop. Only the line inside the `if` changes.**
