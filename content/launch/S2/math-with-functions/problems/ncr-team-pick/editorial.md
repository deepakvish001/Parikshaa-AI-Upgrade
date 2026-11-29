## Problem

**A coach picks a team of `r` players from a squad of `n`, and the order does not matter. For each question, print C(n, r), the number of different teams, with a function `nCr(n, r)`. `n` goes up to 60, so we must not use big factorials.**

```text
Input          Output
3              10
5 2            15
6 4            1
0 0
```

From 5 players there are 10 different pairs. Picking 4 of 6 is the same as leaving 2 out, so it is 15. With nobody to pick and a team of 0, there is exactly 1 way: pick nobody.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For counting problems, always ask how big the answer can get. It decides the data type, and here it also decides the formula.

Let's break the statement into its **key parts**:

- We get `t` **questions**, each with two numbers `n` and `r`.
- A team is a **group, not a line**. Arjun-Bela is the same team as Bela-Arjun.
- We print **one number per question: C(n, r)**.
- The problem asks for **one function**: `nCr(n, r)`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long nCr(int n, int r) {
    // return the number of ways to pick r things out of n
}
```

`n` and `r` are small, so they are `int`. The answer is big, so it is `long long`.

### Questions about n and r

- Can `r` be 0? **Yes**. Picking nobody is 1 way, so C(n, 0) = 1.
- Can `r` equal `n`? **Yes**. Picking everybody is also 1 way.
- Can `n` be 0? **Yes**, and then `r` is 0 too. C(0, 0) = 1.
- How big can `n` be? **Up to 60.**

### Questions about the answer

- How big can it get? **Up to C(60, 30) = 118264581564861424**, about 1.18·10^17. That is far over `int`, but under the 64-bit limit of about 9.2·10^18.
- Is it always a whole number? **Yes**. It counts teams.

> **Note:** The answer fits in 64 bits, but the factorials do not. 20! = 2432902008176640000 still fits, and 21! does not. So the textbook formula breaks long before the answer does.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 2    ->  10
```

**Why this example?** It is small enough to list by hand: AB, AC, AD, AE, BC, BD, BE, CD, CE, DE. Ten teams.

```text
6 4    ->  15
```

**Why this example?** Here `r` is more than half of `n`. Choosing 4 to play is the same as choosing 2 to sit out, so C(6, 4) = C(6, 2). We will use it for the hand run.

```text
60 30  ->  118264581564861424
```

**Why this example?** It is the biggest answer. Any idea we choose must survive it without overflow.

Some observations:

- C(n, r) = C(n, n − r). Picking the team is the same as picking who stays out.
- C(n, 0) = C(n, n) = 1, and C(n, 1) = n.
- The answer for n ≤ 60 fits in 64 bits, but `n!` does not.

### Brute force

The most direct idea is the formula from school: `n! / (r! × (n − r)!)`.

```python
def ncr(n, r):
    return factorial(n) // (factorial(r) * factorial(n - r))
```

In Python this is correct, because Python integers grow as big as needed. In C++ and Java it is wrong for `n > 20`: 60! has 82 digits, and a `long long` holds only 19. The factorials overflow and the division gives garbage, even for a small answer like C(21, 1) = 21.

### Optimal

Here is the key insight from the lesson: **build the answer step by step, `c = c * (n − i) / (i + 1)`, for `i` from 0 to `r − 1`. After each step, `c` is exactly C(n, i + 1).**

Why is the division exact? Because `c * (n − i) / (i + 1)` is the next C value, and a C value is always a whole number. So we never lose anything, as long as we **multiply first and divide second**.

We also take `r = min(r, n − r)`. It makes the loop shorter and keeps the middle values small.

```python
def ncr(n, r):
    if r > n - r:
        r = n - r
    c = 1
    for i in range(r):
        c = c * (n - i) // (i + 1)
    return c
```

Let's run it by hand on 6 4, starting from the top:

- `r = 4` is more than `6 − 4 = 2`, so `r = 2`.
- `c = 1`.
- `i = 0`: `c = 1 × 6 / 1 = 6`. That is C(6, 1).
- `i = 1`: `c = 6 × 5 / 2 = 30 / 2 = 15`. That is C(6, 2).
- The loop ends, and the answer is 15.

Is the middle value safe? Before the division, `c * (n − i)` is C(n, i + 1) × (i + 1). For `n = 60` the biggest such value is about 3.5·10^18, still under 9.2·10^18. So `long long` is enough.

> **Note:** For `0 0` the loop runs zero times and `c` stays 1. Starting `c` at 1, not 0, handles the empty team for free.

A wrong turn worth seeing: to keep the numbers small, a common first try divides first: `c = c / (i + 1) * (n − i)`. On 5 2 it goes `c = 1 / 1 × 5 = 5`, then `c = 5 / 2 × 4`. But 5 / 2 is 2 in integer division, so `c = 8`, not 10. **Lesson: integer division is exact only when the number really divides. Multiply first, so the division is always exact.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `c` 64-bit? Yes: `long long` in C++, `long` in Java, `BigInt` in JavaScript (a JavaScript Number is exact only up to 2^53, and C(60, 30) is bigger).
- Do we multiply before we divide? Yes: `c * (n − i) / (i + 1)`.
- Does `c` start at 1? Yes, so C(n, 0) = 1.
- Do we switch to `n − r` when it is smaller? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each multiply-and-divide step and the C value it makes.

[[visual:ncr-dry-run]]

### What is the time complexity?

The loop runs `min(r, n − r)` times, at most 30. So the time complexity is `O(min(r, n − r))` per question and `O(t·min(r, n − r))` overall, about 3·10^5 steps for 10^4 questions.

### What is the space complexity?

`O(1)` extra for the logic, and `O(t)` for the output text.

### Interesting observations

- Every middle value is itself an answer: the loop walks through C(n, 1), C(n, 2), ..., C(n, r).
- The symmetry C(n, r) = C(n, n − r) is not just a speed trick. With `r = 50` and `n = 60`, the short loop also keeps the numbers smaller.
- Python's brute force works only because Python integers never overflow. The same code in C++ fails.

### Common mistakes

- Using factorials in `long long`. 21! overflows.
- Dividing before multiplying, which throws away part of the value.
- Keeping `c` in `int`. C(34, 17) = 2333606220 is already too big.
- Starting `c` at 0, which makes every answer 0.

### Edge cases our tests check

`r = 0`, `r = n`, `n = 0`, `r = 1` and `r = n − 1`, values of `r` above `n / 2`, `n` around 20 and 21 where factorials stop fitting, answers just over the `int` limit, and `n = 60` with the biggest answer.

### Interview follow-ups

- "What if `n` is up to 10^6 and you want C(n, r) mod 10^9 + 7?" Then you need modular inverses, a later topic.
- "How many ways to pick a captain and a team?" Pick the team, then the captain inside it: C(n, r) × r.

**Reflection links a new idea to an old one: like `lcmOf`, where we divide first to stay small, here the order of `*` and `/` decides whether the answer is right. The rule changes, but the question is the same: which order keeps every middle value whole and in range?**
