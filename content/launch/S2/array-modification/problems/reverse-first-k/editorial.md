## Problem

**We get a rack of `n` book codes and a number `k`. We must reverse only the first `k` codes, inside the same array, with a function `reverseFirstK(a, k)`, and leave every code from box `k` on where it is.**

```text
Input                    Output
10 7                     6 11 8 2 14 9 5 3 17 12
5 9 14 2 8 11 6 3 17 12
```

The first seven codes turn around: `5 9 14 2 8 11 6` becomes `6 11 8 2 14 9 5`. The last three, `3 17 12`, do not move.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- We get one array `a` of `n` codes and a number `k`.
- Only boxes `0` to `k - 1` change. **Boxes `k` to `n - 1` must not move.** This is the important part.
- We change `a` **in place**. The function returns nothing.
- Repeats stay. Two equal codes are both printed.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void reverseFirstK(vector<int>& a, int k) {
    int left = 0;
    int right = k - 1;
    // swap pairs from both ends of the part, inwards
}
```

This is the reverse in place from the lesson. The only new thing is where `right` starts.

### Questions about the array

- Can the rack be empty? **No**. `n` is at least 1.
- How long can it be? **Up to 10^5**.
- Can two codes be equal? **Yes**.

### Questions about k

- Can `k` be 0? **No**. It is at least 1.
- Can `k` be bigger than `n`? **No**. At most `n`.
- Can `k` equal `n`? **Yes**. Then the whole rack is reversed. Keep this case in mind.

### Questions about the output

- One line, single spaces, all `n` codes. The harness prints `a` for us.

> **Note:** "From 1 to n" questions about `k` are not boring. The two ends, `k = 1` and `k = n`, are where off-by-one bugs live.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 7:  5 9 14 2 8 11 6 3 17 12  ->  6 11 8 2 14 9 5 3 17 12
```

**Why this example?** `k` is odd and smaller than `n`. We see a middle value that stays, and a tail that must not move.

```text
k = 5:  31 4 4 18 1000000  ->  1000000 18 4 4 31
```

**Why this example?** `k = n`. The part is the whole rack, so the last box we touch is box `n - 1`. It also has a repeat.

```text
k = 1:  9 4  ->  9 4
```

**Why this example?** A part of one box. There is nothing to swap, so the loop must not run.

We will hand run the first example: ten boxes, a part of seven, and three boxes that must stay. That covers the main idea and the tail.

Some observations:

- The part is boxes `0` to `k - 1`. Its last box is `k - 1`, **not** `k`.
- Box `0` pairs with box `k - 1`, box `1` with box `k - 2`. Every pair adds up to `k - 1`.
- Each swap fixes two boxes, so we need about `k / 2` swaps. The tail costs nothing.

### Brute force

The first idea: copy the first `k` codes backwards into a new list, then copy them back.

```python
b = []
i = k - 1
while i >= 0:
    b.append(a[i])
    i -= 1
for j in range(k):
    a[j] = b[j]
```

This is correct and `O(k)`. But it builds a second array of size `k`. We can do the same work with swaps and one extra variable.

### Optimal

We use **two pointers** on the part: `left` starts at `0`, `right` starts at `k - 1`. While `left < right`, swap `a[left]` and `a[right]`, then move both inwards.

```python
def reverse_first_k(a, k):
    left = 0
    right = k - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp
        left += 1
        right -= 1
```

Let's run it by hand on `5 9 14 2 8 11 6 3 17 12` with `k = 7`, starting from index `0`:

- Start: `left = 0`, `right = 6`.
- Swap boxes `0` and `6`: `5` and `6`. Now `6 9 14 2 8 11 5 3 17 12`.
- `left = 1`, `right = 5`: swap `9` and `11`. Now `6 11 14 2 8 9 5 3 17 12`.
- `left = 2`, `right = 4`: swap `14` and `8`. Now `6 11 8 2 14 9 5 3 17 12`.
- `left = 3`, `right = 3`. `left < right` is false, so we stop. The `2` stays in box `3`.

Boxes `7`, `8` and `9` were never touched. That matches the expected output.

A wrong turn worth seeing: "Start `right` at `k`, because the part has `k` boxes." Let's try it on `10 20 30 40 50` with `k = 3`. The first swap is boxes `0` and `3`: we get `40 20 30 10 50`. Then `left = 1`, `right = 2`: we get `40 30 20 10 50`. The right answer is `30 20 10 40 50`. Box `3` was outside the part, yet it moved. And with `k = n`, `right = n` is not a box at all: Java throws `ArrayIndexOutOfBoundsException`, C++ reads memory it does not own. **Lesson: a part of `k` boxes ends at index `k - 1`. Count boxes from `1`, but name them from `0`.**

Another slip is reversing the wrong end: starting at `n - k` and `n - 1` reverses the **last** `k` books. With `k = n` it gives the right answer by luck, so a test with `k < n` is needed to catch it.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `right` start at `k - 1`, not at `k` or `n - 1`? Yes.
- Is the loop test `left < right`, so each pair is swapped once? Yes.
- Do we save `a[left]` in `tmp` before we overwrite it? Yes.
- Is any box with index `k` or more touched? No.
- With `k = 1`, does the loop skip? Yes, `0 < 0` is false.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, swap by swap.

[[visual:reverse-first-k-dry-run]]

### What is the time complexity?

The loop does `k / 2` swaps and each swap is three assignments, so the time complexity is `O(k)`, at most `O(n)`. Reading and printing the rack is `O(n)` anyway.

### What is the space complexity?

`O(1)` extra: two indexes and one `tmp`. The brute force needed `O(k)` for its copy.

### Interesting observations

- Reversing any part `lo` to `hi` is the same loop with `left = lo` and `right = hi`. This problem is the part `0` to `k - 1`.
- `left + right` stays `k - 1` in every step.
- Three such part-reversals make a rotation. We will use that in `rotate-huge-k`.

### Common mistakes

- Starting `right` at `k`: wrong pairs, and an out-of-bounds box when `k = n`.
- Looping `i` over all `k` boxes and swapping `a[i]` with `a[k - 1 - i]`: the second half swaps everything back.
- Reversing the last `k` instead of the first `k`.
- Taking `vector<int> a` without `&` in C++: the function changes a copy.

### Edge cases our tests check

`k = 1`, `k = 2`, `k = n` (even and odd), every code equal, a rack where the first and last parts look alike, and racks of `10^5` books with `k` small, half and full.

### Interview follow-ups

- "Reverse every block of `k` boxes." Run the same loop on boxes `0` to `k - 1`, then `k` to `2k - 1`, and so on.
- "Reverse boxes `l` to `r`." Start `left = l`, `right = r`.

**Reflection links a new idea to an old one: reversing part of an array is the full reverse with a different right end, and `k - 1` is that end.**
