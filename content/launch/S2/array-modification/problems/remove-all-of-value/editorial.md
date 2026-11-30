## Problem

**We get a route of `n` house numbers and one cancelled house `x`. We must remove every `x` inside the same array, keep the other values in their old order, and return the new length from a function `removeAll(a, x)`.**

```text
Input                    Output
9 4                      5
4 12 4 4 7 30 4 9 15     12 7 30 9 15
```

House `4` appears four times, twice in a row in the middle. All four go. The five other houses close up at the front, in the same order.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the return value or an edge case.

Let's break the statement into its **key parts**:

- We get one array `a` of `n` values and one number `x`.
- We change `a` **in place**. No second array.
- The kept values must keep their **old order**. We may not just swap an `x` with the last box.
- The function **returns the new length**. The harness prints that number and then only that many boxes. What sits in the boxes after them does not matter, so we do not need to clean it.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int removeAll(vector<int>& a, int x) {
    int write = 0;
    // walk over a, keep what is not x
    return write;
}
```

We do not know the loop yet, but we know the input, the output and that one number comes back.

### Questions about the array

- Can the route be empty? **No**. `n` is at least 1.
- How long can it be? **Up to 10^5**.
- Can `x` appear many times in a row? **Yes**. This one matters a lot.
- Can `x` be missing? **Yes**. Then nothing changes.

### Questions about the values

- How big is a value? **From 1 to 10^6.** An `int` is enough; we only compare and copy.

### Questions about the output

- What if every box is `x`? **Print 0 and an empty line.** The harness handles the empty line if we return 0.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
x = 4:  4 12 4 4 7 30 4 9 15  ->  12 7 30 9 15   (length 5)
```

**Why this example?** It has `x` at the start, in the middle, and two `x` in a row. It also has values that are kept on both sides of every `x`.

```text
x = 9:  1 2 3 4 5  ->  1 2 3 4 5   (length 5)
```

**Why this example?** `x` is not there at all. Our code must not lose or move anything.

```text
x = 7:  7 7 7 7 7  ->  (empty)   (length 0)
```

**Why this example?** Everything goes. The new length is 0, and line 2 is empty.

We will hand run the first example. Nine boxes are few enough to keep in our head, and it has the tricky run of two `4`s.

Some observations:

- The kept values end up packed at the front: the first kept value in box `0`, the second in box `1`, and so on.
- A kept value never moves to the right. It moves left by the number of `x` seen before it.
- So we need to know only one thing at each step: **which box gets the next kept value**.

### Brute force

The first idea: collect the kept values in a second list, then copy them back.

```python
kept = []
for v in a:
    if v != x:
        kept.append(v)
for j in range(len(kept)):
    a[j] = kept[j]
return len(kept)
```

This is correct and `O(n)`. But it needs a second list of up to `n` values: a second page in Sunil's notebook. Let's do it on the same page.

There is also a tempting idea from the lesson on delete: find an `x`, shift everything after it one box left, and carry on. That is the next section's wrong turn.

### Optimal

We use a **read index** and a **write index** on the same array. `read` visits every box. `write` starts at `0` and always points at the box where the next kept value goes.

```python
def remove_all(a, x):
    write = 0
    for read in range(len(a)):
        if a[read] != x:
            a[write] = a[read]
            write += 1
    return write
```

Let's run it by hand on `4 12 4 4 7 30 4 9 15` with `x = 4`, starting from index `0`:

- `read = 0`: `a[0] = 4`, skip. `write = 0`.
- `read = 1`: `a[1] = 12`, keep. `a[0] = 12`, `write = 1`.
- `read = 2` and `read = 3`: both `4`, skip.
- `read = 4`: `7`, keep. `a[1] = 7`, `write = 2`.
- `read = 5`: `30`, keep. `a[2] = 30`, `write = 3`.
- `read = 6`: `4`, skip.
- `read = 7`: `9`, keep. `a[3] = 9`, `write = 4`.
- `read = 8`: `15`, keep. `a[4] = 15`, `write = 5`.

We return `5`. The first five boxes are `12 7 30 9 15`. Correct.

Is it safe to write into `a` while we still read it? Yes: `write` is never bigger than `read`, so we only overwrite a box that `read` has already passed.

A wrong turn worth seeing: "Find each `x`, delete it by shifting the rest left, inside `for (i = 0; i < size; i++)`." Let's try it on `2 2 5` with `x = 2`. At `i = 0` we find `2`, shift, and get `2 5`, `size = 2`. Now the loop does `i++`, so `i = 1` and we look at `5`. The second `2`, which slid into box `0`, is never checked. We print `2 5`. **Lesson: after a shift, the next value is in box `i`. If the loop moves `i` anyway, it jumps over it.** Python's `for v in a: a.remove(v)` has the same problem. The write index never shifts anything, so it never skips.

The other slip is the return value. If we compact correctly but return `n`, the harness prints the old length and all `n` boxes, including the stale values at the back.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `write` start at `0`? Yes.
- Does `write` move **only** when we keep a value? Yes.
- Does `read` visit every box, `0` to `n - 1`? Yes.
- Do we return `write`, not `n`? Yes.
- With no `x`, does each value copy onto itself? Yes, and that is harmless.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, one kept value at a time.

[[visual:remove-all-dry-run]]

### What is the time complexity?

`read` visits each box once and each step does at most one copy, so the time complexity is `O(n)`. The shift-and-delete idea is `O(n^2)` when there are many `x`, because every delete moves the whole tail.

### What is the space complexity?

`O(1)` extra: two indexes. The brute force needed `O(n)` for the second list.

### Interesting observations

- `write` counts the kept values seen so far. That is why it is also the answer.
- `write <= read` at every step, so writing never destroys a value we still need.
- The boxes from `write` to `n - 1` still hold old values. That is fine: the length tells the caller where the real data ends.

### Common mistakes

- Shifting inside a `for` loop that also does `i++`: two `x` in a row leaves one behind.
- Removing from a Python list while a `for` loop walks it: the same skip.
- Returning the old length.
- Moving `write` for every box, kept or not: then nothing is removed.

### Edge cases our tests check

A route of one box (kept or removed), `x` missing, every box `x`, runs of two to four `x`, `x` at both ends, `x` taking turns with another value, and routes of `10^5` boxes.

### Interview follow-ups

- "Move every zero to the end instead of removing it." Compact the non-zeros the same way, then fill boxes `write` to `n - 1` with `0`.
- "Remove duplicates from a sorted array." The same two indexes; keep a value when it differs from the last kept one.

**Reflection links a new idea to an old one: the write index is a counter of kept values, and a counter is also an address.**
