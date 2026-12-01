## Problem

**We get `n` heights in non-decreasing order, one free box at the end of the array, and a new height `x`. We must put `x` in its place, after any heights equal to it, by shifting the bigger heights one box right, and return the box where `x` went from a function `insertInSorted(a, size, x)`.**

```text
Input                    Output
7 12                     4
3 8 12 15 19 26 40       3 8 12 12 15 19 26 40
```

The four heights bigger than `12` each move one box right. One student is already `12`, so the new `12` stands after them, in box `3`, which is position `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- `a` has `size` heights in non-decreasing order and **one free box**, `a[size]`.
- After the call, all `size + 1` boxes hold the new line, still in order.
- **Ties: `x` goes after the equal heights.** This changes the position we print.
- We return the **box index** (from `0`). The harness prints it plus `1`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int insertInSorted(vector<int>& a, int size, int x) {
    int i = size - 1;
    // move the bigger heights right, find the hole
    return i + 1;
}
```

This is the insert from the lesson, with one difference: we do not get the position. We find it while we shift.

### Questions about the array

- Can the line be empty? **No**. `size` is at least 1.
- Is it sorted? **Yes**, non-decreasing. Without that, "its place" would mean nothing.
- Can heights repeat? **Yes**. That is why the tie rule exists.
- Is there room for one more? **Yes**. The harness made `a` one box longer.

### Questions about x

- Can `x` be smaller than every height? **Yes**. Then everybody moves.
- Can `x` be bigger than every height? **Yes**. Then nobody moves, and `x` goes into the free box.
- Can `x` equal some heights? **Yes**. Then it goes after the last of them.

### Questions about the output

- Line 1 is a position from `1` to `size + 1`. Line 2 has `size + 1` numbers.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
x = 12:  3 8 12 15 19 26 40  ->  3 8 12 12 15 19 26 40   (position 4)
```

**Why this example?** `x` lands in the middle, four heights must move, and one height is equal to `x`. It checks both the shift and the tie rule.

```text
x = 1000000:  5 5 70 900  ->  5 5 70 900 1000000   (position 5)
```

**Why this example?** `x` is the biggest. Nothing moves, and `x` must still be written into the free box.

```text
x = 1:  2 3 4  ->  1 2 3 4   (position 1)
```

**Why this example?** `x` is the smallest. Every height moves, and `x` goes into box `0`.

We will hand run the first example: it has a real shift and a tie.

Some observations:

- `x` goes right after the last height that is **at most** `x`. Everything bigger is to its right.
- The bigger heights are a block at the end of the array, because the array is sorted.
- Moving that block one box right opens exactly one hole, and that hole is where `x` goes.

### Brute force

The first idea: build a new list in three parts.

```python
b = []
for v in a:
    if v <= x:
        b.append(v)
pos = len(b)
b.append(x)
for v in a:
    if v > x:
        b.append(v)
```

This is correct and `O(n)`, and `pos + 1` is the position. But it builds a second array of `n + 1` boxes, and we already have a free box. Let's use it.

### Optimal

We walk from the **end**. `i` starts at the last height. While `a[i] > x`, we copy `a[i]` one box right and step left. When the loop stops, box `i + 1` is the hole.

```python
def insert_in_sorted(a, size, x):
    i = size - 1
    while i >= 0 and a[i] > x:
        a[i + 1] = a[i]
        i -= 1
    a[i + 1] = x
    return i + 1
```

Let's run it by hand on `3 8 12 15 19 26 40` with `x = 12`. The free box `7` holds `0`. We start from index `6` this time, because the shift runs from the end:

- `i = 6`: `40 > 12`. `a[7] = 40`. `i = 5`.
- `i = 5`: `26 > 12`. `a[6] = 26`. `i = 4`.
- `i = 4`: `19 > 12`. `a[5] = 19`. `i = 3`.
- `i = 3`: `15 > 12`. `a[4] = 15`. `i = 2`.
- `i = 2`: `12 > 12` is false. Stop.
- `a[3] = 12`. Return `3`; the harness prints `4`.

The line is `3 8 12 12 15 19 26 40`. Correct.

A wrong turn worth seeing: "Shift from the front: find the box `p`, then `for (i = p; i < size; i++) a[i + 1] = a[i]`." On `10 20 30 40` with `x = 15`, `p = 1`. Then `a[2] = 20`, `a[3] = 20`, `a[4] = 20`. The `30` and `40` are gone. **Lesson: when values move right, start at the right end, so each value is copied before its box is overwritten.**

Two more slips:

- Using `a[i] >= x` moves the equal heights too, so `x` goes **before** them. The line looks the same, because equal numbers look alike, but the position is wrong. Only the position line catches it.
- Searching for "the first height bigger than `x`" and inserting there only when one is found. When `x` is the biggest, nothing is found and `x` is never written. Our loop handles that case for free: it does not run, and `a[size] = x`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `i` start at `size - 1`, the last height? Yes.
- Is `i >= 0` checked **before** `a[i]`, so we never read `a[-1]`? Yes.
- Is the test `a[i] > x`, so equal heights stay in front? Yes.
- Is `x` written after the loop in every case? Yes.
- Do we return `i + 1`, the box of `x`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one shift at a time.

[[visual:insert-sorted-dry-run]]

### What is the time complexity?

Each height bigger than `x` moves once, and the walk stops at the first height that is not bigger. In the worst case (`x` is the smallest) every height moves, so the time complexity is `O(n)`. Inserting the biggest value costs `O(1)`.

### What is the space complexity?

`O(1)` extra: one index. The free box was given to us.

### Interesting observations

- The search and the shift are the same loop: we find the place while we make room.
- `a[i] > x` versus `a[i] >= x` decides where `x` goes among equal values. Neither changes the sorted order.
- The answer position is "how many heights are at most `x`" plus `1`.

### Common mistakes

- Shifting from the front: one value is copied into every box.
- `>=` instead of `>`: `x` goes before the equal values.
- Forgetting the case where `x` is the biggest.
- Reading `a[i]` before checking `i >= 0`: out of bounds when `x` is the smallest.

### Edge cases our tests check

One student (equal or taller), `x` smaller than all, `x` bigger than all, every height equal to `x`, ties in the middle, `x` equal to the biggest height, and lines of `10^5` students.

### Interview follow-ups

- "Insert at a given position." Shift from the end down to that position, then write.
- "Insert many values, one by one." Each insert is `O(n)`, so many inserts add up; later you will meet structures that do better.

**Reflection links a new idea to an old one: insert-in-sorted is the shift-right insert from the lesson, where the loop test also finds the position.**
