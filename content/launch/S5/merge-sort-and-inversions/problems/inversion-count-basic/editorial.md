## Problem

**Count the pairs of coaches `i < j` whose rake numbers are out of order, `c[i] > c[j]`, for up to `7 · 10^4` coaches. Equal numbers do not count. The answer can pass `2^31 - 1`.**

```text
Input              Output
5                  7
40 20 50 20 10
```

40 is out of order with 20, 20 and 10 (3 pairs). The first 20 with 10 (1). 50 with 20 and 10 (2). The second 20 with 10 (1). That is 7. The two 20s are equal, so they are not a pair.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions decide everything: "do equal numbers count?" and "how big can the answer be?"

Let's break the statement into its **key parts**:

- We get one list `c` of `n` numbers.
- A pair is two **positions** `i < j`. The order of positions matters: the coach nearer the engine is `i`.
- The pair counts when `c[i] > c[j]`, **strictly** bigger.
- We print **one number**: how many such pairs exist.
- The count can be **bigger than `2^31 - 1`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // base case: one coach, no pair
    // pairs inside the left half + pairs inside the right half (leap of faith)
    // + pairs across the halves, counted during the merge
}
```

We don't know every line yet. But we know the function sorts its part and returns a 64-bit count.

### Questions about the input

- Can `n` be 1? **Yes.** Then there is no pair and the answer is 0.
- Can two coaches have the same number? **Yes.** Such a pair is **not** out of order.
- How big are the numbers? **From 1 to `10^9`.** They fit in a 32-bit `int`; only the count needs 64 bits.
- How many coaches? **Up to `7 · 10^4`.**

### Questions about the output

- How big can the answer be? When every pair is out of order, it is `n(n-1)/2`. For `n = 7 · 10^4` that is `2449965000`. The largest 32-bit `int` is `2147483647`. **So the count needs 64 bits.**
- Is 0 possible? **Yes**, when the numbers never go down.

> **Note:** "The numbers fit in an `int`, so the answer fits too" is the trap. A count of pairs grows like `n^2`, much faster than the numbers themselves. Always estimate the biggest answer, not only the biggest input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
60 50 40 30 20 10   ->  15
```

**Why this example?** It is the second sample: a fully reversed train. Every one of the `6 · 5 / 2 = 15` pairs is out of order. This is the largest answer for 6 coaches, and its big brother with `7 · 10^4` coaches overflows an `int`.

```text
5 5   ->  0
```

**Why this example?** Two equal numbers. It is not an inversion, because the rule is strictly `c[i] > c[j]`.

```text
30 40 10 20   ->  4
```

**Why this example?** Split it in halves: `[30 40]` and `[10 20]`. Inside each half nothing is out of order. All 4 pairs go **across**: 30 with 10 and 20, 40 with 10 and 20. This is the case the merge must handle.

We will use the first sample for the hand run. It has a tie (the two 20s), pairs inside halves, and pairs across.

Some observations:

- Cut the list at `mid`. Every pair `i < j` is of exactly one kind: both in the left half, both in the right half, or `i` in the left and `j` in the right (**across**).
- Pairs inside a half are the same problem on a smaller list: that is a job for recursion.
- For the pairs across, the **order inside each half does not matter**. A left number is before every right number no matter how we rearrange the left half. So we may **sort** both halves first, and the across count stays the same.
- Once both halves are sorted, the across pairs can be counted in one merge.

### Brute force

Check every pair:

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] > a[j]:
            count += 1
