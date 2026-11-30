## Problem

**We get the book counts of `n` shelves and `q` swap orders. A function `swapAt(a, i, j)` must exchange two boxes of the caller's array, and return nothing. After all the orders, `main` prints the array.**

```text
Input                Output
5                    30 5 7 12 0
12 0 7 30 5
3
1 4
2 5
3 3
```

Shelves 1 and 4 swap, then shelves 2 and 5. Shelf 3 is swapped with itself, so it keeps its 7 books.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can the two positions be the same?" is a small question that breaks many swap functions.

Let's break the statement into its **key parts**:

- We get `n` **book counts** and then `q` **orders** `i j`.
- The orders use **shelf numbers from 1**, but `swapAt` gets **box numbers from 0**. The harness already passes `i - 1` and `j - 1`.
- The function **returns nothing**. This is important: the swap must happen **in the caller's boxes**, or `main` sees nothing.
- The orders run **one after another**. Each swap works on the result of the one before.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void swapAt(vector<int>& a, int i, int j) {
    // box i gets the old a[j], box j gets the old a[i]
}
```

We don't know the three lines yet. But we know the `&` makes `a` **another name for `main`'s vector**, and that `i` and `j` are plain copies of two numbers, which is fine: we never need to change them.

### Questions about the shelves

- Can there be only 1 shelf? **Yes**. Then every order is `1 1`.
- Can a shelf be empty? **Yes**. A count can be 0.
- How many shelves and orders? **Up to 3·10^4 each.**

### Questions about the orders

- Can `i` be bigger than `j`? **Yes**. A swap does not care about the order of the two.
- Can `i` equal `j`? **Yes**. Then nothing should change.
- Can the same pair come twice? **Yes**. The second swap undoes the first.

> **Note:** Write down every "Yes" you get. Each one is a test you should run by hand before you submit.

### Questions about the output

- One line, `n` counts, single spaces. The harness prints it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
12 0 7 30 5, swaps 1 4 / 2 5 / 3 3   ->  30 5 7 12 0
```

**Why this example?** Two real swaps and one swap of a shelf with itself, all in one small test.

```text
4 9 2, swaps 1 2 / 1 2               ->  4 9 2
```

**Why this example?** The same swap twice. The answer equals the input, which checks that a swap is exact and loses nothing.

```text
7, swap 1 1                          ->  7
```

**Why this example?** One shelf, swapped with itself. The smallest test, and the one that catches the clever tricks.

We will use the first example for our hand run. It has real swaps and a self swap, and it is small enough to keep in our head.

Some observations:

- A swap writes into **two boxes**. Whichever we write first, its old value is lost unless we kept it.
- So we need **one extra variable** to hold that value for a moment.
- Each order touches only two boxes. The rest of the array stays as it is.

### Brute force

The most direct idea: for each order, build a whole new list. Box `i` takes box `j`'s count, box `j` takes box `i`'s count, and every other box is copied as it was.

```python
new_shelves = []
for box in range(n):
    if box == i:
        new_shelves.append(shelves[j])
    elif box == j:
        new_shelves.append(shelves[i])
    else:
        new_shelves.append(shelves[box])
shelves = new_shelves
```

This is correct, even for `i = j`. But every order copies all `n` boxes: `3·10^4` orders on `3·10^4` shelves is about `9·10^8` steps. And it never uses the chapter's idea of changing the caller's array.

### Optimal

We swap **in place**, with a temporary:

```python
def swap_at(a, i, j):
    temp = a[i]
    a[i] = a[j]
    a[j] = temp
```

Let's run it by hand on `12 0 7 30 5`. The harness turns order `1 4` into boxes `0` and `3`:

- `temp = a[0] = 12`. Then `a[0] = a[3] = 30`, and `a[3] = temp = 12`. Now `30 0 7 12 5`.
- Order `2 5` is boxes `1` and `4`: `temp = 0`, `a[1] = 5`, `a[4] = 0`. Now `30 5 7 12 0`.
- Order `3 3` is boxes `2` and `2`: `temp = 7`, `a[2] = a[2] = 7`, `a[2] = temp = 7`. Nothing changes.

The answer is `30 5 7 12 0`.

A wrong turn worth seeing: without `temp`, we write `a[i] = a[j]` and then `a[j] = a[i]`. On boxes `0` and `3` the first line makes `a[0] = 30`, and the second line copies that same `30` back into box `3`. Now both boxes hold `30` and the `12` is gone. Another trap is the "no temporary" trick `a[i] = a[i] + a[j]; a[j] = a[i] - a[j]; a[i] = a[i] - a[j];`. It works for two different boxes, but for `i = j` the first line makes box `2` hold `14`, the second makes it `0`, and the shelf loses all 7 books. **Lesson: a swap needs a temporary, and every swap must be checked once with `i = j`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the C++ parameter `a` have `&`? Yes.
- Do we write into `a[i]` and `a[j]` themselves, not into copies of them? Yes.
- Is the old `a[i]` saved before box `i` is written over? Yes, in `temp`.
- Does `i = j` leave the box unchanged? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: for each order, first `temp` keeps box `i`, then both boxes get their new counts.

[[visual:swap-shelves-dry-run]]

### What is the time complexity?

Each swap is three assignments, so the time complexity is `O(1)` per order and `O(n + q)` for the whole program with reading and printing.

### What is the space complexity?

`O(1)` extra: one `temp`. The brute force built a new list of `n` boxes for every order.

### Interesting observations

- A function `swapTwo(int x, int y)` swaps only its own copies. In C++ it needs `int& x, int& y`; in Java it cannot be written for two `int` variables at all, which is why we pass the **array** and two **positions**.
- The caller's array is shared, but `i` and `j` are copies. That is fine, because we only read them.
- Swapping a pair twice gives back the start. That makes a good self-test.

### Common mistakes

- Swapping copies (`int x, int y` without `&`), so nothing changes.
- No temporary, so both boxes end with the same count.
- The `+` and `-` trick, which turns a box into `0` when `i = j`.

### Edge cases our tests check

One shelf, `i = j` orders, the same pair twice, empty shelves, the counts `0` and `1000`, and `30000` orders on `30000` shelves.

### Interview follow-ups

- "Reverse the whole row of shelves in place." Swap box `k` with box `n - 1 - k` for the first half only.
- "Move shelf 1's books to the end and shift the rest left." That is a rotation by one, built from a chain of swaps or one saved value.

**Reflection links a new idea to an old one: the three-line swap you already knew becomes a tool for the caller's array once it gets the array and two positions.**
