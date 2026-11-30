## Problem

**For each `n`, print the Tribonacci number `T(n)` modulo `1000000007`, where `T(0) = 0`, `T(1) = T(2) = 1` and each later value is the sum of the three before it.**

```text
Input    Output
3        0
0        1
2        13
6
```

The values go `0, 1, 1, 2, 4, 7, 13`, so `T(6) = 13`. `T(0) = 0` and `T(2) = 1` are given directly.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, a rule like `T(n) = T(n - 1) + T(n - 2) + T(n - 3)` almost asks to be typed in as a recursion. Before you do, ask: "How big is `n`?" Here the answer, `10^5`, rules that recursion out.

Let's break the statement into its **key parts**:

- We get `t` **questions**, one `n` per line.
- The first three values are **given**: `T(0) = 0`, `T(1) = 1`, `T(2) = 1`. Note that `T(2)` is 1, not 2. This is important.
- Every later value is the **sum of the three before it**.
- We print the value **modulo `1000000007`**, the remainder.
- `n` can be **`10^5`**, and the sum of all `n` can be `10^6`.

Before any logic, let's write the shape of the code:

```cpp
long long tribMod(int n) {
    // n < 3: the given values 0, 1, 1
    // otherwise: build T(3), T(4), ..., T(n) from the three before
}
```

We do not know yet how to build the values fast, but we know the input, the output and what each value depends on.

### Questions about the input

- Can `n` be 0? **Yes.** The answer is 0.
- Can `n` be 1 or 2? **Yes.** The answer is 1 for both.
- How big can `n` be? **100000.**
- How much work in all? The sum of `n` is at most **`10^6`**, so about a million steps are allowed in total, but not much more.

### Questions about the numbers

- Does `T(100000)` fit in 64 bits? **No.** It has thousands of digits. Even `T(74)` does not fit.
- Does the sum of three remainders fit? Each is below `1000000007`, so the sum is below about `3 · 10^9`. That does not fit in a 32-bit `int`, but it fits easily in **64-bit**.
- Is it safe to take `%` in the middle? **Yes.** The remainder of a sum depends only on the remainders of its parts.

### Questions about time

- How many calls does the plain recursion make for `n = 40`? We will count: about **25 billion**.
- How many steps does a loop need? **About `n`.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0   ->  0
```

**Why this example?** The first given value. Code that starts its table wrongly, or only handles `n ≥ 1`, can print 1 here.

```text
6   ->  13
```

**Why this example?** Small enough to build by hand: `2 = 1 + 1 + 0`, `4 = 2 + 1 + 1`, `7 = 4 + 2 + 1`, `13 = 7 + 4 + 2`.

```text
37  ->  82876089
```

**Why this example?** `T(37) = 2082876103`, the first value above the modulus, so here the `%` starts to matter. It is also above `2^31`, so a 32-bit `int` would overflow.

```text
74  ->  804689384
```

**Why this example?** `T(73)` still fits in a signed 64-bit integer and `T(74)` does not. Code that takes `%` only at the end is wrong from here on.

We will use `n = 6` for our hand run.

Some observations:

- Each value needs only the **three values right before it**. Nothing older is ever used again.
- The rule is a recursion, so the plain recursion gives correct answers. The question is only how fast.
- With `n` up to `10^5`, anything much slower than one step per value is too slow.

### Brute force

The definition, typed in directly:

```python
def trib(n):
    if n == 0:
        return 0
    if n <= 2:
        return 1
    return (trib(n - 1) + trib(n - 2) + trib(n - 3)) % MOD
```

This is correct: the base cases are the three given values, and the **leap of faith** says that if the three smaller calls are right, their sum is right. Let's see how many calls it makes. Start from `trib(5)`:

```text
trib(5)
  trib(4)
    trib(3)
      trib(2) trib(1) trib(0)
    trib(2)
    trib(1)
  trib(3)
    trib(2) trib(1) trib(0)
  trib(2)
