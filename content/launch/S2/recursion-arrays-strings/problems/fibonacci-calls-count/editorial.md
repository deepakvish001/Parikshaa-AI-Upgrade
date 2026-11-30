## Problem

**For each `n`, print `fib(n)` and the number of calls that the plain recursive `fib` makes to find it.**

```text
Input    Output
3        2 5
3        1 1
1        0 1
0
```

`fib(3)` calls `fib(2)` and `fib(1)`, and `fib(2)` calls `fib(1)` and `fib(0)`. That is 5 calls in all, and the answer is 2. For `n = 1` and `n = 0` there is only the first call, a base case.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask before you code. "Does the first call count?" and "do the base-case calls count?" decide the whole answer here, and both answers are **yes**.

Let's break the statement into its **key parts**:

- We get `t` **questions**, one `n` per line.
- For each, we print **two numbers**: `fib(n)` and the **number of calls**.
- A call counts **every time `fib` starts running**: the first call, the inner calls and the base cases. This is important.
- The counter must start again from 0 for **each question**.

Before any logic, let's write the shape of the code:

```cpp
long long calls = 0;

long long fib(int n) {
    // count this call
    // base case: n <= 1
    // recursive case: fib(n - 1) + fib(n - 2)
}
```

We know the recursion from the lesson. The new part is counting correctly.

### Questions about the input

- Can `n` be 0? **Yes.** `fib(0) = 0`, and it takes 1 call.
- How big can `n` be? **30.**
- How many questions? **At most 10.**

### Questions about the output

- How big is `fib(30)`? **832040**, it fits in an `int`.
- How many calls for `n = 30`? **2692537**, about 2.7 million. It still fits in an `int`, but we use 64-bit to be safe.
- How deep does the stack go? **At most 30 frames**, because each call goes at most one level down at a time.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0   ->  0 1
```

**Why this example?** The smallest input. Only the first call runs, and it is a base case. Code that forgets to count base cases prints 0 calls here.

```text
4   ->  3 9
```

**Why this example?** It is small enough to draw the whole tree on paper: `fib(4)` calls `fib(3)` and `fib(2)`, and the tree has 9 boxes.

```text
29  ->  514229 1664079
```

**Why this example?** It shows how fast the count grows: `n` went up by 25 and the calls went from 9 to more than a million and a half.

We will use `n = 3` for our hand run.

Some observations:

- Every call either is a base case (a **leaf** of the tree) or makes exactly **two** calls.
- `calls(n) = 1 + calls(n - 1) + calls(n - 2)`: one for this call, plus all the calls made inside the two smaller ones.
- The count grows almost like the Fibonacci numbers themselves: in fact `calls(n) = 2 · fib(n + 1) - 1`.

### Brute force

The direct idea is to write the recursion for the count as its own function:

```python
def count_calls(n):
    if n <= 1:
        return 1
    return 1 + count_calls(n - 1) + count_calls(n - 2)
```

This is correct, but it runs the same huge tree a second time, just to count it. With `fib` and `count_calls` both, every question does double the work.

### Optimal

Let's count **while** we compute. A global counter `calls` goes up by 1 at the very start of `fib`, before the base case check. Then every call is counted exactly once, whatever kind it is.

```python
def fib(n):
    global calls
    calls += 1
    if n <= 1:
        return n
    total = fib(n - 1) + fib(n - 2)
    return total
```

The **base case** `n <= 1` returns `n`, so `fib(0) = 0` and `fib(1) = 1`. The **recursive case** uses the **leap of faith**: trust that `fib(n - 1)` and `fib(n - 2)` return the right values and count their own calls. We only add them, and the counter already holds everything.

Let's run it by hand on `n = 3`, starting from the first call:

```text
fib(3)            calls = 1
  fib(2)          calls = 2
    fib(1) -> 1   calls = 3
    fib(0) -> 0   calls = 4
  fib(2) returns 1
  fib(1) -> 1     calls = 5
fib(3) returns 2
```

- `fib(3)` counts itself (1) and calls `fib(2)`.
- `fib(2)` counts itself (2) and calls `fib(1)`, which counts (3) and returns 1, then `fib(0)`, which counts (4) and returns 0.
- `fib(2)` returns 1. `fib(3)` now calls `fib(1)`, which counts (5) and returns 1.
- `fib(3)` returns 1 + 1 = 2. We print `2 5`.

> **Note:** The stack here is never more than 3 frames deep, but there were 5 calls. Depth and number of calls are different things. The depth is `n`; the number of calls is about `1.6^n`.

A wrong turn worth seeing: count only when a call reaches a base case. For `n = 3` that gives 3, not 5, because the two inner calls `fib(3)` and `fib(2)` are never counted. **Lesson: put the counter on the first line of the function, before any `if`, so no kind of call can skip it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `calls` increased before the base case check? Yes, first line.
- Is `calls` set to 0 before each question? Yes, in `main`.
- Does `fib(0)` return 0 and not 1? Yes, `return n`.
- Is the counter a 64-bit number? Yes, `long long` / `long`.

[[code-tabs]]

Notice how short this part is. The real work was deciding what counts as a call.

## Testing / Reflection

Let's watch the code on the first sample: the five calls of `fib(3)`, then the single calls for `n = 1` and `n = 0`.

[[visual:fibonacci-calls-count-dry-run]]

### What is the time complexity?

One question makes `calls(n)` calls with `O(1)` work each, about `1.6^n`. For `n = 30` that is 2.7 million, so the time complexity is `O(1.6^n)` per question: fine for 30, hopeless for 60.

### What is the space complexity?

The stack holds at most `n` frames, so `O(n)`. The tree is huge, but only one path of it is on the stack at any moment.

### Interesting observations

- `calls(n) = 2 · fib(n + 1) - 1`. The tree has `fib(n + 1)` leaves and one less inner call.
- `fib(n - 2)` is computed twice inside `fib(n)`, `fib(n - 3)` three times, and so on. That repeated work is the whole cost.
- The two-variable loop finds `fib(30)` in 30 steps instead of 2.7 million calls. In S6, memoization does the same for recursion.

### Common mistakes

- Counting only the base-case calls (the leaves).
- `fib(0) = 1`: every answer shifts by one place.
- Forgetting to reset `calls` between questions, so the second answer also holds the first one's calls.

### Edge cases our tests check

`n = 0` and `n = 1` (one call each), `n = 2` (the first tree with inner calls), the same `n` asked many times (to catch a missing reset), and ten questions with `n = 30`, the largest count.

### Interview follow-ups

- "How many calls for `n = 50`?" About 4 · 10^10: too many to run, but the formula `2 · fib(51) - 1` answers at once.
- "How many times is `fib(1)` called inside `fib(n)`?" Exactly `fib(n)` times, for `n ≥ 1`.

**Reflection links a new idea to an old one: a counter on the first line turns the recursion tree from a picture in the lesson into a number we can print, and the number shows why the loop wins.**
