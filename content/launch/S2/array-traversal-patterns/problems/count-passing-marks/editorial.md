## Problem

**We get `t` batches. For each one we get the marks and a pass mark `p`, and a function `countPassing(a, p)` must return how many marks are at least `p`. Each batch is counted on its own.**

```text
Input                  Output
2                      4
6 40                   2
55 40 32 78 39 90
4 33
33 10 100 32
```

In batch 1, `55`, `40`, `78` and `90` reach `40`, so `4`. In batch 2, `33` and `100` reach `33`, so `2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Does a mark equal to the pass mark pass?" is a one-word question that changes one character of the code.

Let's break the statement into its **key parts**:

- The input has **many test cases**. Each one is a batch with its own `n`, its own `p` and its own marks.
- For one batch we must **return a count**: how many marks are **at least** `p`.
- **Equal passes.** A mark of exactly `p` is a pass, so the test is `>=`.
- **Each batch starts from 0.** The count of batch 1 has nothing to do with batch 2.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countPassing(const vector<int>& a, int p) {
    int count = 0;
    // add 1 for every mark that passes
    return count;
}
```

We don't know the loop yet. But we know what goes in (one batch of marks and its `p`), what comes out (one count), and that `count` is created fresh inside the function.

### Questions about the test cases

- How many batches? **Up to 10^4.**
- How many marks in total? **Up to 10^5**, over all batches together.
- Can a batch be empty? **No**. At least 1 student.

### Questions about the marks and p

- Range of a mark? **0 to 100.**
- Range of `p`? **0 to 100.** With `p = 0` everyone passes; with `p = 100` only full marks pass.
- Does equal pass? **Yes**.

> **Note:** The sum of `n` is at most `10^5`, so one walk per batch is fast. Constraints like "the sum over all test cases" tell you the total work, not the work of one case.

### Questions about the output

- One line per batch, in input order. The answer can be `0`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
p = 40:  55 40 32 78 39 90   ->  4
```

**Why this example?** A normal batch with one mark exactly at `40` and one just below at `39`. It checks the `>=` rule from both sides.

```text
p = 50:  50 50 49 51 0       ->  3
```

**Why this example?** Two marks sit exactly on the pass mark. With `>` we would get `1` instead of `3`.

```text
p = 60:  70 80   (three batches like this)   ->  2, 2, 2
```

**Why this example?** The same batch three times must give the same answer three times. If the count is not reset, we see `2, 4, 6`.

We will use the first sample for our hand run: two batches, so we also see the counter start again.

Some observations:

- Counting is a **sum of 1s**: start at `0`, add `1` for every box that passes the test.
- Every mark must be looked at, so one batch costs `O(n)`.
- The test is one line, `a[i] >= p`. Everything else is the counting pattern from the lesson.

### Brute force

A direct idea: collect the passing marks into a new list and print how long it is.

```python
passed = [m for m in marks if m >= p]
print(len(passed))
```

This is correct. But it builds a whole list only to count it, so it uses `O(n)` extra memory. We only need the number.

### Optimal

We use the **counting pattern**: a counter that starts at `0`, and `+1` when the test passes.

```python
def count_passing(a, p):
    count = 0
    for i in range(len(a)):
        if a[i] >= p:
            count += 1
    return count
```

`count` is a **local variable**. It is created every time the function is called, so every batch starts from `0` by itself. Let's run it by hand on batch 1, `55 40 32 78 39 90` with `p = 40`, starting from index 0:

- `i = 0`: `55 >= 40`, so `count = 1`.
- `i = 1`: `40 >= 40`, so `count = 2`. This is the equal case.
- `i = 2`: `32 >= 40`? No.
- `i = 3`: `78 >= 40`, so `count = 3`.
- `i = 4`: `39 >= 40`? No.
- `i = 5`: `90 >= 40`, so `count = 4`. Return `4`.

Batch 2 is a new call, so `count` starts at `0` again: `33 >= 33` gives `1`, `10` and `32` fail, `100` gives `2`. Return `2`.

A wrong turn worth seeing: we write `a[i] > p`. In batch 1 the mark `40` no longer counts, and we print `3`. **Lesson: read "at least" as `>=` and "more than" as `>`, and test a value exactly on the line.**

A second wrong turn: we keep the counter outside, as a global or before the test-case loop, because "it is the same counter anyway". Then batch 2 starts from `4` and prints `6`. **Lesson: a counter lives exactly as long as the thing it counts. One batch, one counter.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `count` declared inside the function, so it starts at `0` in every call? Yes.
- Is the test `>=`? Yes.
- Does the loop visit every box from `0` to `n - 1`? Yes.
- Does the harness call the function once per test case and print each answer on its own line? Yes, that part is given.

[[code-tabs]]

Notice how short this part is. The real work was in the two small rules: equal passes, and every batch starts from 0.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each passing mark adds one, and the second batch starts again.

[[visual:count-passing-dry-run]]

### What is the time complexity?

Each batch is one walk, so a batch costs `O(n)`. Over all test cases the time complexity is `O(sum of n)`, which is at most `10^5` steps.

### What is the space complexity?

`O(1)` extra besides the marks: one counter.

### Interesting observations

- Counting is a sum of 1s. The same shape counts evens, negatives, or values in a range: only the `if` changes.
- Where a variable is declared decides how long it lives. A local counter resets itself for free.
- `p = 0` and `p = 100` are the two extreme lines: everyone passes, or only full marks pass.

### Common mistakes

- `>` instead of `>=`, which fails every student who scores exactly `p`.
- A counter outside the test-case loop that is never reset.
- Reading the marks of all batches into one array and counting over the wrong part of it.

### Edge cases our tests check

One student on each side of `p`, every mark equal to `p`, `p = 0` and `p = 100`, a batch where nobody passes, the same batch repeated, `10000` tiny batches, and one batch of `100000` marks.

### Interview follow-ups

- "Also print how many failed." That is `n - count`, no second walk needed.
- "Count the students between two marks `lo` and `hi`." Change the test to `a[i] >= lo && a[i] <= hi`.

**Reflection links a new idea to an old one: counting is the sum pattern with 1s, and a fresh local counter is what keeps test cases apart.**
