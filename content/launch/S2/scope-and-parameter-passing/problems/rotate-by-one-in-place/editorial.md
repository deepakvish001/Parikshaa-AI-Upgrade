## Problem

**Move the first value of a list to the end and every other value one place forward. Do it inside a function that changes the caller's list itself.**

```text
Input                      Output
6                          205 150 333 47 89 101
101 205 150 333 47 89
```

Student `101` led this week, so `101` goes to the end, and `205` becomes the first.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Should the function change the array, or return a new one?" is the question this problem is built on.

Let's break the statement into its **key parts**:

- We get **one list** `a` of `n` student IDs.
- The answer is the list **rotated left by one**: `a_2 a_3 ... a_n a_1`.
- The function **returns nothing**. It must **change `a` in place**. `main` prints `a` after the call, so a change that does not reach `main`'s list is lost.

Before any logic, let's write the shape of the code:

```cpp
void rotateLeftOnce(vector<int>& a) {
    // change the boxes of a: shift left by one
}
```

The `&` is the key. Without it, `vector<int> a` would be a **full copy** of `main`'s vector; the function would rotate the copy, and the copy would vanish when the call ends. With `&`, `a` is **another name for `main`'s vector**, so every change is a change to the real list.

In Java, `static void rotateLeftOnce(int[] a)` gets a copy of the **reference**. Both arrows point to the same boxes, so `a[i] = ...` changes the caller's array. But `a = new int[n]` only moves the method's own arrow. The caller would never see the new array.

### Questions about the list

- Can the list have one student? **Yes**. Then the rotated list is the same.
- Can IDs repeat? **Yes**, the problem allows it. Every value is printed in its new place.
- How big are the IDs? **Up to `10^9`**, which fits in `int`.
- Is the list ever empty? **No**, `n ≥ 1`.

### Questions about the output

- One line, `n` numbers, single spaces.
- The same numbers as the input, only in a new order. Nothing is lost and nothing is added.

> **Note:** "Nothing is lost" is a good check for any in-place change. Count the values before and after. If the first value is missing, the code overwrote it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1 2     ->  2 1
```

**Why this example?** It is the smallest list that changes. Two students simply swap.

```text
8 1 1 1  ->  1 1 1 8
```

**Why this example?** The first value is the only `8`. If the code loses it, the output becomes `1 1 1 1`, and the mistake is easy to see.

```text
101 205 150 333 47 89  ->  205 150 333 47 89 101
```

**Why this example?** It has six different values, so every box visibly changes. We use it for the hand run.

Some observations:

- Box `i` gets the value of box `i + 1`, for every box but the last.
- The last box gets the **old** first value.
- When we write `a[0] = a[1]`, the old `a[0]` is gone. So we must **save it first**.

### Brute force

The most direct idea: build a new list from two slices.

```python
b = a[1:] + a[:1]
```

This is correct, and the printed line is right. But it makes a **second list** of `n` values, and the caller's list `a` is never changed. The problem asks for an in-place change, and a function that changes a list is what the next chapters build on.

### Optimal

Save the first value, shift everything left, put the saved value at the end:

```python
def rotate_left_once(a):
    first = a[0]
    for i in range(len(a) - 1):
        a[i] = a[i + 1]
    a[len(a) - 1] = first
```

Let's run it by hand on `101 205 150 333 47 89`, starting from index 0:

- `first = 101`.
- `i = 0`: `a[0] = a[1] = 205`. List: `205 205 150 333 47 89`.
- `i = 1`: `a[1] = 150`. List: `205 150 150 333 47 89`.
- `i = 2`: `a[2] = 333`.
- `i = 3`: `a[3] = 47`.
- `i = 4`: `a[4] = 89`. List: `205 150 333 47 89 89`.
- `a[5] = first = 101`. List: `205 150 333 47 89 101`.

For a moment the list holds `89` twice. That is fine: the last box is written again at the end.

A wrong turn worth seeing: a common first try does the loop first and then writes `a[n - 1] = a[0]`. On `8 1 1 1` the loop gives `1 1 1 1`, and then `a[3] = a[0] = 1`. The `8` is gone forever, because the loop overwrote box 0 before anybody read it. **Lesson: before you overwrite a box, ask whether you still need its old value. If yes, save it in a variable first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the C++ parameter have `&`? Yes: `vector<int>& a`.
- Is `first` saved before the loop? Yes.
- Does the loop stop at `n - 2`, so `a[i + 1]` never goes past the end? Yes: `i + 1 < n`.
- Does `n = 1` work? Yes: the loop does not run, and `a[0] = first` puts the same value back.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the caller's list change on the first sample: the save, each shift, and the last box.

[[visual:rotate-one-dry-run]]

### What is the time complexity?

One loop of `n - 1` steps, each `O(1)`, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: only the variable `first`. This is the advantage of working in place.

### Interesting observations

- In place means **no second list**, so we need **one saved value** instead. Saving before overwriting is the core trick of many in-place algorithms.
- The function returns `void`, and still it has a result: the changed list. That only works because the parameter is a reference.
- In Java, changing `a[i]` reaches the caller, but changing `a` itself does not. The boxes are shared; the arrow is not.

### Common mistakes

- Writing `a[n - 1] = a[0]` after the loop. The first value is already lost.
- `vector<int> a` without `&`. The copy is rotated, `main`'s list is not.
- In Java, building a new array and writing `a = r;`. The caller still sees the old array.
- Running the loop to `n - 1` and reading `a[n]`, past the end of the list.

### Edge cases our tests check

One student, two students, all IDs equal, a unique first ID followed by repeats, growing IDs, the biggest ID `10^9`, and long lists of `5·10^4` IDs.

### Interview follow-ups

- "Rotate right by one." Save the last value, shift from the end to the front, and put the saved value in box 0.
- "Rotate left by `k`." Doing this `k` times costs `O(n·k)`. A faster way uses `k % n` and a few reversals, which comes later in the course.

**Reflection links a new idea to an old one: an in-place change is the old "save, then overwrite" swap trick, done along a whole row of boxes.**
