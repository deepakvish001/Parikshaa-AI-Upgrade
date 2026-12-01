## Problem

**Sort `n` numbers with a fixed top-down merge sort (left half gets the extra number, ties go left) and count the jumps: the merge steps in which a right number is taken while a left number is still waiting.**

```text
Input           Output
6               1 2 3 5 5 8
5 1 5 2 8 3     4
```

The merges are `[5]+[1]` (1 jumps), `[1 5]+[5]` (a tie, no jump), `[2 8]+[3]` (3 jumps), and `[1 5 5]+[2 3 8]` (2 and 3 jump). That is 4 jumps.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "what exactly is one jump?" Two counts look alike in this chapter, jumps and inversions, and they are not the same number.

Let's break the statement into its **key parts**:

- We must **sort** the numbers, and print them.
- The sort is a **fixed** algorithm: split at `mid = (lo + hi) / 2`, sort the left half, sort the right half, merge.
- The merge takes the **left number on a tie** (`a[i] <= a[j]`).
- A **jump** is one step of the merge loop in which the **right** number is taken. Only steps inside the loop count, because the leftover copy has no comparisons.
- Each jump adds **1**, no matter how many left numbers are still waiting.
- The merge uses one buffer `tmp`, **made once**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long sortCount(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    // base case: one number, no jumps
    // sort the left half, sort the right half (leap of faith)
    // merge into tmp, adding 1 for each right number taken in the loop
    // copy tmp back, return the total
}
```

We don't know every line yet. But we know it sorts a part of the array in place, uses the shared buffer, and returns a count.

### Questions about the input

- Can `n` be 1? **Yes.** Then there is no merge and the answer is 0 jumps.
- Can numbers repeat? **Yes.** Equal numbers are the reason the tie rule exists.
- Can numbers be negative? **Yes**, down to `-10^9`. They sort like any other numbers.
- How many numbers? **Up to `7 · 10^4`.**

### Questions about the output

- How many lines? **Two**: the sorted numbers, then the count.
- How big can the count be? Every merge has at most as many jumps as its right half has numbers. Over one level of the recursion that is at most about `n / 2`, and there are about 17 levels, so the count stays **below `10^6`**. An `int` would hold it, but a 64-bit integer costs nothing and is the habit for counts.
- Does the split matter for the answer? **Yes!** The sorted list does not depend on the split, but the jumps do. That is why the statement fixes `mid`.

> **Note:** The last question is the trap people miss. The sorted output is the same for every correct sort, so a judge cannot see from it whether you wrote merge sort at all. The jump count can see it: it depends on how you split and how you break ties. That is why this problem asks for it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
2 1   ->  1 2, 1 jump
```

**Why this example?** It is the smallest case with a merge: `[2]` and `[1]`. The right number 1 goes first while 2 waits, so it is one jump.

```text
30 40 10 20   ->  10 20 30 40, 2 jumps
```

**Why this example?** The two halves `[30 40]` and `[10 20]` are each sorted already. In the last merge, 10 goes ahead of two waiting numbers and so does 20. That is 2 jumps, while the list has 4 pairs out of order. It shows the difference between jumps and inversions.

```text
2 3 1   ->  1 2 3, 1 jump
```

**Why this example?** It has odd length. With `mid = (0 + 2) / 2 = 1`, the left half is `[2 3]` and the right half is `[1]`: one merge with a jump, so 1. If you split the other way, `[2]` and `[3 1]`, you get 2 jumps. The split rule matters.

We will use the first sample for the hand run. It has 6 numbers (two levels of splits), a tie, and both kinds of merges, with and without jumps.

Some observations:

- A jump happens only inside the merge loop, only in the `else` branch.
- In a merge, a right number is taken while a left number waits exactly when it is **smaller than the biggest left number**. If it is smaller, the biggest left number is still waiting when it goes. If it is not smaller, every left number is smaller or equal, so all of them have gone first (ties go left).
- So the jumps of one merge = how many right numbers are smaller than the last (largest) left number. This gives a second way to compute the same count, which is handy for checking.

Why is the second observation true? Take one merge, a right number `x`, and the largest left number `M`.

- If `x < M`: the merge can take `M` only after comparing it with a right number `r` where `M <= r`. Every right number up to `x` is at most `x`, which is smaller than `M`. So `M` is still waiting when `x` is taken: a jump.
- If `x >= M`: when `x` reaches the front of the right half, every left number `y` still waiting has `y <= M <= x`. So `a[i] <= a[j]` holds again and again, and the left numbers go first until the left half is empty. Only then is `x` taken: no jump.

One clean rule, no simulation needed.

### Brute force

The observation gives a simple checker. Split the list with slices the same way, count the right numbers smaller than the largest left number, and glue the two sorted halves with `sorted()`:

```python
def jumps_of(arr):
    if len(arr) <= 1:
        return 0, arr
    half = (len(arr) + 1) // 2
    cl, left = jumps_of(arr[:half])
    cr, right = jumps_of(arr[half:])
    here = sum(1 for x in right if x < left[-1])
    return cl + cr + here, sorted(left + right)
```

