## Problem

**We get the mess balances of `n` students. A function `resetNegatives(a)` must set every negative balance to 0 inside the caller's own array, and return how many it changed. `main` prints the count and then the array.**

```text
Input                       Output
8                           5
120 -45 0 -3 60 -200 -1 -7  120 0 0 0 60 0 0 0
```

Five balances are negative and become 0. The balance that was already 0 is not counted.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is 0 negative here?" sounds silly, and it is exactly what this problem tests.

Let's break the statement into its **key parts**:

- We get `n` **balances**. They can be negative, zero or positive.
- **Negative** means **strictly below 0**. 0 itself is not negative.
- The function does **two jobs**: it **changes the caller's array** and it **returns the count**.
- The count is printed **first**, the array **second**. The harness does the printing.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int resetNegatives(vector<int>& a) {
    int count = 0;
    // every negative box becomes 0 and is counted
    return count;
}
```

We don't know the loop yet. But we know the `&` makes `a` **`main`'s own vector**, and the count goes back through `return`.

### Questions about the list

- Can it be empty? **No**. At least 1 student.
- How long? **Up to 5·10^4.**
- Can two balances be equal? **Yes**. Each is its own box and is counted on its own.

### Questions about the balances

- Can a balance be negative? **Yes**. That is the whole point.
- Can a balance be exactly 0? **Yes**. It must not be counted.
- Range? **From -10^9 to 10^9.** `int` is enough; we never add balances.

> **Note:** Values that sit exactly on a rule's line, like 0 here or 40 in a pass mark, are where most wrong answers come from. Put one in your first test.

### Questions about the output

- Line 1: the count, which can be 0. Line 2: the balances, single spaces.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
120 -45 0 -3 60 -200 -1 -7   ->  5 / 120 0 0 0 60 0 0 0
```

**Why this example?** Positives, negatives and one 0 in the same list. Five boxes change and one box looks like it could.

```text
0 0 0 0                      ->  0 / 0 0 0 0
```

**Why this example?** Every balance is 0. Nothing changes and nothing is counted. Code that uses `<= 0` prints 4 here.

```text
5 10 15                      ->  0 / 5 10 15
```

**Why this example?** Nobody owes money. The count is 0 and the list comes back as it was.

We will use the first example for our hand run. It covers all three kinds of balance in eight boxes.

Some observations:

- Each box is decided by its own value only.
- A box that changes is also a box that is counted. So the change and the count go in **the same `if`**.
- After a box is set to 0, it is never looked at again, so the order of change and count inside the `if` does not matter here.

### Brute force

The most direct idea: count the negatives in one loop, then build a new list in a second loop.

```python
count = 0
for b in balances:
    if b < 0:
        count += 1
cleaned = []
for b in balances:
    if b < 0:
        cleaned.append(0)
    else:
        cleaned.append(b)
```

This is correct. But it walks the list twice, keeps a second list of `n` balances, and the caller's array itself never changes.

### Optimal

One pass over the caller's array, with the change and the count together:

```python
def reset_negatives(a):
    count = 0
    for i in range(len(a)):
        if a[i] < 0:
            a[i] = 0
            count += 1
    return count
```

Let's run it by hand on `120 -45 0 -3 60 -200 -1 -7`, starting from index 0:

- `i = 0`: `120 < 0` is false. Skip.
- `i = 1`: `-45 < 0`, so `a[1] = 0`, `count = 1`.
- `i = 2`: `0 < 0` is false. Skip, and do not count.
- `i = 3`: `-3 < 0`, so `a[3] = 0`, `count = 2`.
- `i = 4`: `60 < 0` is false. Skip.
- `i = 5`: `-200 < 0`, so `a[5] = 0`, `count = 3`.
- `i = 6`: `-1 < 0`, so `a[6] = 0`, `count = 4`.
- `i = 7`: `-7 < 0`, so `a[7] = 0`, `count = 5`.

The function returns `5`, and `main`'s array is `120 0 0 0 60 0 0 0`.

A wrong turn worth seeing: the count can be right while the array is wrong. In C++, `int resetNegatives(vector<int> a)` without `&` counts 5 correctly, but the zeros land in a copy and `main` prints `120 -45 0 -3 60 -200 -1 -7`. In Java the same thing happens with `a = Arrays.copyOf(a, a.length);` at the top of the method: the method now works on a new array, and `main`'s arrow still points to the old one. The other slip is `<= 0`: the array comes out right, because 0 becomes 0, but box 2 is counted and the answer is 6. **Lesson: when a function gives two answers, check both of them; one being right proves nothing about the other.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the test `< 0`, not `<= 0`? Yes.
- Does the C++ parameter have `&`? Yes.
- In Java, do we never write `a = ...`? Yes.
- Are `a[i] = 0` and `count++` inside the same `if`, and is `count` returned? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is a negative balance that becomes 0, and the count grows with it. The box holding 0 is skipped.

[[visual:reset-negatives-dry-run]]

### What is the time complexity?

One loop over `n` balances, constant work each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: `i` and `count`. The brute force kept a second list, `O(n)`.

### Interesting observations

- The count travels by `return`, the zeros travel through the shared array. Two answers, two roads.
- A bug in one road does not show in the other. That is why our tests check the count and the array together.
- "Negative" and "not positive" are different words: 0 is in the second group but not the first.

### Common mistakes

- No `&` in C++, so the array is unchanged while the count looks fine.
- `a = ...` in Java, which changes only the method's own arrow.
- `<= 0`, which counts the zeros.

### Edge cases our tests check

One balance of `-1`, one balance of `0`, every balance 0, no negatives, every balance negative, many zeros mixed in, the extremes `-1000000000` and `1000000000`, and `50000` students.

### Interview follow-ups

- "Also return the total money forgiven." That is a second answer: an `int&` (better, a `long long&`, since the total can pass `2·10^9`) in C++, or an array of two numbers in Java.
- "Do not change the array; return a cleaned copy." Take `const vector<int>& a`, build and return a new vector.

**Reflection links a new idea to an old one: an `if` with a count is old, and the new habit is to ask which answers travel through `return` and which through the caller's boxes.**
