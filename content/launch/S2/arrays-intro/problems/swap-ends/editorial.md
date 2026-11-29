## Problem

**Students stand in a line, each with a badge number. Swap the first and the last badge, keep everyone else in place, and print the new line, using a function `swapEnds(a)`.**

```text
Input          Output
5              6 3 9 27 14
14 3 9 27 6
```

The first badge `14` goes to the back, the last badge `6` comes to the front, and `3 9 27` in the middle stay where they are.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The smallest input often decides whether your code needs a special case.

Let's break the statement into its **key parts**:

- We get `n` **badge numbers** in line order.
- Only **two boxes change**: the first and the last. Every other badge stays in its box.
- We print the **whole line** after the swap, on one line with single spaces.
- The function `swapEnds(a)` changes the array **in place**. It does not return a new array.

Before any logic, let's write the shape of the code:

```cpp
void swapEnds(vector<int>& a) {
    // swap a[first box] and a[last box]
}
```

We don't know the body yet. But we know what goes in (the array, by reference, so changes are seen by `main`) and that nothing comes out.

### Questions about the line

- Can the line have only one student? **Yes**, `n` can be `1`.
- Can it have two? **Yes**. Then the swap reverses the line.
- Which box is the first student in? **Box `0`.** And the last? **Box `n - 1`.**

### Questions about the badges

- Can two badges be equal? **Yes**, even the first and the last.
- How big can a badge be? **Up to 10^9**, which fits in an `int`.

> **Note:** "What is the index of the last box?" sounds too easy to ask. But writing `a[n]` for the last box is one of the most common array bugs, so say `n - 1` out loud once.

### Questions about the output

- `n` numbers on one line, single spaces, no space at the end.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
14 3 9 27 6   ->  6 3 9 27 14
```

**Why this example?** It is the normal case: different values at the ends and a few values in the middle that must not move.

```text
8 5   ->  5 8
```

**Why this example?** With two students there is no middle. The first box is `0` and the last box is `1`, right next to each other.

```text
42   ->  42
```

**Why this example?** With one student, the first box and the last box are **the same box**, `0`. We must check that our swap does not break this case.

We will use the first example for the hand run, because it shows both ends moving and the middle staying.

Some observations:

- Only boxes `0` and `n - 1` are touched. The middle is never read or written by the swap.
- A swap needs **somewhere to keep one value** while the other one moves in.
- For `n = 1`, "first" and "last" are the same box, so swapping it with itself must leave it unchanged.

### Brute force

The most direct idea: build a brand new list. Put the last value first, then copy the middle values in order, then put the first value at the end.

```python
b = [a[n - 1]]
for i in range(1, n - 1):
    b.append(a[i])
b.append(a[0])
```

This is correct for `n >= 2`, but for `n = 1` it puts the same value in twice, so we need an `if n == 1` case. It also copies every value of the line when only two of them change.

### Optimal

Let's swap the two boxes directly. Think of two glasses, one with milk and one with juice. To swap them you need a **third glass**. Pour the milk into the empty glass, pour the juice into the milk glass, then pour the milk from the third glass into the juice glass.

In code, the third glass is a variable `temp`:

```python
def swap_ends(a):
    n = len(a)
    temp = a[0]
    a[0] = a[n - 1]
    a[n - 1] = temp
```

Let's run it by hand on `14 3 9 27 6`, starting from index 0. Here `n = 5`, so the last box is `4`.

- `temp = a[0]`: `temp = 14`.
- `a[0] = a[4]`: box `0` becomes `6`. The line is `6 3 9 27 6`. The `14` is gone from the array, but it is safe in `temp`.
- `a[4] = temp`: box `4` becomes `14`. The line is `6 3 9 27 14`. Done.

Now `n = 1` with `42`: `temp = a[0] = 42`, then `a[0] = a[0]`, still `42`, then `a[0] = temp = 42`. **No special case needed.**

A wrong turn worth seeing: the first try is often two lines, `a[0] = a[n - 1]` and then `a[n - 1] = a[0]`. On our example, the first line makes box `0` equal to `6`, and the second line copies that `6` back into box `4`. The line becomes `6 3 9 27 6`: the `14` has vanished. **Lesson: an assignment overwrites. If you still need the old value, copy it first.**

> **Note:** Another wrong turn is `temp = a[0]; a[0] = a[n]; a[n] = temp;`. The boxes are `0` to `n - 1`, so `a[n]` does not exist. Java stops with `ArrayIndexOutOfBoundsException`; C++ silently reads and writes memory that is not ours.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we use `n - 1` for the last box, never `n`? Yes.
- Does `temp` take its value **before** box `0` is overwritten? Yes, it is the first line.
- Does the function change the caller's array? In C++ we pass `vector<int>&`; in Java and Python the array is shared.
- Does `n = 1` work? Yes, as we checked by hand.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the boxes fill one by one, then `temp`, box `0` and box `n - 1` change in three steps.

[[visual:swap-ends-dry-run]]

### What is the time complexity?

The swap itself is three assignments, so it is `O(1)`. Reading and printing the line is `O(n)`, so the time complexity of the whole program is `O(n)`.

### What is the space complexity?

`O(1)` extra: just `temp`. The brute force needs `O(n)` extra for its new list.

### Interesting observations

- The three-line swap is a pattern you will use again and again: in reversing an array, in sorting, everywhere.
- A good swap works for `n = 1` by itself. When a solution needs a special case for the smallest input, ask if a cleaner idea avoids it.
- `a[0]` and `a[n - 1]` are the two ends of every array. Writing them right once is worth the practice.

### Common mistakes

- Swapping without a temporary, so both ends get the same value.
- Using `a[n]` as the last box.
- In C++, passing `vector<int> a` without `&`, so the function swaps a copy and `main` prints the old line.
- Printing a space after the last badge.

### Edge cases our tests check

One student, two students, three students, equal badges at the ends, all badges equal, the smallest and the largest badges, and long lines of `5·10^4` students.

### Interview follow-ups

- "Can you swap without a temporary?" With numbers, `a = a + b; b = a - b; a = a - b` works but can overflow. The temporary is clearer and safe.
- "Now reverse the whole array in place." Swap box `0` with box `n - 1`, box `1` with box `n - 2`, and so on, until the two pointers meet.

**Reflection links a new idea to an old one: swapping two array boxes is the same three-step swap you know for two variables, with indexes in place of names.**
