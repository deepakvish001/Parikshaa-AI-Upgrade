## Problem

**We get a duty list of `n` roll numbers and a number of days `k`. Each day the top student moves to the bottom. We must return a new array with the list after `k` days, from a function `rotateLeft(a, k)`, even when `k` is as big as 10^9.**

```text
Input                Output
6 8                  9 12 5 20 7 3
7 3 9 12 5 20
```

After 6 days the list is back to the start, so 8 days act like 2 days: `7` and `3` go to the bottom.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- One day moves the top roll number to the bottom. That is a **rotate left by 1**.
- `k` days is a **rotate left by `k`**.
- We must **return a new array** and leave `a` as it was. In C++ `a` is `const`, so the compiler stops us from changing it.
- `k` can be far bigger than `n`. This is the real trap.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> rotateLeft(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    // fill b: the list after k days
    return b;
}
```

We know what goes in (the list and `k`), what comes out (a new list of the same size), and that nothing is added or removed. Only the places change.

### Questions about the list

- Can the list be empty? **No**. There is at least 1 student.
- How long can it be? **Up to 10^5.**
- Can two roll numbers be equal? **No**. They are all different.

### Questions about `k`

- Can `k` be 0? **Yes**. Then nothing moves.
- Can `k` be bigger than `n`? **Yes**, up to 10^9.
- Does `k` fit in a 32-bit `int`? **Yes**. 10^9 is below 2^31 - 1. In a problem where `k` can be bigger, read it as `long long`.

> **Note:** "How big can `k` be compared to `n`?" is the question that decides this problem. Always ask it for rotations, clocks and circular lists.

### Questions about the output

- One line, `n` numbers, single spaces. The harness prints the array we return.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 8:  7 3 9 12 5 20  ->  9 12 5 20 7 3
```

**Why this example?** `k` is bigger than `n`, but not by much. We can still play it by hand and see the repeat.

```text
n = 5, k = 5:  4 8 15 16 23   ->  4 8 15 16 23
```

**Why this example?** `k` equals `n`. Every student has done one duty and the list is back. This shows that `n` days change nothing.

```text
n = 1, k = 1000000000:  9     ->  9
```

**Why this example?** One student and a huge `k`. Any answer that tries to walk `k` steps here will never finish.

We will use the first example for our hand run.

Some observations:

- Rotating by `n` changes nothing, so rotating by `k` is the same as rotating by `k % n`.
- After `k` days (with `k < n`), the top of the list is the student who was at box `k`.
- The order around the circle never changes. Only the starting point moves.

### Brute force

The first idea: play the days. One day is a rotate left by 1: save `a[0]`, shift everyone up, put the saved value at the end.

```python
for _ in range(k % n):
    first = a[0]
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = first
```

Without `% n` this loop would run 10^9 times. With `% n` it is better, but `k % n` can still be close to `n`. With `n = 10^5` that is about 10^10 steps. **Too slow.** We need each box to jump straight to its new place.

### Optimal

Let's find where each value goes. After `k` days, box `0` holds `a[k]`, box `1` holds `a[k + 1]`, and so on. When we pass the end of `a`, we wrap to box `0`. The `%` does the wrap for us:

```python
def rotate_left(a, k):
    n = len(a)
    b = [0] * n
    k = k % n
    for i in range(n):
        b[i] = a[(i + k) % n]
    return b
```

The lesson writes the same idea from the other side: the value at box `i` goes to box `(i - k + n) % n`. Both are right. Ours reads "box `i` of the answer takes from box `i + k`", which has no minus sign to worry about.

Let's run it by hand on `7 3 9 12 5 20`, where `n = 6` and `k = 8`, starting from index `0`:

- `k = 8 % 6 = 2`.
- `i = 0`: `b[0] = a[2] = 9`.
- `i = 1`: `b[1] = a[3] = 12`.
- `i = 2`: `b[2] = a[4] = 5`.
- `i = 3`: `b[3] = a[5] = 20`.
- `i = 4`: `(4 + 2) % 6 = 0`, so `b[4] = a[0] = 7`.
- `i = 5`: `(5 + 2) % 6 = 1`, so `b[5] = a[1] = 3`.

The answer is `9 12 5 20 7 3`. It matches.

A wrong turn worth seeing: "Why not skip `k % n` and wrap once with `if (j >= n) j -= n`?" With `k = 8` and `i = 4`, `j = 12 - 6 = 6`, and box `6` does not exist. Java stops with `ArrayIndexOutOfBoundsException`. Another slip is the direction: `b[(i + k) % n] = a[i]` sends every student **down** the list, and we get `5 20 7 3 9 12`, a rotation to the right. **Lesson: reduce `k` first, then check the direction on one small example by hand.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we reduce `k = k % n` before the loop? Yes.
- Does box `i` of `b` take from `a[(i + k) % n]`, not the other way round? Yes.
- Does every index stay inside `0..n - 1`? Yes, because of the `%`.
- Do we leave `a` unchanged and return `b`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `k` shrinks first, then each box of `b` is filled.

[[visual:rotate-left-dry-run]]

### What is the time complexity?

One `%` for `k` and one copy per box, so the time complexity is `O(n)`, whatever the size of `k`.

### What is the space complexity?

`O(n)` extra for the new array `b`. The task asks for a new array. The lesson also shows an in-place way with three reversals, which needs `O(1)` extra.

### Interesting observations

- `k % n` turns a huge number into a small one without changing the answer.
- The `%` inside the loop does the wrap-around at the end of the array.
- In C++ and Java, `%` of a negative number is negative. That is why the lesson adds `+ n` in `(i - k + n) % n`. Our formula only adds, so it never goes negative.

### Common mistakes

- Forgetting `k % n`, so the index runs past the end.
- Rotating the wrong way.
- Writing `(i - k) % n` without `+ n` in C++ or Java: a negative index.
- Changing `a` while still reading from it.

### Edge cases our tests check

`k = 0`, `k = n`, `k = n - 1`, `k` between `n` and `2n`, `k = 10^9` with `n = 1`, huge multiples of `n`, and lists of `10^5` students.

### Interview follow-ups

- "Do it in place, with no new array." Reverse the whole array, then reverse the first `n - k` boxes and the last `k` boxes, as in the lesson.
- "Rotate right instead." Rotating right by `k` is rotating left by `n - k`, after the `% n`.

**Reflection links a new idea to an old one: a rotation is the rotate-by-one we already know, and `% n` tells us how many of them really count.**