`half = (len + 1) // 2` gives the left half the extra number, the same as `mid = (lo + hi) // 2` on indexes. This is correct and short, but it builds new lists at every call and it never writes the merge, which is the whole point of the problem. It is our **brute force**, used only to check small tests.

### Optimal

Now the real merge sort, with the count added in one place.

- **Base case:** `lo >= hi`. One number (or none) is sorted. Return 0.
- **Recursive case:** `mid = (lo + hi) / 2`. By the **leap of faith**, `sortCount(lo, mid)` sorts the left half and returns its jumps, and `sortCount(mid + 1, hi)` does the same for the right half. Add the two counts.
- **Combine:** merge the two sorted halves into `tmp[lo..hi]` with two pointers. When the loop takes the right number, add 1. Copy the leftovers, then copy `tmp[lo..hi]` back to `a[lo..hi]`.

```python
def sort_count(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    jumps = sort_count(a, tmp, lo, mid) + sort_count(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            jumps += 1
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return jumps
```

Let's draw the recursion tree of the first sample, `5 1 5 2 8 3` (indexes 0 to 5). Each node is a call `sortCount(lo, hi)`.

```text
[0..5]  5 1 5 2 8 3            mid = 2
├── [0..2]  5 1 5              mid = 1
│   ├── [0..1]  5 1            mid = 0
│   │   ├── [0..0]  5          base case, 0
│   │   └── [1..1]  1          base case, 0
│   │   merge [5] + [1]        -> 1 5      jumps 1
│   └── [2..2]  5              base case, 0
│   merge [1 5] + [5]          -> 1 5 5    jumps 0 (5 = 5 goes left)
└── [3..5]  2 8 3              mid = 4
    ├── [3..4]  2 8            mid = 3
    │   ├── [3..3]  2          base case, 0
    │   └── [4..4]  8          base case, 0
    │   merge [2] + [8]        -> 2 8      jumps 0
    └── [5..5]  3              base case, 0
    merge [2 8] + [3]          -> 2 3 8    jumps 1
merge [1 5 5] + [2 3 8]        -> 1 2 3 5 5 8
```

Now the last merge step by step, from index 0 of each half. Left `L = [1 5 5]`, right `R = [2 3 8]`.

```text
i  j  L[i]  R[j]  compare        takes  jump?
0  0  1     2     1 <= 2  yes    1      no
1  0  5     2     5 <= 2  no     2      yes (1)
1  1  5     3     5 <= 3  no     3      yes (2)
1  2  5     8     5 <= 8  yes    5      no
2  2  5     8     5 <= 8  yes    5      no
3  2  -     8     L empty        8      no, leftover copy
```

This merge has 2 jumps. Adding up the tree: `1 + 0 + 0 + 1 + 2 = 4`. The output is `1 2 3 5 5 8` and `4`.

Let's also check the second sample, `7 -2 7 0 -5 3 3 -1`, merge by merge, in the order the calls finish. For each merge we only need the largest left number and the right numbers below it.

```text
merge             largest left  right numbers below it  jumps
[7] + [-2]        7             -2                      1
[7] + [0]         7             0                       1
[-2 7] + [0 7]    7             0 (7 is a tie)          1
[-5] + [3]        -5            none                    0
[3] + [-1]        3             -1                      1
[-5 3] + [-1 3]   3             -1 (3 is a tie)         1
[-2 0 7 7] + [-5 -1 3 3]  7     -5 -1 3 3               4
```

`1 + 1 + 1 + 0 + 1 + 1 + 4 = 9`. Notice the two ties with 7 and with 3: they are not jumps, because the left copy goes first. Negative numbers need nothing special; `<=` compares them like any others.

Look at how the frames live on the stack. When the merge of `[1 5 5]` and `[2 3 8]` runs, the calls for `[0..2]` and `[3..5]` have already returned. At the deepest point the stack holds `[0..5]`, `[0..2]`, `[0..1]` and `[0..0]`: four frames for six numbers. For `7 · 10^4` numbers the deepest chain is about 17 frames, because each level halves the length.

> **Note:** The jumps of a call are counted by that call's own merge. Both recursive calls bring back the jumps **inside** their halves; the merge adds the jumps **across** the two halves. Inside + inside + across is the same split you will use for inversions in the next problem.

Now the wrong turns, because each one is a mistake people really make with merge sort.

**Wrong turn 1: the loop bound.** People who learnt half-open ranges (`[lo, mid)`) often write `while i < mid`. Here the left half is `a[lo..mid]`, with `mid` included. With `i < mid`, the number `a[mid]` is never copied, `k` stops one cell short, and the last cell of `tmp[lo..hi]` keeps an old value. On `2 1` the left half `[2]` is skipped entirely and the output becomes `1 0`. **Lesson: decide once whether your ranges include `hi`, and write every loop of the merge with the same convention.**

