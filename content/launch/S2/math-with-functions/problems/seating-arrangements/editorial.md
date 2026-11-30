## Problem

**`n` cousins sit in a row of `n` chairs. Print how many different orders there are, which is `n!`. Write a function `factorial(n)`, and remember that `0! = 1`.**

```text
Input    Output
3        6
3        1
0        120
5
```

3 cousins can sit in 3 · 2 · 1 = 6 orders. With nobody there is exactly 1 way: the empty row. 5 cousins give 5 · 4 · 3 · 2 · 1 = 120.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask "what is the answer for the smallest input?" and check that your formula agrees. Here the smallest input is `n = 0`, and many first tries print 0 for it.

Let's break the statement into its **key parts**:

- We get `t` values of **`n`**, the number of cousins.
- For each `n` we print **one number**: the count of different orders.
- The count is **n factorial**: `1 × 2 × ... × n`.
- For `n = 0` the answer is **1**, not 0.

Why is it a product? Fill the chairs from left to right. The first chair has `n` choices. Once it is filled, the second chair has `n − 1` choices, then `n − 2`, down to 1 for the last chair. Every choice in one chair can go with every choice in the next, so we **multiply**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long factorial(int n) {
    // return 1 * 2 * ... * n, and 1 when n is 0
}
```

We don't know the body yet. But we know that a small number goes in and a possibly huge number comes out.

### Questions about `n`

- Can `n` be 0? **Yes**. The answer is 1.
- Can `n` be 1? **Yes**. One cousin, one chair, one order.
- How big can `n` be? **Up to 20.**
- Can the same `n` appear twice? **Yes**. Each line is answered on its own.

### Questions about the output

- How big can the answer be? **20! = 2432902008176640000**, about 2.4 · 10^18. It fits in `long long` (C++) and `long` (Java), whose limit is about 9.2 · 10^18. 21! would not fit.
- When does `int` stop being enough? **At 13!**: 12! = 479001600 fits, but 13! = 6227020800 is past 2147483647.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3   ->  6
```

**Why this example?** It is small enough to list every order by hand: ABC, ACB, BAC, BCA, CAB, CBA. That proves the formula on a case we can see.

```text
0   ->  1
```

**Why this example?** It is the smallest input and the easiest to get wrong. The loop must not run at all, and the answer must still be 1.

```text
13  ->  6227020800
```

**Why this example?** It is the first answer that does not fit in `int`. It checks our data type.

We will use 3 for our hand run.

Some observations:

- `n!` grows very fast: each step multiplies by a bigger number.
- `n! = n × (n − 1)!`. Each answer is the one before it, times `n`.
- Multiplying by 1 changes nothing, so the loop can start at 2.

### Brute force

The most literal idea is to build every order and count them. For 20 cousins that is 2.4 · 10^18 orders: no computer can list them.

A smaller "brute" uses the rule `ways(n) = n × ways(n − 1)` with `ways(0) = 1` as a recursive function. It is correct and fast here, but a loop is simpler and shows the steps more clearly.

### Optimal

Here is the key insight: **start the result at 1, and multiply by 2, 3, ..., n.** Starting at 1 does two jobs at once. It is the "nothing multiplied yet" value, and it is already the right answer for `n = 0` and `n = 1`, because then the loop does not run.

```python
def factorial(n):
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

Let's run it by hand on 3, starting from the first line:

- `result = 1`.
- `i = 2`: `result = 1 · 2 = 2`.
- `i = 3`: `result = 2 · 3 = 6`.
- The loop ends at `n = 3`. We return 6.

And on 0: `result = 1`, the loop `range(2, 1)` is empty, and we return 1. No special `if` is needed.

> **Note:** In C++ and Java, the type of `result` decides everything. `long long result = 1;` holds 20!. `int result = 1;` silently wraps at 13!, and the program still compiles and runs.

A wrong turn worth seeing: a quick loop is `for i in range(n + 1)`. It looks fine, but its first value is `i = 0`, so the very first step makes `result = 0`, and every answer prints 0. **Lesson: when a loop multiplies, check its first value. Multiplying by 0 wipes out everything.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `result` start at 1, not 0? Yes.
- Does the loop start at 2 and include `n`? Yes: `i <= n`.
- Is `result` a `long long` / `long`? Yes, so 20! fits.
- Does `n = 0` print 1? Yes, the loop does not run.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every multiplication, and what is printed.

[[visual:seating-dry-run]]

### What is the time complexity?

`factorial(n)` does `n − 1` multiplications, so it is `O(n)`, and the time complexity is `O(t · n)` overall. With `n ≤ 20` that is at most 19 steps per line.

### What is the space complexity?

`O(1)` extra, plus the output text.

### Interesting observations

- The limit `n ≤ 20` is not random: 20! is the biggest factorial that fits in 64 bits.
- The start value of a product is 1, just as the start value of a sum is 0. Each is the value that changes nothing.
- `0! = 1` is not a special rule we must remember. It falls out of "start at 1, multiply nothing".

### Common mistakes

- Using `int` for the result. Every answer from 13! on is wrong.
- Starting the loop at 0, so every answer is 0.
- Starting the result at `n` and multiplying down. It works for `n ≥ 1` but gives 0 for `n = 0`.
- Writing `i < n` instead of `i <= n`, which leaves out the last factor.

### Edge cases our tests check

`n = 0` alone and many times, `n = 1` and 2, 12! (the last one that fits in `int`), 13! (the first that does not), 20! (the biggest answer), every `n` from 0 to 20 in order, and 10,000 lines in one test.

### Interview follow-ups

- "What if `n` can be 100?" The answer has 158 digits. You need big numbers, or the answer modulo some number.
- "How many ways to choose 3 of the `n` cousins for the front row?" That is `nCr`, which the lesson builds without big factorials.

**Reflection links a new idea to an old one: a factorial is a running product, built the same way as a running sum, only starting from 1.**