```

That is 13 calls for `n = 5`. `trib(3)` is computed **twice**, and `trib(2)` four times. Every call opens three more, and the same small questions are asked again and again.

Let's count the calls `C(n)` exactly. `C(0) = C(1) = C(2) = 1`, and `C(n) = 1 + C(n - 1) + C(n - 2) + C(n - 3)`:

```text
n     calls
10    289
20    128287
30    56843233
40    25186812517
```

Each step multiplies the count by about **1.84**, so the time complexity is about `O(1.84^n)`. In Python, `n = 30` already takes a couple of seconds, `n = 40` would take more than ten minutes, and `n = 100000` would never finish. The **depth** is only `n` (the left-most path `trib(n), trib(n - 1), ..., trib(2)`), but even that is a problem here: `10^5` frames would overflow the stack in Java and JavaScript.

Where does 1.84 come from? The count follows almost the same rule as the values: `C(n)` is about `C(n - 1) + C(n - 2) + C(n - 3)`. If each count is some number `x` times the one before, then `x^3 = x^2 + x + 1`, and the solution of that is about 1.839. For Fibonacci, with two calls per level, the same reasoning gives `x^2 = x + 1` and the famous 1.618. One more call per level, and the base of the explosion goes up.

So the brute force fails in two ways: far too many calls, and too deep for big `n`.

**Lesson: a recursion that makes two or three calls on slightly smaller inputs repeats work. If the same small value is computed many times, look for a way to compute each value once.**

### Optimal

Let's use the first observation. To get `T(i)`, we need only `T(i - 1)`, `T(i - 2)` and `T(i - 3)`. So let's build the values **from the bottom up**, starting from the three given ones, and keep only the last three in three variables:

```python
def trib_mod(n):
    if n < 3:
        return 0 if n == 0 else 1
    a, b, c = 0, 1, 1
    for i in range(3, n + 1):
        nxt = (a + b + c) % MOD
        a, b, c = b, c, nxt
    return c
