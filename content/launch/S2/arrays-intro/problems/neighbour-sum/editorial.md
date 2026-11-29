## Problem

**We get the loudness of `n` houses in a row. For every house we must return the loudness of its left neighbour plus its right neighbour, where a missing neighbour counts as `0`, in a new array built by `neighbourSum(a)`.**

```text
Input                Output
6                    1 11 3 16 5 9
4 1 7 2 9 3
```

House 2 hears `4 + 7 = 11`. House 1 has no left neighbour, so it hears `0 + 1 = 1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get `n`, the **number of houses**, and then `n` **loudness values**, from the first house to the last.
- House `i + 1` sits in box `i`. Its neighbours are **box `i - 1` and box `i + 1`**. Its own box does **not** count.
- At the two ends one neighbour is missing, and **a missing neighbour counts as `0`**. This is important.
- We must **return a new array** of size `n`. The harness prints it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> neighbourSum(const vector<int>& a) {
    int n = a.size();
    vector<int> b(n);
    // fill b: box i gets the box before it plus the box after it
    return b;
}
```

We don't know the loop yet. But we know what goes in (the array `a`), what comes out (a new array `b`), and that two boxes of `a` are read for every box of `b`.

### Questions about the lane

- Can the lane be empty? **No**. There is at least 1 house.
- Can there be just 1 house? **Yes**. Then both neighbours are missing and the answer is `0`.
- How many houses at most? **Up to 10^5.**

### Questions about the loudness

- Can it be negative? **No**. It is from 0 to 10^5.
- Can it be zero? **Yes**. A quiet house.
- How big can a noise get? **At most `100000 + 100000 = 200000`.** A 32-bit `int` is enough.

> **Note:** The most useful question here is "what happens at the ends?". Box `i - 1` does not exist when `i = 0`, and box `i + 1` does not exist when `i = n - 1`. Every neighbour problem has these two edges.

### Questions about the output

- One line, `n` numbers, single spaces. The harness does this for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 1 7 2 9 3     ->  1 11 3 16 5 9
```

**Why this example?** Six houses with different values: both ends, and four middle houses. We can check every box by eye.

```text
100000          ->  0
```

**Why this example?** One house, no neighbours. Its own loudness is huge, but it must not appear in the answer.

```text
0 0 9 0 0       ->  0 9 0 9 0
```

**Why this example?** One loud house in the middle. Its two neighbours hear it, and the loud house itself hears nothing. This shows clearly that a box never adds itself.

We will use the first example for our hand run. Six houses are enough to see both ends and the middle.

Some observations:

- Each answer needs at most **two boxes** of `a`: the one before and the one after.
- Only the **first** and the **last** box need special care.
- The answer for box `i` must use the **original** `a[i - 1]`, not a changed one.

### Brute force

A safe idea that never leaves the array: for house `i`, look at every house `j` and add `a[j]` if `j` is exactly one step away.

```python
for i in range(n):
    total = 0
    for j in range(n):
        if j == i - 1 or j == i + 1:
            total += a[j]
    noise.append(str(total))
```

This is correct, and it never reads a box that does not exist. But it checks `n` houses to find at most `2`, so the work grows like `n^2`. For `10^5` houses that is `10^10` checks. We already know which two boxes we need.

### Optimal

We read those two boxes directly, but only when they exist. Start `left` and `right` at `0`, then:

```python
def neighbour_sum(a):
    n = len(a)
    b = [0] * n
    for i in range(n):
        left = 0
        if i > 0:
            left = a[i - 1]
        right = 0
        if i < n - 1:
            right = a[i + 1]
        b[i] = left + right
    return b
```

Let's run it by hand on `4 1 7 2 9 3`, where `n = 6`, starting from index `0`:

- `i = 0`: no left box, `left = 0`. `right = a[1] = 1`. `b[0] = 0 + 1 = 1`.
- `i = 1`: `left = a[0] = 4`, `right = a[2] = 7`. `b[1] = 11`.
- `i = 2`: `left = a[1] = 1`, `right = a[3] = 2`. `b[2] = 3`.
- `i = 3`: `left = a[2] = 7`, `right = a[4] = 9`. `b[3] = 16`.
- `i = 4`: `left = a[3] = 2`, `right = a[5] = 3`. `b[4] = 5`.
- `i = 5`: `left = a[4] = 9`. `i < n - 1` is false, so `right = 0`. `b[5] = 9`.

The answer is `1 11 3 16 5 9`, the expected output.

A wrong turn worth seeing: "Let's write the answer straight into `a`." At `i = 0`, `a[0]` becomes `1`. At `i = 1`, the left neighbour is now read as `1`, not `4`, so house 2 gets `1 + 7 = 8` instead of `11`. Every later house is wrong in the same way. **Lesson: when the next step still reads the old value, write your answers into a new array.**

> **Note:** Python hides a second trap. Without the `i > 0` check, `a[i - 1]` at `i = 0` is `a[-1]`, which Python reads as the **last** box. No error, just a wrong answer. Java stops with `ArrayIndexOutOfBoundsException`, and C++ quietly reads garbage.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `a[i - 1]` read only when `i > 0`? Yes.
- Is `a[i + 1]` read only when `i < n - 1`? Yes.
- Do `left` and `right` start at `0` in **every** step? Yes, inside the loop.
- Does `a[i]` itself stay out of the sum? Yes.
- Do we write into `b`, not `a`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: which boxes of `a` are read and which box of `b` is filled.

[[visual:neighbour-sum-dry-run]]

### What is the time complexity?

The loop runs once per house and each step does two checks and one addition, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` extra for the new array `b`. Here we really need it, because every step reads boxes that a later step also reads.

### Interesting observations

- The end boxes are the only special cases. Guarding them with `i > 0` and `i < n - 1` makes the middle work by itself.
- Starting `left` and `right` at `0` turns "the neighbour is missing" into "the neighbour is silent". One rule covers both ends.
- A new array keeps the input safe while we read it.

### Common mistakes

- Reading `a[i + 1]` at the last house, or `a[i - 1]` at the first, without a check.
- Writing the answer back into `a`, so the next house reads a new value as its neighbour.
- Skipping the two end houses to "stay safe". They each still have one real neighbour.
- Adding `a[i]` itself to the sum.

### Edge cases our tests check

A single house, two houses, three houses, a silent lane, one loud house in the middle, loud houses only at the two ends, every house equal, the biggest noise `200000`, and long lanes of `100000` houses.

### Interview follow-ups

- "Do it without a second array." Keep the old value of the left box in a variable `prev` before you overwrite `a[i]`.
- "Each house now hears neighbours up to 2 houses away." Use the same checks for `i - 2` and `i + 2`, or a small inner loop with a bounds check.

**Reflection links a new idea to an old one: an index has two edges, and every `i - 1` or `i + 1` needs a check at the edge it can cross.**