**Wrong turn 2: no buffer.** "Why copy into `tmp`? Write the merge straight into `a`." When the right number goes first, it is written into `a[k]`, and `a[k]` is a left number that has not been placed yet. It is gone. On `30 40 10 20` the last merge writes 10 over 30. The next comparison reads `a[0]` as the left number, finds 10 there instead of 30, and copies it again. The output is `10 10 10 20`: 30 and 40 have disappeared. **Lesson: the merge reads from two halves while it writes the result; the result needs its own place, and one buffer made once in `main` is enough for the whole sort.**

**Wrong turn 3: adding `mid - i + 1`.** This is the line from the inversion count: when the right number goes first, it passes all `mid - i + 1` left numbers that are still waiting. That counts pairs, not events. On the first sample it gives 6, not 4. **Lesson: before you add to a counter, say in words what one unit of the counter is. Here one unit is one step of the loop.**

There is also a quiet mistake about the tie: with `a[i] < a[j]` the merge sends the right 5 ahead of the left 5 in `[1 5] + [5]`, and that counts as a jump. The first sample then gives 5. The sorted output would still be right, which makes this bug hard to see without the count.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `lo >= hi`, returning 0? Yes.
- Is `mid = lo + (hi - lo) / 2`, with the left half `a[lo..mid]` including `mid`? Yes. (`lo + (hi - lo) / 2` is the same as `(lo + hi) / 2` here and never overflows.)
- Does the loop take the left number on `a[i] <= a[j]`? Yes.
- Is `jumps` increased by exactly 1, and only inside the loop's `else` branch? Yes.
- Are both leftovers copied, and then `tmp[lo..hi]` copied back? Yes.
- Is `tmp` made once in `main`? Yes. Making a new list in every call would also be correct, but it allocates about `n log n` cells in total and is slower.

The Java and C++ versions read the numbers as `int` / `long long`; the values fit in 32 bits, and the count is kept as `long` / `long long`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: a frame for every jump inside a merge, and a frame when a part is fully merged.

[[visual:merge-jumps-dry-run]]

### What is the time complexity?

Each level of the recursion tree splits the array into parts whose lengths add up to `n`, and merging a part of length `L` costs `O(L)`. So each level costs `O(n)`. The lengths halve at every level, so there are about `log2 n` levels (17 for `7 · 10^4`). The time complexity is `O(n log n)`: roughly `1.2 · 10^6` merge steps here, which is fast in every language.

### What is the space complexity?

The buffer `tmp` has `n` cells, and the stack has about `log2 n` frames. So the extra space is `O(n)`.

### Interesting observations

- Already sorted input has 0 jumps: in every merge, the largest left number is at most the smallest right number.
- The most jumps come from a reversed input: then every right number is smaller than every left number, and every merge has as many jumps as its right half has numbers.
- A merge of a left part of length `p` and a right part of length `q` has at most `q` jumps, one per right number. That is where the bound "below `10^6`" in the output questions comes from.
- The jump count is always at most the inversion count, because every jump passes at least one waiting left number. They are equal only when every jump passes exactly one left number.
- The jumps of one merge equal "right numbers smaller than the largest left number". So the count depends on how the list is split. Two correct sorting programs can print the same sorted list and different jump counts if they split differently.

### Common mistakes

- `while i < mid` with an inclusive `mid`: a lost number and a stale value.
- Merging into `a` without a buffer: left numbers get overwritten.
- Adding `mid - i + 1`: that counts inversions.
- `<` instead of `<=`: ties become jumps.
- Counting leftover copies as jumps: those steps have no comparison and no waiting left number.
- Making a new buffer in every call: correct, but much slower.

### Testing against the brute force

The brute force above and the real merge sort compute the same count in two different ways: one counts events during the merge, the other uses the "smaller than the largest left number" rule. That makes them a good pair for a stress test. Generate many short lists with values from a tiny range such as 0 to 3 (so ties are everywhere) and lengths from 1 to 12 (so odd lengths and uneven splits appear), run both, and compare. A `<` in place of `<=` fails within a few runs, because ties are common. A wrong split side fails on almost every odd length. If you also compare the sorted line, the missing-buffer bug and the `i < mid` bug fail at once, because they lose numbers.

### Edge cases our tests check

A single number, a pair with a jump and a pair with a tie, the smallest and largest values, sorted and reversed input, all-equal input, `30 40 10 20` (jumps differ from inversions), an odd length where the split side matters, a zigzag input, inputs with only 4 distinct values, inputs whose two halves are each sorted, and `7 · 10^4` numbers in many shapes.

### Interview follow-ups

- "Count inversions instead." Add `mid - i + 1` at the jump. That is the next problem.
- "Make it iterative." Bottom-up merge sort: merge runs of width 1, 2, 4, and so on. The split then follows powers of two, so the jump count can differ from this one.
- "Why not quicksort?" Quicksort is not stable and its worst case is `O(n^2)`; merge sort is stable and always `O(n log n)`, at the cost of the buffer.

**Reflection links a new idea to an old one: merge sort is the leap of faith from recursion plus the two-pointer merge from the last problem, and a counter placed on exactly one line of that merge turns the sort into a measuring tool.**