```

It is correct, and it is the checker we trust. But it makes `n(n-1)/2` checks: `2.45 · 10^9` for `7 · 10^4` coaches. Even C++ needs more than a second for that, and Python needs minutes.

How slow is slow? Here is the work for a few train lengths:

```text
n          pairs n(n-1)/2     merge steps about n * log2(n)
10         45                 33
1000       499500             9966
70000      2449965000         1126655
```

For 10 coaches the two are close. For `7 · 10^4` coaches the brute force does about 2000 times more work. That gap, not the exact numbers, is the reason to look for something better.

Here is a complexity check. `O(n^2)` is too slow, so what is the target?

- `O(n)` would need to know, for each coach, how many smaller coaches are behind it, in `O(1)`. We have no structure for that yet.
- `O(n log n)` is the cost of sorting. The observation above says sorting the halves keeps the across count. That points at merge sort.

A wrong turn first. "Sort the whole list, and for each coach count the numbers smaller than it with binary search." That counts smaller coaches **anywhere** in the train, in front of it or behind it. Sorting forgets the positions, and the positions are what `i < j` is about. **Lesson: sorting the whole input destroys the order the question asks about. Merge sort only sorts a half after its own pairs are counted, so nothing is lost.**

### Optimal

Merge sort that returns a count:

- **Base case:** `lo >= hi`, one coach, no pair. Return 0.
- **Recursive case:** `mid = (lo + hi) / 2`. By the **leap of faith**, `countInversions(lo, mid)` counts the pairs inside the left half and sorts it; `countInversions(mid + 1, hi)` does the same for the right half.
- **Combine:** merge the two sorted halves. Each time the merge takes a **right** number `a[j]` while left numbers `a[i..mid]` still wait, add `mid - i + 1`.

Why `mid - i + 1`? The merge takes `a[j]` because `a[j] < a[i]`. The left half is sorted, so `a[i] <= a[i+1] <= ... <= a[mid]`. Then `a[j]` is smaller than **every** one of `a[i..mid]`, and each of them was before `a[j]` in the original train. That is `mid - i + 1` pairs. Left numbers before `i` have already gone to the output; each of them was at most some right number taken before `a[j]` (or at most `a[j]` itself), so it is at most `a[j]` and makes no pair with it.

```python
def count_inversions(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            inv += mid - i + 1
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
    return inv
```

Let's draw the recursion tree of the first sample, `40 20 50 20 10` (indexes 0 to 4).

```text
[0..4]  40 20 50 20 10            mid = 2
├── [0..2]  40 20 50              mid = 1
│   ├── [0..1]  40 20             mid = 0
│   │   ├── [0..0]  40            base case, 0
│   │   └── [1..1]  20            base case, 0
│   │   merge [40] + [20]         20 passes 40: +1        returns 1
│   └── [2..2]  50                base case, 0
│   merge [20 40] + [50]          no right number first   returns 1 + 0 + 0 = 1
└── [3..4]  20 10                 mid = 3
    ├── [3..3]  20                base case, 0
    └── [4..4]  10                base case, 0
    merge [20] + [10]             10 passes 20: +1        returns 1
merge [20 40 50] + [10 20]        across pairs: 5         returns 1 + 1 + 5 = 7
```

Now the last merge, step by step from index 0 of each half. Left `L = [20 40 50]` (`i` runs 0 to 2), right `R = [10 20]`.

```text
L waiting   R[j]  compare          takes  adds
20 40 50    10    20 <= 10? no     10     3 (20, 40, 50)
20 40 50    20    20 <= 20? yes    20     0 (tie goes left)
40 50       20    40 <= 20? no     20     2 (40, 50)
40 50       -     R empty          40 50  0
```

Across pairs: `3 + 2 = 5`. Total `1 + 1 + 5 = 7`, the expected output.

Let's also run the example `30 40 10 20`, where everything happens in one merge. Both halves `[30 40]` and `[10 20]` are already sorted and have 0 pairs inside.

```text
L waiting   R[j]  compare          takes  adds
30 40       10    30 <= 10? no     10     2 (30, 40)
30 40       20    30 <= 20? no     20     2 (30, 40)
30 40       -     R empty          30 40  0
```

`2 + 2 = 4`, and the brute force agrees: (30, 10), (30, 20), (40, 10), (40, 20).

Look at the second row of the first table. The right 20 meets the left 20, and the tie sends the **left** one first. If the right 20 went first, it would add 3 (20, 40 and 50 waiting), and one of those "pairs" is 20 against 20, which is not out of order.

> **Note:** At the deepest point the stack holds the frames `[0..4]`, `[0..2]`, `[0..1]` and `[0..0]`. Each frame keeps its own `inv`: the left call's result, then the right call's result, then the merge's additions. The count travels up the tree with the return values, exactly like the sorted halves do.

There is a second, equally good place to count. Instead of counting when a **right** number goes out, count when a **left** number goes out: at that moment the right numbers already taken, `j - (mid + 1)` of them, are exactly the right numbers smaller than it (ties went left, so they are strictly smaller). Each across pair is then counted once, from the side of its left number. Both versions give the same total. The first version is the usual one; the second one is the key to a later problem, where we need the count **per coach** and not only the total.

Why is the whole thing correct? By induction on the length of the part. A part of length 1 has 0 pairs, and the base case returns 0. For a longer part, assume the two calls return the right counts for their halves (the leap of faith) and leave them sorted. Every pair of the part is inside the left half, inside the right half, or across, never two of these. The merge counts each across pair exactly once: at the moment its right number goes out, while its left number is still waiting. So the sum is the count for the whole part.

Now the wrong turns. Each one is a real bug that gives the right answer on some tests.

**Wrong turn 1: adding 1.** "The right number went first, that's one inversion." On `30 40 10 20` the last merge adds 1 for 10 and 1 for 20, so 2 instead of 4. It counts merge events (the jumps of the last problem), not pairs. **Lesson: a right number that goes first is smaller than all the waiting left numbers, so it closes `mid - i + 1` pairs at once.**

**Wrong turn 2: `<` instead of `<=`.** With `if a[i] < a[j]`, a tie sends the right number first and adds pairs with equal numbers. On `5 5` it prints 1. On the first sample it prints 8. **Lesson: the tie rule of the merge must match the strictness of the question. Strict `>` in the question means `<=` keeps the left number.**

**Wrong turn 3: an `int` count.** Every random test passes, because a random list has about `n^2 / 4` pairs, around `1.2 · 10^9`. Only a nearly reversed train passes `2147483647` and wraps to a negative number. For the fully reversed train of `7 · 10^4` coaches the true answer is `2449965000`, and an `int` prints `-1845002296`: the true value minus `2^32`. **Lesson: test the largest answer, not only the largest input. A reversed list is the worst case for inversions.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the count 64-bit (`long long` / `long`) everywhere it is added and returned? Yes.
- Is the tie rule `a[i] <= a[j]`? Yes.
- Is the addition `mid - i + 1`, made only when the right number is taken? Yes.
- Are both leftovers copied, and `tmp[lo..hi]` copied back? Yes.
- Is `tmp` made once, in `main`? Yes.
- Is the depth safe? About 17 frames.

The `mid - i + 1` is an `int` expression, but in C++ and Java it is added to a 64-bit variable, so the sum is computed in 64 bits. Each single addition is at most `n`, which fits in an `int` anyway.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: one frame for every right number that crosses waiting left numbers, and one when a part is merged.

[[visual:inversions-dry-run]]

### What is the time complexity?

It is merge sort with one extra addition in the merge, so the same `O(n log n)`: about 17 levels, each doing `O(n)` work. For `7 · 10^4` coaches that is about `1.2 · 10^6` merge steps, compared with `2.45 · 10^9` checks for the brute force. The time complexity is `O(n log n)`.

### What is the space complexity?

The buffer `tmp` of `n` numbers and about `log2 n` stack frames: `O(n)` extra space.

### Interesting observations

- The answer is between 0 (sorted) and `n(n-1)/2` (strictly decreasing).
- The inversion count is the **minimum number of swaps of neighbouring coaches** needed to sort the train. Each such swap fixes exactly one out-of-order pair. The next problem builds on this.
- The merge loses nothing. When a half is sorted, its inside pairs are already counted, and the across pairs do not depend on the order inside the halves.
- In the first sample, 2 of the 7 pairs are found deep in the tree (40 with 20, and 20 with 10) and 5 are found by the top merge. In general most pairs are found near the top, where the halves are long.
- A random train has about `n(n-1)/4` inversions on average: each pair is out of order with chance one half. That is why random tests do not reach the `int` limit, and a reversed train is needed.
- The input array ends up sorted. If you need the original order later, copy it first.
- Equal numbers sit next to each other in sorted order, and the `<=` merge never counts them. With `<` the same code would count pairs with `c[i] >= c[j]`, a different question.

### Common mistakes

- Adding 1 instead of `mid - i + 1`.
- `<` in the merge: equal coaches counted.
- An `int` count: wrong only on the biggest answers, so easy to miss.
- Counting during the leftover copy: those numbers make no new pairs.
- Sorting the whole list first and then counting: the positions are lost.
- Making a new buffer inside every call: still correct, but it allocates about `n log n` cells in total and is much slower than one shared `tmp`.
- Splitting with `mid = (lo + hi + 1) / 2` and then recursing on `lo..mid`: a part of length 2 never shrinks, and the recursion never ends.

### Testing against the brute force

The brute force is the perfect partner for a stress test: two loops, nothing to get wrong. Run both on thousands of short random lists with values from 1 to 3 (ties everywhere) and lengths from 1 to 12. The `<` bug and the add-1 bug show up in the first few runs. The `int` bug never shows up on short lists, which is why our tests include a reversed train of `7 · 10^4` coaches.

### Edge cases our tests check

One coach, one pair in and out of order, a pair of equal numbers, the smallest and largest numbers, all-equal coaches, a sorted train, decreasing blocks of equal numbers, zigzags with ties, `30 40 10 20`, one big coach in front, nearly sorted trains, and a reversed train of `7 · 10^4` coaches whose answer `2449965000` needs 64 bits.

### Interview follow-ups

- "How many adjacent swaps sort the train?" The inversion count. Next problem.
- "Count pairs with `c[i] > 2 · c[j]`." The merge comparison and the count condition are no longer the same, so count with a separate pass before merging. That comes two problems later.
- "Print the pairs themselves." Then the output alone can have `2.45 · 10^9` lines, so no algorithm can be fast; ask how many pairs to print before choosing a method.
- "The train is very long and arrives in pieces." Count inside each piece, sort each piece, and count across pieces with merges, the same split one level up.
- "Can you do it without merge sort?" Yes, with a Fenwick tree over the values. You will learn it in a later stage; merge sort needs no extra structure.

**Reflection links a new idea to an old one: "inside the left + inside the right + across" is the leap of faith applied to counting, and sorting the halves is allowed exactly because the across pairs do not care about the order inside each half.**
