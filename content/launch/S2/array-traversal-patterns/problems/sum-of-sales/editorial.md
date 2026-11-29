## Problem

**We get the sales of `n` days. We must return their total from a function `totalSales(a)`, and the total can be far bigger than a 32-bit `int` can hold.**

```text
Input                          Output
6                              49600
4500 0 12000 7800 300 25000
```

`4500 + 0 + 12000 + 7800 + 300 + 25000 = 49600`. Day 2 sold nothing, so it adds nothing.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "how big can the answer get?", decides the data type.

Let's break the statement into its **key parts**:

- We get `n`, the **number of days**, and then `n` **sales numbers**, one per day.
- We must **return one number**: the sum of all of them. The harness prints it.
- **Every day counts**, including day 1 and the last day. Missing one end is the classic slip.
- The answer can be **very big**. This is the important part of this problem.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long totalSales(const vector<long long>& a) {
    long long total = 0;
    // add every box of a to total
    return total;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (one 64-bit number), and where the total starts.

### Questions about the days

- Can there be no days? **No**. There is at least 1 day.
- How many days? **Up to 10^5.**
- Does the order matter? **No**. Adding in any order gives the same total.

### Questions about the sales

- Can a sale be 0? **Yes**. A slow day sells nothing.
- Can a sale be negative? **No**.
- How big is one sale? **Up to 10^9.** That fits in an `int`, which goes up to `2147483647`.

### Questions about the output

- How big can the total get? **Up to 10^5 · 10^9 = 10^14.** That does **not** fit in an `int`. We need `long long` in C++ and `long` in Java. Python integers grow on their own, and in JavaScript a `Number` is exact up to about `9 · 10^15`, so `10^14` is safe.

> **Note:** "Each value fits, so the sum fits" is a trap. Always multiply the biggest value by the biggest count before you pick a type.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4500 0 12000 7800 300 25000   ->  49600
```

**Why this example?** A normal month: different numbers, one zero day, nothing too big. We can add it by hand.

```text
1000000000                    ->  1000000000
```

**Why this example?** One day only. The first day is also the last day, so a loop that starts or stops one box too early prints `0`.

```text
1000000000 1000000000 1000000000   ->  3000000000
```

**Why this example?** Only three days, yet the total is already bigger than `2147483647`. This is the smallest kind of test that breaks an `int` total.

We will use the first example for our hand run. It has six days, which is enough to see the pattern and small enough to keep in our head.

Some observations:

- The answer depends on **every** box, so we must look at all `n` of them. We cannot do better than `O(n)`.
- A sum is built one step at a time: the total after day `k` is the total after day `k - 1` plus day `k`.
- Before any day, the total is `0`. That is the natural start for a sum.

### Brute force

The most direct idea is what the shopkeeper does on paper: read the days one by one and keep a running total on the side.

```python
total = 0
day = 1
while day <= n:
    total = total + int(data[day])
    day += 1
```

This is correct, and it is already fast. But it counts days from `1` while the boxes of an array start at `0`, so it reads the input list with a shifted index. Inside a function that gets an array, we should count in boxes from the start.

### Optimal

We use the **sum pattern** from the lesson: start `total = 0`, walk `i` from `0` to `n - 1`, and add `a[i]` each time.

```python
def total_sales(a):
    total = 0
    for i in range(len(a)):
        total += a[i]
    return total
```

In C++ and Java the same loop is `for (int i = 0; i < n; i++) total += a[i];` with `total` declared as `long long` or `long`. Let's run it by hand on `4500 0 12000 7800 300 25000`, starting from index 0:

- `i = 0`: `total = 0 + 4500 = 4500`.
- `i = 1`: `total = 4500 + 0 = 4500`. A zero day changes nothing.
- `i = 2`: `total = 4500 + 12000 = 16500`.
- `i = 3`: `total = 16500 + 7800 = 24300`.
- `i = 4`: `total = 24300 + 300 = 24600`.
- `i = 5`: `total = 24600 + 25000 = 49600`. Now `i` becomes `6`, and `i < 6` is false, so the loop stops.

The answer is `49600`.

A wrong turn worth seeing: we write `int total = 0;` because each sale fits in an `int`. On the first sample that works. On `1000000000 1000000000 1000000000` the true total is `3000000000`, but an `int` cannot hold it. In Java it wraps around and prints `-1294967296`. In C++, signed overflow is undefined behaviour, so you cannot even trust what it prints. **Lesson: choose the type from the biggest possible answer, not from the biggest single value.**

A second wrong turn: starting the loop at `i = 1`, as if box 0 were special. Then day 1 is never added. On the first sample we get `45100` instead of `49600`, short by exactly `a[0] = 4500`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `total` a 64-bit type (`long long` / `long`)? Yes.
- Does `total` start at `0`? Yes.
- Does the loop start at `0` and run while `i < n`, so both ends are added? Yes.
- Do we return `total`, not print it inside the function? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the size of the answer.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which box is added and how the total grows.

[[visual:sum-of-sales-dry-run]]

### What is the time complexity?

The loop runs once per day and each step is one addition, so the time complexity is `O(n)`. Reading the input is also `O(n)`.

### What is the space complexity?

`O(1)` extra: one variable for the total. The array itself is the input.

### Interesting observations

- A sum is a running total: the value of `total` after step `i` is the sum of the first `i + 1` days.
- Zeros are harmless in a sum. They are a good test that nothing is skipped or double-counted.
- The data type is part of the solution. The loop is the same in every language; only C++ and Java need us to think about 64 bits.

### Common mistakes

- An `int` total. It passes small tests and fails the moment the sum passes `2147483647`.
- Starting the loop at `1`, which skips day 1.
- Writing `long long total = a[0] + a[1] + ...` by hand, or casting too late: in C++, `int x = 1000000000; long long s = x + x;` overflows before the value reaches `s`.

### Edge cases our tests check

One day with `0`, one day with `1000000000`, all zeros, a total of exactly `2147483647` and exactly `2147483648`, the big sale on the first or the last day, and long inputs of up to `100000` days.

### Interview follow-ups

- "Print the average sale too." Divide the 64-bit total by `n`, and decide with the interviewer whether to round down or keep decimals.
- "What if sales could be up to 10^18?" Then even 64 bits can overflow, and we would need a big-number type or a modulus.

**Reflection links a new idea to an old one: a sum is a loop you already know, plus one question about how big the answer can grow.**
