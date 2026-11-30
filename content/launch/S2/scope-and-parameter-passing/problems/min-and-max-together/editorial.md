## Problem

**For each stall we get its daily profits, which can be negative. One function must give back two answers, the smallest and the biggest profit: in C++ through `int& lo, int& hi`, in Java as an array `{lo, hi}`.**

```text
Input                Output
2                    -18 40
4                    -9 -2
31 -18 27 40
3
-5 -9 -2
```

Stall 1 has a worst day of `-18` and a best day of `40`. Stall 2 lost money every day, so even its best day is `-2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can every value be negative?" decides how your answer must start.

Let's break the statement into its **key parts**:

- We get `t` stalls. Each has `n` days and `n` **profits**.
- We need **two answers** per stall, but a function has **only one return**. This is the real puzzle of the problem.
- The function must **not change** the list. In C++ we show that with `const vector<int>&`.
- Profits can be **negative**, and a stall can have just **1 day**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void minMax(const vector<int>& a, int& lo, int& hi) {
    // write the smallest value into lo and the biggest into hi
}
```

In Java the shape is `static int[] minMax(int[] a) { ... return new int[] {lo, hi}; }`. We don't know the loop yet, but we know how each language carries two answers back.

### Questions about the stalls

- Can a stall have 0 days? **No**. At least 1.
- How many numbers in all? **Up to 5·10^4**, over up to 10^4 stalls.
- Can two days be equal? **Yes**. Print the value once.

### Questions about the profits

- Can a profit be negative? **Yes**.
- Can every profit of a stall be negative? **Yes**. Then the best day is still negative.
- How big? **From -10^9 to 10^9.** That fits in a 32-bit `int`, and we never add numbers.

> **Note:** "Can all values be negative?" and "Can all values be positive?" are two questions. A start value of 0 fails one of them, whichever way you look.

### Questions about the output

- One line per stall: smallest, one space, biggest.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
31 -18 27 40   ->  -18 40
```

**Why this example?** Mixed signs, and neither answer is in box 0. We can check it by eye.

```text
-5 -9 -2       ->  -9 -2
```

**Why this example?** Every day is a loss. The best day is `-2`, and any code that starts `hi` at `0` prints `0`.

```text
7              ->  7 7
```

**Why this example?** One day only. The smallest and the biggest are the same box, and the loop over the rest runs zero times.

We will use the first sample, both stalls, for our hand run. Together they cover mixed signs and all negatives.

Some observations:

- The answer could be **any** box, so we must look at every box once: at least `O(n)`.
- The first value is **always a real candidate** for both answers. So it is the safe place to start.
- Each next value can only move `lo` **down** or `hi` **up**.

### Brute force

The most direct idea: sort a copy of the list. The first number is the smallest and the last is the biggest.

```python
days = sorted(profits)
print(days[0], days[-1])
```

This is correct. But sorting costs `O(n log n)` when we only need two values, and it makes a whole copy. In C++, sorting `a` itself is not allowed here, because the function gets `const vector<int>&` and must leave the list as it was.

### Optimal

One pass, with both answers starting at `a[0]`:

```python
def min_max(a):
    lo = a[0]
    hi = a[0]
    for i in range(1, len(a)):
        if a[i] < lo: lo = a[i]
        if a[i] > hi: hi = a[i]
    return lo, hi
```

In C++ the same loop writes `lo` and `hi`, which are **references to `main`'s variables**, so nothing needs to be returned. In Java the last line is `return new int[] {lo, hi};` and `main` reads `r[0]` and `r[1]`.

Let's run it by hand on stall 1, `31 -18 27 40`, starting from index 0:

- Start: `lo = hi = a[0] = 31`.
- `i = 1`: `-18 < 31`, so `lo = -18`. `-18 > 31` is false.
- `i = 2`: `27 < -18` is false. `27 > 31` is false. Nothing changes.
- `i = 3`: `40 < -18` is false. `40 > 31`, so `hi = 40`.

The answer is `-18 40`. For stall 2, `-5 -9 -2`: start `lo = hi = -5`; `-9` moves `lo` to `-9`; `-2` moves `hi` to `-2`. The answer is `-9 -2`.

A wrong turn worth seeing: many people start with `lo = 0` and `hi = 0`. On stall 2, no day is above `0`, so `hi` stays `0` and the output is `-9 0`, a best day the stall never had. Starting at a "big" made-up number such as `1000000` has the same problem when every value is above it. In C++ there is a quieter trap: write `int lo, int hi` without `&`, and the function finds the right answers in its **copies**, while `main` prints the `0 0` it started with. **Lesson: start from a real value, `a[0]`, and in C++ give out-parameters a `&`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `lo` and `hi` start at `a[0]`, not at `0`? Yes.
- Does the loop start at `1`, since box `0` is already counted? Yes.
- Are the C++ out-parameters `int& lo, int& hi`? Yes.
- Is `a` only read, never changed? Yes, it is `const`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `lo` and `hi` start at the first day of each stall, then each next day may move one of them.

[[visual:min-max-dry-run]]

### What is the time complexity?

Each value is looked at once with two comparisons, so the time complexity is `O(n)` per stall and `O(total)` over all stalls.

### What is the space complexity?

`O(1)` extra: just `lo` and `hi`. The brute force needed a sorted copy, `O(n)`.

### Interesting observations

- Two answers, three ways: C++ reference parameters, a small Java array, a Python or JavaScript pair. A small class with named fields is the next chapter.
- `const vector<int>&` is a promise: no copy is made, and the compiler stops any change to `a`.
- The first value is the only start that is always right, whatever the signs.

### Common mistakes

- Starting `lo` and `hi` at `0`.
- Starting at a made-up "big" number that is not big enough.
- Out-parameters without `&` in C++, so `main` never sees the answers.

### Edge cases our tests check

One day, all days equal, all negative, all positive, every value beyond `1000000` or below `-1000000`, both ends `-1000000000` and `1000000000`, and `10000` stalls in one test.

### Interview follow-ups

- "Also return on which day the minimum happened." Add a third out-parameter (C++) or a third array slot (Java), and update it with `lo`.
- "Can you do it with fewer comparisons?" Compare the values in pairs first, then the smaller one with `lo` and the bigger one with `hi`: about `3n/2` comparisons instead of `2n`.

**Reflection links a new idea to an old one: the min and max scan you already knew stays the same, and the new part is only how two answers travel back to the caller.**
