## Problem

**For each pair `n k`, print `n, n − k, n − 2k, ...` while the value is above 0, using a recursive function `countDown(n, k)`.**

```text
Input      Output
3          10 7 4 1
10 3       12 8 4
12 4       5
5 5
```

From 10, taking 3 each hour gives 7, 4, 1; the next value would be −2, so the line stops at 1. From 12 in steps of 4 we reach 0, and 0 is not written.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In this problem one question, "what happens at the end?", decides whether the program stops at all.

Let's break the statement into its **key parts**:

- We get `t` **days**; each day is a pair `n k`.
- We print `n`, then keep **subtracting `k`**.
- We print a value **only if it is above 0**. Not 0, not negative.
- Each day's readings go on **one line**, with single spaces.
- The function `countDown` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void countDown(long long n, long long k, string &line) {
    // base case: the tank is empty
    // otherwise: write n, then the rest
}
```

We don't know every line yet. But we know it adds readings to `line`, and that it calls itself with a smaller `n`.

### Questions about the input

- Is `k` always at least 1? **Yes**. So `n` really gets smaller every call.
- Does `k` always divide `n`? **No**. That is the main trap.
- How big can `n` and `k` be? **Up to 10^9.** We use `long long` / `long` so that `n − k` and the bigger numbers stay safe.
- How many readings in one line? **At most 5000**, so the recursion is at most about 5000 frames deep.

### Questions about the output

- Is the first reading always `n` itself? **Yes**, because `n ≥ k ≥ 1` means some water is there at 6 o'clock.
- Is there a space at the end of a line? **No**.

> **Note:** "Does `k` always divide `n`?" looks like a maths question, but here it is a question about the base case. If it always did, the values would hit 0 exactly. It does not, so the base case must catch values that **jump past** 0.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 5    ->  5
```

**Why this example?** It is the smallest: one reading, then the tank is exactly empty.

```text
12 4   ->  12 8 4
```

**Why this example?** `k` divides `n`, so the values end at exactly 0. It checks that 0 is not written.

```text
10 3   ->  10 7 4 1
```

**Why this example?** `k` does not divide `n`, so after 1 the next value is −2. It checks that the program stops even when 0 is never reached.

We will use `10 3` for the hand run: it is the case where a careless base case breaks.

Some observations:

- `countDown(10, 3)` is "write 10, then do `countDown(7, 3)`". The problem contains a smaller copy of itself.
- The value goes down by `k ≥ 1` every call, so it must become `≤ 0` some time.
- The readings are written **before** the call, because the first reading is the biggest.

### Brute force

The most direct idea is a `while` loop:

```python
while n > 0:
    line.append(n)
    n -= k
```

It is correct. Notice the loop condition `n > 0`: it already tells us the base case of the recursion.

### Optimal

Let's use the **leap of faith**. Suppose `countDown(n − k, k)` already writes all the readings that start from `n − k`. Then `countDown(n, k)` only has to write `n` first.

- **Base case:** `n <= 0`. The tank is empty; write nothing and return.
- **Recursive case:** write `n`, then call `countDown(n − k, k)`.

```python
def count_down(n, k, line):
    if n <= 0:
        return
    line.append(n)
    count_down(n - k, k, line)
```

Let's run it by hand on `10 3` and draw the call stack:

```text
count_down(10, 3)  writes 10
  count_down(7, 3)  writes 7
    count_down(4, 3)  writes 4
      count_down(1, 3)  writes 1
        count_down(-2, 3)  base case: -2 <= 0, returns
```

The writing happens on the way down, so the order is 10, 7, 4, 1. On the way back up, the frames have nothing left to do and simply return.

> **Note:** The base case is `n <= 0`, not `n == 0`. The first one catches both endings: landing exactly on 0 (`12 4`) and jumping past it (`10 3`).

A wrong turn worth seeing: write the base case as `n == 0`, because "the tank is empty at 0".

```python
def count_down(n, k, line):
    if n == 0:
        return
    line.append(n)
    count_down(n - k, k, line)
```

For `12 4` it works. For `10 3` it goes 10, 7, 4, 1, −2, −5, −8, ... and never meets 0. Every call adds a frame, the stack fills up, and the program crashes with a stack overflow. **Lesson: the base case must cover every way the input can become small, not only the one you expect.** The opposite mistake, `n < 0`, stops in time but writes an extra `0` when `k` divides `n`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case catch values **below** 0, not only 0? Yes, `n <= 0`.
- Does every call get smaller? Yes, by `k ≥ 1`.
- Is `n` written **before** the call? Yes, so the biggest reading is first.
- Are the readings separated by single spaces, with no space at the end? We add a space only before a reading that is not the first.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each reading on the way down, and the base case that stops it.

[[visual:count-down-dry-run]]

### What is the time complexity?

One call per reading plus one base call: `⌈n / k⌉ + 1` calls, each `O(1)` apart from writing the number. The time complexity is `O(n / k)` per day, and at most 50,000 readings in all.

### What is the space complexity?

The stack holds `⌈n / k⌉ + 1` frames at its deepest, so `O(n / k)`, at most about 5000 here.

### Interesting observations

- The number of readings is `⌈n / k⌉`: for `10 3` that is 4, for `12 4` it is 3.
- The work is done **before** the call, so the frames have nothing to do on the way back. This kind of recursion is easy to turn into a loop.
- A base case written as `<=` instead of `==` is one character, and it is the difference between an answer and a crash.

### Common mistakes

- Base case `n == 0`: never stops when `k` does not divide `n`.
- Base case `n < 0`: writes an extra `0` when `k` divides `n`.
- A space after the last reading.
- Using `int` for `n` and `k` "because they fit": they do here, but `long long` keeps `n − k` safe if the limits grow.

### Edge cases our tests check

`k = n` (one reading), `k = 1` (5000 readings), `k` dividing `n` and not dividing it, values up to 10^9, and 1000 days in one test.

### Interview follow-ups

- "Print the readings from smallest to biggest." Move the write after the call.
- "Return how many readings there are, without printing." Return `0` in the base case and `1 + countDown(n − k, k)` otherwise.

**Reflection links a new idea to an old one: the loop condition `while n > 0` and the base case `if n <= 0: return` are the same test, written from opposite sides.**
