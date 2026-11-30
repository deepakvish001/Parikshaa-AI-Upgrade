## Problem

**A row of `n` lockers holds money, one amount per locker, at indexes `0` to `n - 1`. For each typed locker number `k`, print the money in locker `k`, or `INVALID` if there is no such locker. Write a function `isValidIndex(a, k)` that says whether `k` is a real index of `a`.**

```text
Input                Output
5                    450
120 0 450 75 300     INVALID
6                    INVALID
2                    120
5                    300
-1                   INVALID
0
4
7
```

There are 5 lockers, so the real numbers are `0, 1, 2, 3, 4`. Locker `2` holds `450`. Locker `5` sounds close, but the last locker is `4`. Locker `-1` and locker `7` do not exist at all.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is "can the index be wrong?", and the answer changes everything.

Let's break the statement into its **key parts**:

- We get `n` amounts and store them in an array `a`. Box `i` holds the money of locker `i`.
- Then we get `q` typed numbers. Each one is an index `k` that **may not exist**.
- For each `k` we print **one line**: `a[k]` if the box is real, else the word `INVALID`.
- The function we write does not print. It only answers **yes or no**: is `k` a real index?

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool isValidIndex(const vector<int>& a, int k) {
    // true if a has a box with index k, else false
}
```

The program around it already prints `a[k]` when the answer is yes. So the whole job of this function is to **protect** that one array access.

### Questions about the lockers

- Can there be just one locker? **Yes**, `n = 1`. Then the only real index is `0`.
- Can a locker hold `0` rupees? **Yes**. That is a real value, so we print `0`, never `INVALID`.
- Where do the indexes start? **At `0`**. The last one is `n - 1`, not `n`.

### Questions about the typed number

- Can `k` be negative? **Yes**, down to `-10^6`.
- Can `k` be equal to `n`? **Yes**, and this is the most common typo.
- Can `k` be much bigger than `n`? **Yes**, up to `10^6`.
- Can the same `k` come twice? **Yes**. We answer it every time.

> **Note:** "Can it be negative?" looks like a small question. Here it decides whether the program crashes. Java throws an exception on `a[-1]`, and Python does something even worse: it quietly reads the last box.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Take the array `120 0 450 75 300`, with `n = 5`.

```text
k = 2   ->  450
```

**Why this example?** It is the simplest case: a real locker in the middle. The check must say yes, and we read `a[2]`.

```text
k = 5   ->  INVALID
```

**Why this example?** `5` is equal to `n`. It is one step past the last box, which is `a[4]`. This is the border where off-by-one mistakes live.

```text
k = -1  ->  INVALID
```

**Why this example?** It is the border on the other side. Many people check only the top end and forget that a number can be too small.

We will use the first sample for our hand run, because it has all three kinds: real lockers, `k = n` and a negative `k`.

Some observations:

- The real indexes form one unbroken range: `0, 1, ..., n - 1`. There are no holes in it.
- So "is `k` real?" is the same as "is `k` inside that range?"
- A range has **two ends**, and a wrong number can fall off **either end**.

### Brute force

The most direct idea: walk all the boxes and see if one of them has index `k`.

```python
answer = "INVALID"
for i in range(n):
    if i == k:
        answer = str(a[i])
        break
```

This is correct, and it never touches a box that does not exist, because `i` always stays between `0` and `n - 1`. But for every typed number it may walk all `n` boxes. With `n` and `q` both up to `5·10^4`, that is up to `2.5·10^9` steps. Too slow, and also silly: we already know which indexes exist without walking.

### Optimal

Let's use the observation. `k` is real when it is **not below the first index** and **not past the last index**:

- not below the first index: `k >= 0`;
- not past the last index: `k <= n - 1`, which is the same as `k < n`.

**Both must be true at the same time**, so we join them with "and":

```python
def is_valid_index(a, k):
    n = len(a)
    return k >= 0 and k < n
```

Let's run it by hand on the first sample, starting from the first typed number, with `n = 5`:

- `k = 2`: `2 >= 0` yes, `2 < 5` yes. Valid, print `a[2] = 450`.
- `k = 5`: `5 >= 0` yes, `5 < 5` no. Print `INVALID`.
- `k = -1`: `-1 >= 0` no. Print `INVALID`. We do not even need the second check.
- `k = 0`: `0 >= 0` yes, `0 < 5` yes. Print `a[0] = 120`.
- `k = 4`: `4 >= 0` yes, `4 < 5` yes. Print `a[4] = 300`, the last box.
- `k = 7`: `7 < 5` no. Print `INVALID`.

The output is `450, INVALID, INVALID, 120, 300, INVALID`, the same as expected.

> **Note:** Always test a range check on four numbers: one below the first index (`-1`), the first index (`0`), the last index (`n - 1`) and one past it (`n`). These four catch almost every bounds bug.

A wrong turn worth seeing: a common first try is `return k < n`. It passes `k = 5` and `k = 7` correctly, so it looks fine. Then `k = -1` arrives. In Java, `a[-1]` throws `ArrayIndexOutOfBoundsException` and the program stops. In Python, `a[-1]` is legal: it means "the last box", so the screen shows `300` for a locker that does not exist. **Lesson: a range has two ends; write a check for each end.**

Another wrong turn: `k <= n`. It lets `k = 5` in, and `a[5]` is one past the end. In C++ this is not even an error message: the program reads whatever memory sits there and prints garbage.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we check **both** ends? `k >= 0` and `k < n`.
- Is it `< n` and not `<= n`? Yes, the last box is `n - 1`.
- Do we read `a[k]` **only after** the check says yes? The program does it inside the `if`.
- Does a locker with `0` rupees print `0`? Yes, the check looks at `k`, not at the value.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the two ends.

## Testing / Reflection

Let's watch the code on the first sample, one typed number at a time: which numbers pass the check, and what the screen shows.

[[visual:safe-index-dry-run]]

### What is the time complexity?

Each typed number needs two comparisons and at most one array read, so it is `O(1)` per number. Reading the input is `O(n + q)`, so the time complexity is `O(n + q)` overall.

### What is the space complexity?

`O(n)` for the array of amounts. The check itself uses `O(1)` extra.

### Interesting observations

- The check **guards** the array access. The rule "check, then touch" is how safe programs read user input.
- The same bug behaves differently in each language: Java stops with an exception, C++ prints garbage, Python gives a wrong value. Only Java tells you loudly.
- In C++, comparing `k < a.size()` with a negative `int` turns `k` into a huge unsigned number, so it happens to fail the check. Do not rely on that: store `int n = a.size()` and compare `int` with `int`.

### Common mistakes

- Checking only `k < n` and forgetting negative numbers.
- Writing `k <= n`, which lets in one box past the end.
- Printing `INVALID` for a locker with `0` rupees, by checking the value instead of the index.
- Reading `a[k]` before the check, "just to have it ready".

### Edge cases our tests check

`n = 1`, `k = -1`, `k = 0`, `k = n - 1`, `k = n`, `k = -n` and `k = -n - 1` (where Python's negative indexes wrap or crash), the smallest and largest allowed `k`, empty lockers that hold `0`, and long inputs of 50,000 lockers and 50,000 typed numbers.

### Interview follow-ups

- "What if the lockers were numbered from `1` to `n`?" Then the check is `k >= 1 && k <= n`, and the box is `a[k - 1]`.
- "What if the input is a grid of rows and columns?" Check both ends for the row and both ends for the column: four comparisons.

**Reflection links a new idea to an old one: every index in an array lives between `0` and `n - 1`, and a safe program checks both walls before it reaches inside.**
