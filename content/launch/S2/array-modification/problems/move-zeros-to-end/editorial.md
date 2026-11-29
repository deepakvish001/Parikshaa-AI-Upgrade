## Problem

**We get `n` counts, some of them `0`. Inside `moveZerosToEnd(a)` we must move every `0` to the right end of the same array, while every non-zero count keeps its old order, using a write index.**

```text
Input                Output
8                    6 2 8 5 0 0 0 0
0 6 0 0 2 8 5 0
```

The non-zero counts are `6 2 8 5`, in that order. They fill the front, and the four zeros go to the end.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- Every `0` goes to the **end**.
- The non-zero counts keep their **old order**. This is important: "all zeros at the end" alone is not enough.
- We change `a` **in place** and return nothing. The harness prints `a`.
- The length stays `n`. No value is added or lost; only the zeros move.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void moveZerosToEnd(vector<int>& a) {
    int n = a.size();
    int write = 0;
    // walk read over every box and keep the non-zero counts
    // fill the rest with zeros
}
```

We know the plan has two parts. Let's make sure each one is right.

### Questions about the array

- Can it be empty? **No**. There is at least 1 slot.
- How long can it be? **Up to 10^5.**
- Can it have no `0` at all? **Yes**. Then nothing changes.
- Can every value be `0`? **Yes**. Then nothing changes either.

### Questions about the values

- Range? **From 0 to 10^6.** Only `0` is special; every other count is kept.
- Can two non-zero counts be equal? **Yes**. They keep their order like any others.

> **Note:** "Keep the order" is the phrase that decides the method. Without it, many quick tricks work. With it, most of them break.

### Questions about the output

- One line, `n` numbers, single spaces. The harness prints it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
0 6 0 0 2 8 5 0   ->  6 2 8 5 0 0 0 0
```

**Why this example?** Zeros at the start, in the middle, in a run of two, and at the end. Every kind of zero is here.

```text
1 2 3 4           ->  1 2 3 4
```

**Why this example?** No zero. A correct method must not disturb anything.

```text
0 0 0 0           ->  0 0 0 0
```

**Why this example?** Only zeros. Nothing is kept, so the whole array is the tail.

We will use the first example for our hand run.

Some observations:

- The answer is "the non-zero counts in order, then zeros". So we can think of it as **removing** every `0` and then padding the end.
- The `k`-th non-zero count we meet must land in box `k - 1`.
- That box is never to the right of where we found the count, so copying forward never overwrites a value we still need.

### Brute force

The first idea: two new lists.

```python
kept = []
zeros = []
for v in a:
    if v != 0:
        kept.append(v)
    else:
        zeros.append(v)
```

The answer is `kept + zeros`. This is correct and `O(n)`, but it uses `O(n)` extra memory. The lesson gave us a way to remove values in place: the **read/write walk**.

### Optimal

`read` visits every box. `write` is the next free place at the front. When `a[read]` is not `0`, we copy it to `a[write]` and move `write` on. After the walk, the kept counts sit in `a[0 .. write - 1]`, and we fill the rest with zeros.

```python
def move_zeros_to_end(a):
    write = 0
    for read in range(len(a)):
        if a[read] != 0:
            a[write] = a[read]
            write += 1
    for i in range(write, len(a)):
        a[i] = 0
```

Let's run it by hand on `0 6 0 0 2 8 5 0`, starting from index `0`:

- `read = 0`: `0`, skip.
- `read = 1`: `6`. `a[0] = 6`, `write = 1`. Now `6 6 0 0 2 8 5 0`.
- `read = 2` and `read = 3`: zeros, skip.
- `read = 4`: `2`. `a[1] = 2`, `write = 2`. Now `6 2 0 0 2 8 5 0`.
- `read = 5`: `8`. `a[2] = 8`, `write = 3`. Now `6 2 8 0 2 8 5 0`.
- `read = 6`: `5`. `a[3] = 5`, `write = 4`. Now `6 2 8 5 2 8 5 0`.
- `read = 7`: `0`, skip.
- Fill boxes `4` to `7` with `0`: `6 2 8 5 0 0 0 0`.

It matches. Look at the line after `read = 6`: the tail still shows `2 8 5`, old copies. That is why the fill loop is needed.

A wrong turn worth seeing: "Every time we see a `0`, swap it with the last box." Let's try it. The zeros do end up at the end, but we get `5 6 8 2 0 0 0 0`. **But that is the wrong answer!** The `5` jumped from the back to the front. **Lesson: a swap with a far box breaks the order. To keep the order, copy forward with a write index.** And if we stop after the first loop, we print `6 2 8 5 2 8 5 0`: the old copies stay.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `write` start at `0`? Yes.
- Does `write` move only when we keep a value? Yes.
- Does the fill start at `write`, not at `write + 1`? Yes.
- With no zeros, does `write` end at `n`, so the fill does nothing? Yes.
- With only zeros, does `write` stay `0`, so the fill covers everything? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the kept counts slide to the front, then the tail turns into zeros.

[[visual:move-zeros-dry-run]]

### What is the time complexity?

The first loop reads every box once; the second writes each tail box once. So the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: just `read`, `write` and `i`. The brute force needed `O(n)`.

### Interesting observations

- `write ≤ read` all the time, so we never overwrite a box we have not read yet.
- After the first loop, `write` is the number of non-zero counts. It is the "new size" of the lesson's remove trick.
- Swapping `a[read]` with `a[write]` instead of copying also keeps the order, and then no fill is needed. Try it by hand.

### Common mistakes

- Swapping each zero with the last box: the order of the rest changes.
- Forgetting the fill loop, so old values stay in the tail.
- Starting the fill at `write + 1`, which leaves one old value.
- Moving `write` for every box, not only for kept ones.

### Edge cases our tests check

No zero, only zeros, all zeros first, all zeros already last, zeros and counts taking turns, equal counts, and arrays of `10^5` boxes with many zeros.

### Interview follow-ups

- "Remove every value equal to `v` and return the new size." The same first loop, with `!= v`.
- "Put the even numbers first, keeping order." The same walk; the test is `a[read] % 2 == 0`, and the odd ones need a second pass or a copy.

**Reflection links a new idea to an old one: moving zeros is removing them with the read/write walk, and then writing them back at the end.**
