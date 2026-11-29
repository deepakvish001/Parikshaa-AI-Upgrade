## Problem

**We get `n` temperature readings and a range from `lo` to `hi`. A function `clampAll(a, lo, hi)` must change the caller's array so that every reading below `lo` becomes `lo` and every reading above `hi` becomes `hi`. It returns nothing.**

```text
Input                Output
8 10 50              10 23 50 10 10 50 50 10
5 23 61 10 -4 50 99 7
```

`5`, `-4` and `7` are too cold and become `10`. `61` and `99` are too hot and become `50`. The rest are already inside.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Are the bounds themselves inside the range?" decides between `<` and `<=`.

Let's break the statement into its **key parts**:

- We get `n` **readings** and two **bounds** `lo` and `hi`, with `lo ≤ hi`.
- A reading that is **too low** becomes **`lo`**, the lower bound. A reading that is **too high** becomes **`hi`**.
- Readings from `lo` to `hi`, **including both ends**, do not change.
- The function **returns nothing**, so the cleaning must happen **in the caller's boxes**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void clampAll(vector<int>& a, int lo, int hi) {
    // pull every box into the range lo..hi
}
```

We don't know the loop yet. But we know `a` must have `&`, while `lo` and `hi` can be plain copies: the function only reads them.

### Questions about the readings

- Can the list be empty? **No**. At least 1 reading.
- How long? **Up to 5·10^4.**
- Can a reading be negative? **Yes**. It is a cold storage.
- Range? **From -10^9 to 10^9**, so `int` is enough. We never add two readings.

### Questions about the bounds

- Is `lo ≤ hi` always? **Yes**.
- Can `lo` equal `hi`? **Yes**. Then every reading becomes that one value.
- Can the bounds be negative? **Yes**.

> **Note:** When a problem gives you two bounds, test a case where they are equal. It is the smallest range there is, and it shows quickly if the two got mixed up.

### Questions about the output

- One line, `n` readings, single spaces, in the same order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
lo 10, hi 50:  5 23 61 10 -4 50 99 7   ->  10 23 50 10 10 50 50 10
```

**Why this example?** It has readings below, inside and above the range, a negative reading, and both bounds themselves.

```text
lo 10, hi 20:  10 20 9 21              ->  10 20 10 20
```

**Why this example?** It sits right on the edges: the bounds stay, and one step outside each bound is pulled back.

```text
lo -20, hi -20:  -25 -20 0             ->  -20 -20 -20
```

**Why this example?** The bounds are equal. Every reading becomes `-20`, whatever it was.

We will use the first example for our hand run. It covers all three cases in eight boxes.

Some observations:

- Each box is decided by its own value and the two bounds. No box needs its neighbours.
- A reading cannot be both below `lo` and above `hi`, because `lo ≤ hi`. So an `if` and an `else if` are enough.
- The clamped value is always the **middle** one of `lo`, the reading and `hi`.

### Brute force

That last observation gives a direct idea: for each reading, sort the three numbers `lo`, reading, `hi`, and keep the middle one in a new list.

```python
result = []
for r in readings:
    trio = sorted([lo, r, hi])
    result.append(trio[1])
```

This is correct. Check it on `5`: sorted `5 10 50`, the middle is `10`. On `61`: sorted `10 50 61`, the middle is `50`. But it sorts three numbers for every reading, builds a second list, and does not change the caller's array at all.

### Optimal

We clean the caller's array **in place**, with an index loop:

```python
def clamp_all(a, lo, hi):
    for i in range(len(a)):
        if a[i] < lo:
            a[i] = lo
        elif a[i] > hi:
            a[i] = hi
```

Let's run it by hand on `5 23 61 10 -4 50 99 7` with `lo = 10`, `hi = 50`, starting from index 0:

- `i = 0`: `5 < 10`, so `a[0] = 10`.
- `i = 1`: `23` is inside. No change.
- `i = 2`: `61 > 50`, so `a[2] = 50`.
- `i = 3`: `10 < 10` is false and `10 > 50` is false. No change.
- `i = 4`: `-4 < 10`, so `a[4] = 10`.
- `i = 5`: `50` is inside. No change.
- `i = 6`: `99 > 50`, so `a[6] = 50`.
- `i = 7`: `7 < 10`, so `a[7] = 10`.

The array in `main` is now `10 23 50 10 10 50 50 10`.

A wrong turn worth seeing: in Java it feels natural to write `for (int x : a) { if (x < lo) x = lo; ... }`. It compiles and runs, but `x` is a **copy** of each box, a local variable of the loop. Changing `x` changes nothing in `a`, and the readings come out unchanged. It is the same idea as passing an `int` to a function: you get the value, not the box. C++ has the same trap with `for (int x : a)`, and the fix there is `for (int& x : a)`. **Lesson: to change an array, write to `a[i]` with an index, or to a reference; a plain loop variable is only a copy.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a reading below `lo` get `lo`, not `hi`? Yes.
- Do the bounds themselves stay, with `<` and `>`? Yes.
- Does the C++ parameter `a` have `&`? Yes.
- Do we write to `a[i]`, not to a loop copy? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: every frame is a reading that gets pulled into the range, up to `lo` or down to `hi`.

[[visual:clamp-readings-dry-run]]

### What is the time complexity?

One loop over `n` readings with at most two comparisons each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra. The brute force kept a second list, `O(n)`.

### Interesting observations

- `lo` and `hi` are passed by value, and that is right: the function never changes them, so a copy costs nothing and is safe.
- A for-each loop variable is a new local variable on every step. It has the box's value, not the box.
- Clamping is the same as taking the middle of three numbers.

### Common mistakes

- Swapping the bounds: a reading below `lo` set to `hi`.
- No `&` in C++, so a copy is cleaned.
- `for (int x : a)` and changing `x`, so nothing reaches the array.

### Edge cases our tests check

Readings on the bounds, one step outside each bound, `lo = hi`, negative ranges, the widest range from `-1000000000` to `1000000000`, every reading outside, and `50000` readings.

### Interview follow-ups

- "Also return how many readings were changed." Change `void` to `int` and count inside the two branches.
- "Clean a copy and keep the original." Take `const vector<int>& a` and return a new vector, or copy first and clamp the copy.

**Reflection links a new idea to an old one: the `if / else if` you already knew is the easy part, and the new care is to make sure your writes land in the caller's boxes.**
