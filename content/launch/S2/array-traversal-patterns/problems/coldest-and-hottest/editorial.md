## Problem

**We get `n` sensor readings. In one walk, one function must find the smallest and the largest reading and hand both back: through two reference parameters in C++, or as a small array in Java.**

```text
Input                      Output
7                          -40 50
12 -3 25 -40 31 8 50
```

The coldest reading is `-40` and the hottest is `50`, which is the very last reading.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the sign of the values decides how the two answers must start.

Let's break the statement into its **key parts**:

- We get `n`, the **number of readings**, and then `n` **readings**.
- We need **two answers**: the **smallest** and the **largest**.
- Both must come from **one function** and **one walk**. A function returns only one value, so this is important: in C++ we write into two `long long&` parameters, in Java we return a `long[]` with two boxes.
- Readings can be **negative, zero or positive**.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void coldestAndHottest(const vector<long long>& a, long long& lo, long long& hi) {
    // set lo and hi to a safe start
    // walk the array and update both
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (two numbers through `lo` and `hi`), and that `main` sees whatever we assign to them.

### Questions about the readings

- Can there be no readings? **No**. At least 1.
- How many? **Up to 10^5.**
- Can readings repeat? **Yes**.

### Questions about the values

- Can a reading be negative? **Yes**, down to `-10^9`.
- Can every reading be positive? **Yes**. Remember this one.
- Do we need 64 bits? **No** for the values, which fit in `int`, but `long long` costs nothing here and matches the starter.

> **Note:** Every "yes" above is a test case waiting for you. "All positive" breaks a minimum that starts at 0; "all negative" breaks a maximum that starts at 0.

### Questions about the output

- One line: the smallest, a space, the largest. With one reading, the same number twice.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 -3 25 -40 31 8 50   ->  -40 50
```

**Why this example?** A mix of signs, and both answers keep changing during the walk. The hottest reading is the last one, so it also checks that the loop reaches the end.

```text
700000000 1000000000 650000000   ->  650000000 1000000000
```

**Why this example?** Every reading is positive and large. The coldest answer must still be one of the readings, not `0`.

```text
5                      ->  5 5
```

**Why this example?** One reading. It is both answers, and the loop over the other boxes runs zero times.

We will use the first example for our hand run. It has seven readings, and `lo` and `hi` both move more than once.

Some observations:

- Each answer alone is the max/min pattern from the lesson. We just run two of them side by side.
- Box 0 is a real reading, so it is a safe start for **both** answers.
- A reading can change `lo`, change `hi`, or change neither. It cannot change both, because `lo <= hi` always.

### Brute force

The direct idea: two walks. One finds the smallest, one finds the largest.

```python
lo = a[0]
for x in a:
    if x < lo:
        lo = x
hi = a[0]
for x in a:
    if x > hi:
        hi = x
```

This is correct. But it reads every box twice and repeats the loop. The task asks for one walk, and one walk is enough.

### Optimal

One loop, **two variables**. Start `lo = a[0]` and `hi = a[0]`. For every `i` from `1` to `n - 1`, compare `a[i]` with both.

```python
def coldest_and_hottest(a):
    lo = a[0]
    hi = a[0]
    for i in range(1, len(a)):
        if a[i] < lo:
            lo = a[i]
        if a[i] > hi:
            hi = a[i]
    return lo, hi
```

In C++ the function is `void` and the last line is not needed: assigning to `lo` and `hi` already changes the caller's variables, because they are references. In Java we finish with `return new long[] {lo, hi};`.

Let's run it by hand on `12 -3 25 -40 31 8 50`, starting from index 0:

- Start: `lo = 12`, `hi = 12`.
- `i = 1`, `-3`: `-3 < 12`, so `lo = -3`.
- `i = 2`, `25`: `25 > 12`, so `hi = 25`.
- `i = 3`, `-40`: `-40 < -3`, so `lo = -40`.
- `i = 4`, `31`: `31 > 25`, so `hi = 31`.
- `i = 5`, `8`: neither smaller than `-40` nor bigger than `31`. No change.
- `i = 6`, `50`: `50 > 31`, so `hi = 50`. The loop ends.

The answer is `-40 50`.

A wrong turn worth seeing: we start `lo = 0` because "0 is small". On `700000000 1000000000 650000000` no reading is below 0, so `lo` never moves and we print `0 1000000000`. The number 0 is not even in the input. **Lesson: start both answers from a real box, `a[0]`.**

A second wrong turn: the loop runs while `i < n - 1`. On the first example it stops after `i = 5`, so `50` is never seen and we print `-40 31`. **Lesson: check the last step of every loop by hand: here it must read `a[n - 1]`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `lo` and `hi` both start at `a[0]`? Yes.
- Does the loop run while `i < n`, so the last box is read? Yes.
- Do we use two separate `if`s, so each answer gets its own check? Yes.
- C++: are `lo` and `hi` declared as `long long&`, so `main` sees the change? Yes. Java: do we return both in one array? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in choosing the start and checking the ends.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which reading moves `lo` and which moves `hi`.

[[visual:coldest-hottest-dry-run]]

### What is the time complexity?

One walk with two comparisons per box, so the time complexity is `O(n)`. Two walks would also be `O(n)`, just with more work.

### What is the space complexity?

`O(1)` extra: two variables, plus a two-box array in Java.

### Interesting observations

- Two answers in one walk is just two patterns sharing one loop.
- A function can give back more than one value: through references in C++, through a returned array in Java, through a tuple in Python.
- The difference `hi - lo` is the range of the test, and it can reach `2 · 10^9`, which does not fit in an `int`. Good thing we used `long long`.

### Common mistakes

- Starting `lo` (or `hi`) at 0.
- Stopping the loop at `n - 1` and missing the last reading.
- Using `<=` and `>=` instead of `<` and `>`. Here it does no harm, because we print only values, but the moment you also keep indexes it changes which tie is reported.
- In C++, taking `lo` and `hi` by value (`long long lo`), so `main` never sees the answers.

### Edge cases our tests check

One reading, all equal, all positive with the minimum last, all negative with the maximum last, all zeros, rising and falling readings, both extremes `-10^9` and `10^9`, and long inputs.

### Interview follow-ups

- "Also return where the coldest and hottest readings are." Keep two indexes instead of two values.
- "Return the range `hi - lo`." Compute it after the walk, in 64 bits.

**Reflection links a new idea to an old one: two answers in one walk are two old patterns sharing a loop, and a function can hand both back.**
