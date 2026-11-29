## Problem

**For each `n` (up to `10^18`), print how many zeros are at the end of `n! = 1 × 2 × ... × n`, using a function `trailingZeros(n)`.**

```text
Input          Output
4              0
4              1
5              6
25             24
100
```

`4! = 24` ends with no zero. `5! = 120` ends with one. `25!` ends with six zeros, and `100!` ends with twenty-four.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the size of `n` changes everything: with `n ≤ 20` you could just compute `n!`; with `n ≤ 10^18` you must find a completely different idea.

Let's break the statement into its **key parts**:

- We get `t` **questions**, and each one has one number `n`.
- We look at `n!`, the product `1 × 2 × ... × n`, with `0! = 1`.
- We count only the zeros at the **very end**. `10! = 3628800` ends with 2 zeros; a zero in the middle of a number would not count.
- `n` can be up to **`10^18`**, so we can never write `n!` down. We must **count without building**.
- The problem asks for **one function**: `trailingZeros(n)`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long trailingZeros(long long n) {
    // return how many zeros are at the end of n!
}
```

We don't know the body yet. But we know it takes one 64-bit number and returns one 64-bit number.

### Questions about n

- Can `n` be 0? **Yes**. `0! = 1`, so the answer is 0.
- Can `n` be 1, 2, 3 or 4? **Yes**. `1!`, `2!`, `3!` and `4!` are 1, 2, 6 and 24: no zero at the end.
- How big can `n` be? **Up to `10^18`.** That fits in a 64-bit `long long` / `long` (the limit is about `9.2 · 10^18`), but not in an `int`.
- How many questions? **Up to `10^4`.** So each question must be fast.
- Are the questions linked to each other? **No**. Each `n` is a fresh question, so one function call per line is all we need.

### Questions about the output

- How big can the answer be? For `n = 10^18` it is **249999999999999995**, about `2.5 · 10^17`. It does not fit in an `int`; it needs 64 bits.
- Can the answer be 0? **Yes**, for every `n` below 5.
- Is the answer always a whole number? **Yes**, it is a count.

> **Note:** Both the input `n` and the answer need 64 bits. Decide the type for every variable on purpose: `n`, the loop variable and the count.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
10  ->  2      (10! = 3628800)
```

**Why this example?** It is the simplest case we can check by hand. We can write `10!` out and see the two zeros at the end.

```text
25  ->  6      (25! = 15511210043330985984000000)
```

**Why this example?** It is the trap. The simple guess "one zero for every multiple of 5" gives `25 / 5 = 5`, but the real answer is 6. Something about 25 is special.

```text
0   ->  0
4   ->  0
```

**Why this example?** These are the smallest cases. Our method must give 0 here without any special `if`.

```text
125 ->  31
```

**Why this example?** `125 = 5 × 5 × 5`. It checks that the method goes one level deeper than 25.

Where do zeros at the end come from? A number ends with a zero exactly when it is divisible by 10. It ends with `k` zeros when it is divisible by `10^k`. And `10 = 2 × 5`. So the number of zeros at the end of `n!` is the number of **pairs** of a 2 and a 5 that we can make from its prime factors.

Some observations:

- Every even number brings at least one 2. Every multiple of 5 brings at least one 5. Even numbers are much more common than multiples of 5.
- So there are **always more 2s than 5s** in `n!`. Every 5 finds a 2 to pair with.
- So **the answer is the number of 5s in the prime factors of `n!`**.

> **Note:** This is the key move of the whole problem: we turned "count zeros of a huge number" into "count one kind of prime factor". When a number is too big to build, ask what its pieces are.

### Brute force

The most direct idea: build `n!` and count the zeros at its end. Python's integers have no size limit, so this works for small `n`:

```python
def trailing_zeros(n):
    f = 1
    for i in range(2, n + 1):
        f *= i
    count = 0
    while f % 10 == 0:
        f //= 10
        count += 1
    return count
```

Let's run it by hand for `n = 10`. The loop builds `f = 3628800`. Then: `3628800 % 10 = 0`, so `f = 362880`, `count = 1`. `362880 % 10 = 0`, so `f = 36288`, `count = 2`. `36288 % 10 = 8`, so we stop. The answer is 2.

This is correct but has two problems. In C++ and Java, `n!` overflows a 64-bit integer from `n = 21`, so the code prints garbage. In Python it stays correct, but `n!` gets huge: `10000!` already has 35,660 digits. And for `n = 10^18` the multiplying loop alone has 10^18 steps. That will never finish.

### Better

We found that we only need the number of 5s. So let's not build `n!`. Instead, walk `k = 1, 2, ..., n` and count how many times 5 divides each `k`:

