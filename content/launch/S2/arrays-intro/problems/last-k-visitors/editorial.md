## Problem

**An array holds the ticket numbers of `n` visitors, in the order they came in. Print the last `k` of them, in that same order, using a function `lastK(a, k)` that returns a new array of size `k`.**

```text
Input                                          Output
9 5                                            4040 4057 4061 4078 4090
4012 4013 4021 4034 4040 4057 4061 4078 4090
```

There are 9 visitors at indexes `0` to `8`. The last 5 are the boxes from index `4` to index `8`. We print them earliest first: `4040` came in before `4090`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "In which order?" is a question people forget, and here it is the whole trap.

Let's break the statement into its **key parts**:

- We get `n` ticket numbers and store them in an array `a`. Index `0` is the first visitor, index `n - 1` is the latest.
- We want **only the last `k` boxes** of that array.
- We print them **in the order they came in**, not newest first. This is important.
- The function `lastK(a, k)` does not print. It **returns a new array** `r` of size `k`, and the program prints `r`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> lastK(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> r(k);
    // fill r with the last k values of a, in order
    return r;
}
```

We don't know the loop yet. But we know the size of the answer (`k` boxes), where it goes (`r`) and where it comes from (the end of `a`).

### Questions about the list

- Can there be only one visitor? **Yes**, `n = 1`. Then `k` must be `1` too.
- Can ticket numbers repeat? **Yes**, nothing forbids it. We copy values; we do not care what they are.
- Are the numbers sorted? **No**. Do not rely on any order of values, only on the order of boxes.

### Questions about `k`

- Can `k` be `1`? **Yes**. Then we print only `a[n - 1]`.
- Can `k` be equal to `n`? **Yes**. Then we print the whole array.
- Can `k` be `0` or bigger than `n`? **No**. The constraints say `1 ≤ k ≤ n`.

> **Note:** The two ends of the range of `k`, `1` and `n`, are where off-by-one bugs show. Keep both in mind while you plan.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 5, k = 1, a = 10 20 30 40 50   ->  50
```

**Why this example?** It is the simplest case: only the very last box, `a[4]`, which is `a[n - 1]`.

```text
n = 5, k = 2, a = 10 20 30 40 50   ->  40 50
```

**Why this example?** Two boxes are the smallest case where order matters. `50 40` would be wrong. The copy starts at index `3`, which is `5 - 2`.

```text
n = 4, k = 4, a = 7 3 9 1          ->  7 3 9 1
```

**Why this example?** `k = n` is the edge case. The copy must start at index `0`, which is `4 - 4`, and not one box earlier.

We will use the first sample (`n = 9`, `k = 5`) for our hand run. It is long enough to see a pattern, and short enough to hold in your head.

Some observations:

- The last box is always `n - 1`. The last `k` boxes end there.
- Counting back from `n - 1`, the first of them is `k - 1` steps earlier: `n - 1 - (k - 1)`, which is **`n - k`**.
- So the answer is the run of boxes **from `n - k` to `n - 1`**, which is exactly `k` boxes.

### Brute force

The most direct idea: look at every box and keep it only if it is one of the last `k`. Box `i` is one of them when `i >= n - k`.

```python
kept = []
for i in range(n):
    if i >= n - k:
        kept.append(a[i])
```

This is correct, and the order is right, because we visit the boxes from left to right. But when `n = 50000` and `k = 2`, it looks at 50,000 boxes to keep only 2 of them. We already know where the last `k` start, so we can jump there.

### Optimal

Let's use the observation: **the copy starts at `n - k`**. The first box of the answer, `r[0]`, gets `a[n - k]`. The next one, `r[1]`, gets `a[n - k + 1]`. In general:

```python
def last_k(a, k):
    n = len(a)
    r = [0] * k
    for j in range(k):
        r[j] = a[n - k + j]
    return r
```

Let's run it by hand on the first sample, starting from `j = 0`, with `n = 9` and `k = 5`, so `n - k = 4`:

- `j = 0`: `r[0] = a[4 + 0] = a[4] = 4040`.
- `j = 1`: `r[1] = a[5] = 4057`.
- `j = 2`: `r[2] = a[6] = 4061`.
- `j = 3`: `r[3] = a[7] = 4078`.
- `j = 4`: `r[4] = a[8] = 4090`. This is `a[n - 1]`, the last box. The loop stops.

So `r` is `4040 4057 4061 4078 4090`, the same as expected.

> **Note:** Check any index formula at both ends of its loop. Here `j = 0` must give `n - k` and `j = k - 1` must give `n - 1`. Both are true: `n - k + k - 1 = n - 1`.

A wrong turn worth seeing: many people think "the last ones, so start from the back" and write `for i from n - 1 down to n - k`. They find the right visitors, but the output is `4090 4078 4061 4057 4040`. **Lesson: the direction of a loop decides the order of the output. Walk forward when the answer must stay in its original order.**

Two more wrong turns come from the start index. Starting at `n - k - 1` copies one visitor too many at the front and misses `a[n - 1]`; with `k = n` it even reads `a[-1]`. Starting at `n - k + 1` makes the last copy read `a[n]`, which does not exist, and Java throws an exception.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `r` made with exactly `k` boxes? Yes, `vector<int> r(k)`.
- Does the loop run `k` times, `j = 0` to `k - 1`? Yes.
- Does `j = 0` read `a[n - k]` and `j = k - 1` read `a[n - 1]`? Yes.
- Is the output on one line, single spaces, no space at the end? The program prints a space only before boxes after the first.

[[code-tabs]]

Notice how short this part is. The real work was in finding `n - k`.

## Testing / Reflection

Let's watch the code on the first sample, box by box: which box of `a` is read, and where it lands in `r`.

[[visual:last-k-dry-run]]

### What is the time complexity?

The loop runs `k` times and each step is one copy, so `lastK` is `O(k)`. Reading the input is `O(n)`, so the whole program has time complexity `O(n)`.

### What is the space complexity?

`O(k)` for the new array `r`, plus `O(n)` for the input array.

### Interesting observations

- Two arrays, two indexes: `j` moves through `r` from `0`, and `n - k + j` moves through `a` at the same speed. Their difference stays `n - k` all the time.
- "Last `k`" and "first `k`" are the same loop with a different start: `0` for the first `k`, `n - k` for the last `k`.
- The brute force and the optimal give the same output. The optimal simply skips the boxes it does not need.

### Common mistakes

- Walking backward, which prints the visitors newest first.
- Starting at `n - k - 1` or `n - k + 1`: one box too early or too late.
- Making `r` with `n` boxes instead of `k`, so extra zeros are printed.
- Printing a space after the last number.

### Edge cases our tests check

`n = 1`, `k = 1`, `k = n`, `k = n - 1`, all ticket numbers equal, rising and falling lists (so a reversed answer is easy to see), the largest and smallest ticket numbers, and long inputs of 50,000 visitors.

### Interview follow-ups

- "Print the last `k` in reverse order." Then a backward loop from `n - 1` down to `n - k` is exactly right.
- "Do it without a new array." Print `a[i]` directly for `i` from `n - k` to `n - 1`.

**Reflection links a new idea to an old one: any run of boxes in an array is just a start index and a length, and `n - k` is the start of the last `k`.**
