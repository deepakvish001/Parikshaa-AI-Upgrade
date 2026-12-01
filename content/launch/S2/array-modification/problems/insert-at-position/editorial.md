## Problem

**We get `n` heights in an array that has one free box at the end, a place `p` that counts from 1, and a new height `x`. Inside `insertAt(a, size, p, x)` we must shift every height from place `p` onwards one box to the right and put `x` in the gap, all in the same array.**

```text
Input                Output
6                    12 99 30 25 8 40 17
12 30 25 8 40 17
2 99
```

`99` must be the 2nd pot, so it goes into box `1`. The five pots after it each move one box to the right.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- `a` has `size + 1` boxes. The first `size` hold heights; the **last box is free**.
- `p` is a **place counted from 1**, not a box number. The box is `p - 1`. This is important.
- Everything from place `p` onwards moves **one box right**. Everything before it stays.
- We change `a` **in place** and return nothing. The harness prints all `size + 1` boxes.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void insertAt(vector<int>& a, int size, int p, int x) {
    int pos = p - 1;
    // move a[pos .. size - 1] one box to the right
    a[pos] = x;
}
```

We already know the last line. The only question is how to make the hole without losing anything.

### Questions about the bench

- Can it be empty? **No**. There is at least 1 pot, so `size ≥ 1`.
- How long can it be? **Up to 10^5 pots.**
- Can two heights be equal? **Yes**.

### Questions about `p` and `x`

- Smallest `p`? **1**, the left end. Then every pot moves.
- Biggest `p`? **`n + 1`**, after the last pot. Then nothing moves.
- Can `x` equal a height already there? **Yes**. It still goes exactly at place `p`.

> **Note:** When a statement says "the `p`-th", ask at once: does it count from 0 or from 1? Here it is from 1, and the answer changes every index in the loop.

### Questions about the output

- `n + 1` numbers on one line. The harness prints them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 30 25 8 40 17,  p = 2, x = 99  ->  12 99 30 25 8 40 17
```

**Why this example?** The new pot goes near the front, so five pots must move. Plenty of chances for a mistake, and still small enough to follow.

```text
5 5 9,  p = 4, x = 1000000        ->  5 5 9 1000000
```

**Why this example?** `p = n + 1`. Nothing moves; `x` simply takes the free box. Our loop must run zero times here.

```text
1 2 3 4 5,  p = 1, x = 9          ->  9 1 2 3 4 5
```

**Why this example?** `p = 1`. Every pot moves, the most work possible.

We will use the first example for our hand run.

Some observations:

- `x` ends in box `pos = p - 1`.
- Boxes `pos .. size - 1` each move to the next box, so the last of them lands in box `size`, the free one.
- If we move a value into a box that still holds a value we need, that value is lost. So the **order** of the moves matters.

### Brute force

The first idea: don't shift at all. Build a new list from three pieces.

```python
b = []
for i in range(p - 1):
    b.append(a[i])
b.append(x)
for i in range(p - 1, n):
    b.append(a[i])
```

This is correct and `O(n)`, but it uses a second array of size `n + 1`, while `a` already has the free box we need. Let's shift inside `a`.

### Optimal

Which value should move first? The free box is at the **right end**, so the last height can move into it without hurting anyone. Then its old box is free, and the height before it can move there. We walk **from the end towards `pos`**:

```python
def insert_at(a, size, p, x):
    pos = p - 1
    for i in range(size, pos, -1):
        a[i] = a[i - 1]
    a[pos] = x
```

Let's run it by hand on `12 30 25 8 40 17 _`, where `size = 6`, `p = 2`, so `pos = 1`. The `_` is the free box. We start from the top index, `i = 6`:

- `i = 6`: `a[6] = a[5] = 17`. Now `12 30 25 8 40 17 17`.
- `i = 5`: `a[5] = a[4] = 40`. Now `12 30 25 8 40 40 17`.
- `i = 4`: `a[4] = a[3] = 8`. Now `12 30 25 8 8 40 17`.
- `i = 3`: `a[3] = a[2] = 25`. Now `12 30 25 25 8 40 17`.
- `i = 2`: `a[2] = a[1] = 30`. Now `12 30 30 25 8 40 17`.
- `i = 1` is not `> pos`, so the loop stops. `a[1] = 99`.

The answer is `12 99 30 25 8 40 17`. Each middle step shows one value twice; that is fine, because the left copy is overwritten in the next step.

A wrong turn worth seeing: "Why not shift from the left, `for i from pos up: a[i + 1] = a[i]`?" The first step writes `30` into box `2` and **destroys** the `25` before it has moved. The next step copies that `30` again, and we end with `12 99 30 30 30 30 30`. Another slip is using `p` as the box number: `99` lands in box `2`, one place too far, and with `p = n + 1` the code writes past the end of the array. **Lesson: to open a hole, shift from the end, and turn a 1-based place into a box with `- 1` once, at the top.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compute `pos = p - 1` once? Yes.
- Does `i` start at `size`, the free box, and not at `size - 1`? Yes.
- Does the loop stop before `pos` (`i > pos`)? Yes.
- With `p = size + 1`, does the loop run zero times? Yes, `size > size` is false.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the values move right one by one, then `99` drops into the hole.

[[visual:insert-position-dry-run]]

### What is the time complexity?

The loop moves `size - pos` values, at most `n` when `p = 1`. So the time complexity is `O(n)`. Inserting at the end, `p = n + 1`, is `O(1)`.

### What is the space complexity?

`O(1)` extra: only `pos` and `i`. The free box was given to us.

### Interesting observations

- The direction of a shift follows the hole: to make room on the right, start from the right.
- While shifting, one value is shown twice for a moment. That is the normal middle state, not a bug.
- Inserting near the front is the slowest case. This is why arrays are slow for many inserts in the middle.

### Common mistakes

- Shifting from the left, which copies one value into every box.
- Starting at `size - 1`, which overwrites the last height and leaves the free box empty.
- Forgetting `p - 1`.
- Forgetting `size++` in a program that keeps using the array after the insert.

### Edge cases our tests check

`p = 1`, `p = n`, `p = n + 1`, a bench of 1 pot, every height equal, `x` equal to its neighbours, and benches of `10^5` pots with `p = 1`.

### Interview follow-ups

- "Insert `x` so that a sorted bench stays sorted." First find the first height bigger than `x`; that is the place. Then the same shift.
- "Insert many pots." Each insert is `O(n)`, so `q` inserts cost `O(n · q)`. Later structures fix this.

**Reflection links a new idea to an old one: inserting is the rotate-by-one shift we know, limited to the boxes after `p`, and done from the end.**
