## Problem

**Print the triangle numbers `T(1), T(2), ..., T(n)` on one line, where `T(k) = T(k − 1) + k`, using one recursive function that prints each value on the way back up.**

```text
Input    Output
4        1 3 6 10
```

`T(1) = 1`, `T(2) = 1 + 2 = 3`, `T(3) = 3 + 3 = 6`, `T(4) = 6 + 4 = 10`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is about order: which value is printed first? The answer decides where the print goes.

Let's break the statement into its **key parts**:

- We get **one number** `n`.
- We print **`n` numbers**: `T(1)` first, `T(n)` last, on **one line**.
- `T(0) = 0` is the start, but it is **not printed**.
- **One recursive function** does both jobs: it returns `T(k)` and prints it.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long triangle(int k) {
    // base case: k == 0, return 0, print nothing
    // recursive case: get T(k - 1), add k, print T(k), return T(k)
}
```

We don't know every line yet. But we know it returns a number and prints a number, and that `main` calls it only once, with `n`.

### Questions about the input

- Can `n` be 1? **Yes**: the line is just `1`.
- How big can `n` be? **3000.** So the recursion is at most 3001 frames deep.
- How big is `T(3000)`? **4501500.** It fits in `int`, but `long long` / `long` is a safe habit for sums.

### Questions about the output

- Smallest first or biggest first? **Smallest first**: `T(1)`, then `T(2)`, ...
- Is `0` printed? **No.**
- One line, single spaces, no space at the end.

> **Note:** A value can be printed only after it is known. `T(k)` is known only **after** `triangle(k − 1)` has returned. That one fact puts the print in the right place.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  1
```

**Why this example?** It is the smallest. `triangle(1)` calls `triangle(0)`, gets 0, adds 1, prints 1.

```text
n = 4   ->  1 3 6 10
```

**Why this example?** It is short enough to trace every frame, and long enough to show the order of the prints.

```text
n = 10  ->  1 3 6 10 15 21 28 36 45 55
```

**Why this example?** It checks the pattern: each value grows by one more than the last growth (2, 3, 4, ...).

We will use `n = 4` for the hand run.

Some observations:

- `T(k)` needs `T(k − 1)`. So the work for `k` must wait until the smaller call is done.
- The frames return in the order `k = 1, 2, 3, ...`: the smallest finishes first.
- So printing **after** the call prints in increasing order, which is what we want.

### Brute force

The most direct idea: for each `k` from 1 to `n`, add `1 + 2 + ... + k` again with an inner loop.

```python
for k in range(1, n + 1):
    s = 0
    for i in range(1, k + 1):
        s += i
    print(s)
```

It is correct, but it adds the same numbers again and again: about `n²/2` additions. It also throws away `T(k − 1)` every time, when `T(k)` needs just one more addition.

### Optimal

Let's use the **leap of faith**. Suppose `triangle(k − 1)` already works: it prints `T(1), ..., T(k − 1)` and returns `T(k − 1)`. Then `triangle(k)` only has to add `k`, print the new value, and return it.

- **Base case:** `k == 0`. Return `0`. Print nothing.
- **Recursive case:** `before = triangle(k − 1)`, `t = before + k`, print `t`, return `t`.

```python
def triangle(k):
    if k == 0:
        return 0
    before = triangle(k - 1)
    t = before + k
    print(t)
    return t
```

Let's run it by hand on `n = 4` and draw the call stack:

```text
triangle(4)  waits
  triangle(3)  waits
    triangle(2)  waits
      triangle(1)  waits
        triangle(0)  base case, returns 0
      triangle(1)  t = 0 + 1 = 1, prints 1
    triangle(2)  t = 1 + 2 = 3, prints 3
  triangle(3)  t = 3 + 3 = 6, prints 6
triangle(4)  t = 6 + 4 = 10, prints 10
```

On the way down nothing happens: each frame waits for `T(k − 1)`. On the way up, every frame finds its value, prints it, and hands it down to the frame below. **One chain of calls computes all `n` values, each with one addition.**

> **Note:** This function returns a value **and** prints. The return value is what the frame below needs; the print is for us. Both happen after the call.

A wrong turn worth seeing: "print the big one, then handle the smaller ones".

```python
def rows(k):
    if k == 0:
        return
    print(triangle_value(k))
    rows(k - 1)
```

This prints on the way **down**, so for `n = 4` it gives `10 6 3 1`: reversed. And each `triangle_value(k)` is a whole new chain of calls, so it does `n²/2` additions again. **Lesson: when a value depends on the smaller call, print it after the call, and let one chain of calls do all the work.**

Another trap is the base case. Writing `T(1) = 0` because "the first is the base" makes every value one too small: `0 2 5 9`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `k == 0`, returning `0` without printing? Yes.
- Is the print **after** the recursive call? Yes, so the order is increasing.
- Does the function **return** `t`, so the frame below can use it? Yes.
- Is there no space at the end of the line? We put a space only before a value that is not the first.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the base case, then each frame finding and printing its value on the way back.

[[visual:triangle-dry-run]]

### What is the time complexity?

`n + 1` calls, each one addition and one print: the time complexity is `O(n)`. The brute force with an inner loop is `O(n²)`.

### What is the space complexity?

`n + 1` frames at the deepest point, so `O(n)` for the stack, plus the output line.

### Interesting observations

- The return value carries information **down** the stack (from `T(k − 1)` to `T(k)`), and the prints come out **in the order the frames finish**.
- Check with the formula: `T(k) = k(k + 1)/2`. `T(4) = 4 · 5 / 2 = 10`. We do not use it in the code, but it is a quick test.
- The difference between neighbours grows by one each time: 2, 3, 4, ... That is the `+ k`.

### Common mistakes

- Printing before the call: there is no value yet, or the order comes out reversed.
- Base case `T(1) = 0`: every value is one too small.
- Forgetting to `return t`: the frame below adds `k` to garbage (C++) or to `None` (Python).
- Calling `triangle(k)` separately for every `k` from `main`: correct, but `O(n²)`.

### Edge cases our tests check

`n = 1`, `n = 2`, small values up to 10, random sizes, and the largest `n = 3000` with the biggest value `4501500`.

### Interview follow-ups

- "Print them from `T(n)` down to `T(1)` with one chain of calls." Collect the values on the way up, then print the list backwards, or pass the values down with a second parameter.
- "Print the square numbers the same way." `S(k) = S(k − 1) + 2k − 1`.

**Reflection links a new idea to an old one: a running sum in a loop and this recursion both keep "the total so far"; in the recursion it travels back through the return values.**