```

Before each step, `a = T(i - 3)`, `b = T(i - 2)` and `c = T(i - 1)`. The step computes `nxt = T(i)`, then **slides the window** one place: the oldest value `a` is dropped, and `nxt` becomes the newest. After the step for `i = n`, `c` holds `T(n)`.

Let's run it by hand on `n = 6`, starting from the three given values:

```text
start          a = 0  b = 1  c = 1
i = 3: 0+1+1 = 2   ->  a = 1  b = 1  c = 2
i = 4: 1+1+2 = 4   ->  a = 1  b = 2  c = 4
i = 5: 1+2+4 = 7   ->  a = 2  b = 4  c = 7
i = 6: 2+4+7 = 13  ->  a = 4  b = 7  c = 13
```

- We start with `T(0), T(1), T(2) = 0, 1, 1`.
- Each step adds the three, takes `%`, and moves the window.
- After `i = 6`, `c = 13`. We print 13.

Four steps instead of the 25 calls the recursion makes for `n = 6`. In general `n - 2` steps instead of about `1.84^n` calls, and no stack at all.

This turn from recursion to loop follows a recipe that works for every rule of this kind:

1. **Find what a value needs.** Here `T(i)` needs `T(i - 1)`, `T(i - 2)` and `T(i - 3)`.
2. **Start from the base cases.** They become the first values of the variables: `0, 1, 1`.
3. **Go upwards, in the order that makes every needed value ready.** Here that is `i = 3, 4, ..., n`.
4. **Keep only what is still needed.** Three variables, because nothing older than `i - 3` is ever used again.

The recursion goes from `n` down to the base cases and asks the same questions again on the way. The loop goes from the base cases up to `n` and answers each question exactly once. It is the same rule, read in the other direction.

Recap of what we found:

1. The recursion is right but recomputes the same values: about `1.84^n` calls.
2. Each value needs only the three before it, so we build them in order, once each.
3. Three variables and `%` after every addition keep everything small and fast.

> **Note:** This is the same move as the lesson's two-variable Fibonacci loop. A rule that looks back `k` steps needs `k` variables. In S6 the same idea, "compute each smaller answer once, in order", gets a name: dynamic programming.

Why is `%` after every addition the right place? The three values are each below `1000000007`, so their sum is below `3000000021`. That fits in 64 bits with a huge margin, and after `%` the new value is again below `1000000007`. So every number the loop ever holds stays small, and the final remainder is exactly the remainder of the true `T(n)`.

Now a wrong turn worth seeing. A quick look at "each value is the sum of the ones before" can lead to starting the window as `0, 1, 2`, as if `T(2) = T(1) + T(0) + 1`. The code runs, the numbers grow nicely, and every answer from `n = 2` on is wrong. **Lesson: copy the given starting values exactly from the statement; they are part of the definition, not something to work out.**

A second wrong turn: keep the exact values in `long long` and take `%` once at the end. It works up to `n = 73`. At `n = 74` the true value is above `2^63 - 1`, the addition overflows, and in C++ that is undefined behaviour: the answer can be anything, even negative. **Lesson: when a value can grow without limit, reduce it at every step, not at the end.**

A third, smaller one: an `int` for `a + b + c`. Even with `%` after every step, the sum before the `%` can be about `3 · 10^9`, above `2^31 - 1`. **Lesson: the type must hold the biggest value before the `%`, not only after it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the given values exactly `0, 1, 1`? Yes.
- Does `n < 3` return them without entering the loop? Yes.
- Does the loop run for `i = 3` to `n`, both included? Yes, `n - 2` steps.
- Is `%` taken after every addition, in a 64-bit type? Yes.
- Is there no recursion left, so no stack problem for `n = 10^5`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was seeing that the plain recursion repeats itself, and that three values are enough.

## Testing / Reflection

Let's watch the code on the first sample: `n = 0` and `n = 2` answer at once, and `n = 6` slides the window four times to reach 13.

[[visual:tribonacci-loop-vs-recursion-dry-run]]

### What is the time complexity?

One question takes `n - 2` steps of `O(1)` each, so `O(n)`. All questions together take `O(sum of n)`, at most `10^6` steps. Compare that with the plain recursion's `O(1.84^n)` for a single `n`.

To feel the difference in numbers: a million loop steps take well under a second even in Python. The plain recursion for one single `n = 40` needs 25 billion calls, about twenty-five thousand times more work than all our questions together. Choosing the method mattered far more than any detail of the code.

### What is the space complexity?

Three variables, so `O(1)` extra space. The plain recursion needed `O(n)` stack.

### Interesting observations

- The plain recursion is **correct** and **too slow**. Those are separate questions, and both matter.
- The number of calls grows about as fast as the values themselves: `C(n)` and `T(n)` both grow by about 1.84 per step. That is the cost of building a big number out of 1s.
- The loop computes `T(3), T(4), ..., T(n)` on the way. If many questions share the same large `n`, you could build the values once up to the largest `n` and answer each question by looking it up.
- The depth of the plain recursion, `n`, is a second problem on top of the call count. A loop has neither.

### A test plan you can write yourself

Before you submit, write down the expected output for these by hand:

- `0`: `0`.
- `1` and `2`: `1` and `1`.
- `3`: `2`.
- `6`: `13`.
- `10`: `149`.

Then run `37` and check that the answer is below `1000000007`. Writing the small answers first, from the statement and not from your code, is a habit worth keeping: you test your understanding, not only your program.

> **Note:** When a test with a big input "hangs", do not wait for it. Count the calls for a few small inputs, as we did in the table, and see how fast the count grows. If it doubles or nearly doubles per step, no faster computer will save the method.

### Common mistakes

- Typing in the plain recursion: correct, but about `1.84^n` calls, and `n` frames deep.
- Starting with `T(2) = 2`.
- Taking `%` only at the end: wrong from `n = 74` on.
- Adding in a 32-bit `int`: the sum before `%` can pass `2^31 - 1`.
- Running the loop one step too few or too many (`i < n` instead of `i ≤ n`).

### Edge cases our tests check

`n = 0`, `1` and `2` (the given values), `n = 3`, `n = 37` (the first value above the modulus), `n = 73` and `74` (around the 64-bit limit), `n = 100000`, ten thousand small questions, and ten questions of `n = 100000` each, which use the whole limit of `10^6` steps. Small values around 30 to 40 are there too, so a plain recursion cannot pass.

### Related problems

`fibonacci-calls-count` counts the calls of the two-way recursion, the same explosion with 1.6 instead of 1.84. `fast-power-big` shows a recursion that is fast because it makes only **one** call per level. `fast-power-mod` and `power-recursive` use the same `%` rule.

### Interview follow-ups

- "What if `T(n)` used the last `k` values?" Keep `k` variables, or a small array of size `k` that you slide.
- "Answer 10^5 questions with `n` up to 10^6." Build all values once up to the largest `n`, store them in an array, and look each answer up.
- "Can you do `n = 10^18`?" Not with a loop. The rule can be written as a 3 × 3 matrix, and fast power on that matrix needs only about 60 steps.

**Reflection links a new idea to an old one: the recursion tree of Fibonacci from the lesson explains why the plain Tribonacci recursion explodes, and the two-variable loop, widened to three, fixes it.**