```python
def trailing_zeros(n):
    count = 0
    for k in range(1, n + 1):
        x = k
        while x % 5 == 0:
            x //= 5
            count += 1
    return count
```

Let's run it for `n = 25`. The multiples of 5 are `5, 10, 15, 20, 25`. The first four bring one 5 each. `25 = 5 × 5` brings two. All other numbers bring none. So the count is `1 + 1 + 1 + 1 + 2 = 6`. That matches the real answer, and it explains the trap: 25 brings **two** 5s.

This version never overflows, because it never builds a big number. But it still looks at every `k` from 1 to `n`, so it is `O(n)`: for `n = 10^18` that is 10^18 steps. We need to count the 5s **without visiting each number**.

Let's think in complexity boxes. `O(n)` is too slow. `O(√n)`, like `isPrime`, would be about 10^9 steps per question, and we have 10^4 questions: still too slow. So we need something like `O(log n)`: a loop where the number shrinks by a fixed factor at every step. Is there a way to count many 5s at once, a whole group per step? That question leads straight to the answer.

> **Note:** Look at the better code and ask which numbers it wastes time on. Four out of every five `k` are not multiples of 5 and add nothing. The work is spent on numbers that do not matter, which is a strong hint that a counting formula exists.

### Optimal

Let's count the 5s in groups instead of one number at a time.

- Every multiple of 5 brings **at least one** 5. How many multiples of 5 are there from 1 to `n`? Exactly `n / 5` (whole-number division).
- Every multiple of 25 brings **one more** 5 on top of that. There are `n / 25` of them.
- Every multiple of 125 brings **one more again**. There are `n / 125` of them.
- And so on, while the power of 5 is at most `n`.

So the answer is **`n / 5 + n / 25 + n / 125 + ...`**. Each number is counted once for every power of 5 that divides it, which is exactly how many 5s it brings.

Let's see this with one number. Take `50 = 2 × 5 × 5`, which brings two 5s. In the sum it is counted in `n / 5` (it is a multiple of 5) and again in `n / 25` (it is a multiple of 25), but not in `n / 125`. Two counts for two 5s. And `30 = 2 × 3 × 5` is counted only in `n / 5`: one count for one 5. No number is missed and none is counted too often.

Let's check it on our examples:

- `n = 25`: `25 / 5 = 5`, `25 / 25 = 1`, `25 / 125 = 0`. Total `6`. Correct.
- `n = 100`: `100 / 5 = 20`, `100 / 25 = 4`, `100 / 125 = 0`. Total `24`.
- `n = 125`: `25 + 5 + 1 = 31`.
- `n = 1000`: `200 + 40 + 8 + 1 = 249`.
- `n = 4`: `4 / 5 = 0`. Total `0`, with no special case.

Now, how do we write the loop? The first idea is to keep a power `p = 5, 25, 125, ...`:

```python
def trailing_zeros(n):
    count = 0
    p = 5
    while p <= n:
        count += n // p
        p *= 5
    return count
```

This is correct, but in C++ and Java we must think about `p`. For `n = 10^18`, the loop stops when `p` passes `n`. The last value `p` takes is `5^26`, about `1.49 · 10^18`. That fits in a 64-bit `long long` (and even `5^27`, about `7.45 · 10^18`, would still fit), so a 64-bit `p` is safe here. But if you write `int p`, then `p * 5` overflows after `5^13 = 1220703125`, and the loop goes wrong.

There is a neater way that needs no power at all. Notice that `n / 25 = (n / 5) / 5`, and `n / 125 = (n / 25) / 5`. So we can keep dividing **`n` itself** by 5 and add each result:

```python
def trailing_zeros(n):
    count = 0
    m = n
    while m >= 5:
        m //= 5
        count += m
    return count
```

`m` only gets smaller, so it can never overflow. Let's run it by hand on `n = 100`, from the first step: `m = 100`. `100 >= 5`, so `m = 20` and `count = 20`. `20 >= 5`, so `m = 4` and `count = 24`. `4 >= 5` is false, so we stop and return 24.

A wrong turn worth seeing: many first tries stop at `n / 5`. The idea "every multiple of 5 makes one zero" sounds complete, and it even gives the right answer for every `n` below 25. Then `n = 25` prints 5 instead of 6. **Lesson: when you count "things that bring something", check whether one thing can bring more than one. Here 25, 50, 75 and 100 each bring two 5s, and 125 brings three.**

A second trap is the type of `count`. In Java, if `count` is an `int`, the line `count += n / p` still compiles, because `+=` quietly converts the `long` back to `int`. For `n = 10^18` the true count, about `2.5 · 10^17`, wraps around into a meaningless number. **Lesson: the answer needs 64 bits too, not only the input.**

Let's recap what we found:

1. Zeros at the end come from pairs of 2 and 5, and 2s are always more, so count the 5s.
2. The number of 5s in `n!` is `n / 5 + n / 25 + n / 125 + ...`.
3. Compute it by dividing `m = n` by 5 again and again and adding each `m`. Use 64 bits for `n`, `m` and `count`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are `n`, `m` and `count` all `long long` (C++) / `long` (Java)? Yes.
- Does the loop stop for `n < 5` without running, so the answer is 0? Yes, `while m >= 5` is false at once.
- Does every step divide **before** adding? Yes: `m = m / 5`, then `count += m`. Adding `m` before dividing would add `n` itself, which is wrong.
- Does JavaScript use `BigInt`? Yes. `10^18` is bigger than `2^53`, so a normal `Number` would lose the last digits.
- Does `trailingZeros` return a value on every path? Yes: it returns `count` after the loop, and `count` is still 0 when the loop never ran.
- With `10^4` questions, do we print in one go? Yes, we collect the lines and print them once.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each division of `m`, the growing `count`, and each answer that is printed.

[[visual:trailing-zeros-dry-run]]

### What is the time complexity?

Each step divides `m` by 5, so the loop runs about `log₅ n` times: at most 25 times for `n ≤ 10^18`. So one question is `O(log n)`, and all `t` questions take `O(t log n)`, about 250,000 small steps for `t = 10^4`. The time complexity is tiny compared to the `O(n)` of the better idea.

### What is the space complexity?

`O(1)` extra: three variables. We keep the output text, which is `O(t)` lines.

### Interesting observations

- We never build `n!`. We answer a question about a number with about 1.8 · 10^19 digits using 25 divisions. **Counting a property is often far easier than building the object.**
- The answer only changes when `n` reaches a multiple of 5, so `n = 25, 26, 27, 28, 29` all give 6.
- Some numbers are **never** an answer. `24!` has 4 zeros and `25!` has 6, so no `n!` ends with exactly 5 zeros. The answer jumps by 2 at 25, by 3 at 125, and so on.
- The 2s can be counted the same way: `n / 2 + n / 4 + n / 8 + ...`, which is a little less than `n`. That is about four times the number of 5s, which proves our claim that 2s are always more.
- The answer is a little less than `n / 4`, because `1/5 + 1/25 + 1/125 + ... = 1/4`. For `n = 10^18` it is `249999999999999995`, just under `2.5 · 10^17`.

> **Note:** A fact you work out yourself sticks much better than one you read. Before moving on, close the editorial and explain to yourself, in two lines, why 25 brings two 5s while 30 brings only one. If you can, you have learned the idea, not only the formula.

### Common mistakes

- Counting only `n / 5`. It is right below 25 and wrong from 25 on.
- Building `n!`. It overflows from `n = 21` in C++ and Java, and it is far too slow in Python for big `n`.
- Keeping `count` (or `p`) in an `int`. For big `n` it overflows; in Java the `+=` even hides the problem from the compiler.
- Counting the 2s instead of the 5s. There are more 2s, so the answer would be too big.
- Using `double` and `pow(5, k)`. Decimal numbers cannot hold every digit of numbers near 10^18, so the divisions come out wrong.
- Adding before dividing (`count += m; m /= 5`). Then the first step adds `n` itself, and `n = 5` prints 5 instead of 1.

### Edge cases our tests check

`n = 0` to `n = 4`, where the answer is 0; the jumps just below and at `5^2`, `5^3`, `5^4` and `5^5`; runs of `n` with the same answer; `n` near `5^24` and `5^25`; `n = 10^18` and numbers just below it; and long inputs of `10^4` questions, where every count needs 64 bits.

### Interview follow-ups

- "What is the smallest `n` whose factorial ends with at least `k` zeros?" The answer grows with `n`, so you can search for `n` with binary search, calling `trailingZeros` at each step.
- "How many zeros does `n!` end with in base 12?" Count the 2s and the 3s in `n!` the same way. `12 = 2 × 2 × 3`, so the answer is the smaller of (number of 2s) / 2 and (number of 3s).
- "How many zeros are at the end of a product of given numbers, like `a1 × a2 × ... × ak`?" Count the 2s and the 5s in each number and take the **smaller** total. Here the 2s are not always more: `25 × 25 = 625` has four 5s and no 2, so it ends with no zero.
- "What is the last non-zero digit of `n!`?" A harder problem: you must remove the paired 2s and 5s and track the rest modulo 10.

**Reflection links a new idea to an old one: just like `isPrime` needed only divisors up to √n, here we needed only the powers of 5. Asking "what actually decides the answer?" shrinks the work from impossible to tiny.**
