## Problem

**Given the heights `a[1..n]` of `n` posts in order and a limit `k` (which can be negative), count the pairs `i < j` with `a[i] − a[j] > k`. `n` can be `2 · 10^5`.**

```text
Input          Output
5 2            5
7 2 9 3 4
```

The drop pairs are (7, 2), (7, 3), (7, 4), (9, 3) and (9, 4): each first height is more than 2 above the later one.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question that matters most is "can `k` be negative?". The answer is yes, and it decides which version of the merge sort count is correct.

Let's break the statement into its **key parts**:

- We look at **pairs `i < j`**: the first post must come first. `(9, 7)` in the sample is not a pair, because 9 comes after 7.
- The rule is **`a[i] − a[j] > k`**, strictly greater. A difference exactly equal to `k` does not count.
- `k` can be **negative**, zero or positive. With `k = 0` the rule is `a[i] > a[j]`: a plain **inversion**.
- Heights can be negative, and equal heights are allowed.
- We print **how many** pairs, not the pairs.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long sortCount(vector<long long>& a, int lo, int hi, long long k) {
    // sort a[lo..hi] with merge sort
    // return the number of pairs i < j inside a[lo..hi] with a[i] - a[j] > k
}

long long countDropPairs(vector<long long> a, long long k) {
    return sortCount(a, 0, (int)a.size() - 1, k);
}
```

We don't know every line yet. But the name says what we will do: the inversion count from the lesson, with the rule shifted by `k`.

### Questions about the input

- Can a height be negative? **Yes.**
- Can two heights be equal? **Yes.**
- How big is a height? **Up to `10^9` in size.**
- Can `k` be negative? **Yes**, down to `−2 · 10^9`.
- How big can `k` be? **Up to `2 · 10^9`.** That still fits in a 32-bit `int`, but `a[j] + k` can reach `10^9 + 2 · 10^9 = 3 · 10^9`, which does not.
- How big is `n`? **Up to `2 · 10^5`.**

### Questions about the method

- What does a negative `k` mean in words? A pair counts even if the later post is a little **higher**, as long as it rises by less than `−k`. With `k = −3`, a rise of 2 counts.
- Is the order of the posts important? **Yes.** `i < j` is part of the rule, so we cannot just sort the heights and forget where they were.
- Must we use merge sort? **Yes, the statement asks for it**, and it is the tool that keeps the order information we need.

### Questions about the output

- How big is the answer? At most `n(n − 1) / 2`. For `n = 2 · 10^5` that is **`19999900000`**, past `2147483647`. So the count needs **64 bits**.
- What if no pair counts? Print **0**.

> **Note:** Here three numbers have three different sizes: a height (fits in `int`), `a[j] + k` (does not fit), and the count (does not fit). Writing them down one by one before coding is how you avoid an overflow that only shows up on one hidden test.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 0, a = [6, 5, 4, 3, 2, 1]   ->  15
```

**Why this example?** With `k = 0` the problem is exactly the inversion count from the lesson. A falling list has every pair inverted: `6 · 5 / 2 = 15`. It tells us the new problem includes the old one.

```text
n = 4, k = -1, a = [5, 5, 6, 4]        ->  4
```

**Why this example?** With `k = −1` the rule `a[i] − a[j] > −1` means `a[i] − a[j] ≥ 0`, so **equal heights count**: the pair (5, 5) is a drop pair here, though it is never an inversion. Ties behave differently once `k` is negative.

```text
n = 6, k = 3, a = [5, 2, 8, 5, 2, 9]   ->  1
```

**Why this example?** The differences 5 − 2, 5 − 2 and 8 − 5 are all **exactly** 3, and none of them counts, because the rule is strict. Only 8 − 2 = 6 counts. A method that uses `≥` instead of `>` prints 4 here.

Let's pick the first sample as our main example: `a = [7, 2, 9, 3, 4]`, `k = 2`. It has drops and rises, it has a pair that would count with a smaller `k` (7 − 4 = 3 counts, 3 − 4 = -1 does not), and it is small enough to check every pair by hand.

Let's start from index 0 and check every pair:

```text
i = 0 (7):  7-2 = 5 yes   7-9 = -2 no   7-3 = 4 yes   7-4 = 3 yes
i = 1 (2):  2-9 = -7 no   2-3 = -1 no   2-4 = -2 no
i = 2 (9):  9-3 = 6 yes   9-4 = 5 yes
i = 3 (3):  3-4 = -1 no
count = 5
```

Some observations:

- **The rule compares a first item with a later item.** That is the shape of an inversion count. We have a tool for it: count during merge sort.
- **`a[i] − a[j] > k` is the same as `a[i] > a[j] + k`.** For a fixed later item `a[j]`, the good earlier items are simply the ones bigger than a threshold, `a[j] + k`.
- **The threshold can be below `a[j]`** (when `k < 0`). Then some earlier items that are equal to `a[j]`, or even a little smaller, count too.

### Brute force

The first idea follows the statement: two loops over all pairs.

```python
count = 0
for i in range(n):
    for j in range(i + 1, n):
        if a[i] - a[j] > k:
            count += 1
```

It is correct and simple. It checks `n(n − 1) / 2` pairs, so it is **`O(n^2)`**. For `n = 2 · 10^5` that is about `2 · 10^10` checks: about 20 seconds in C++ and far longer in Python.

Keep this brute force. It is too slow for the big tests, but it is short enough that it is almost certainly right, and later it becomes the referee for the fast solution: on small inputs both must print the same number. A slow, obvious solution is not wasted work; it is the measuring stick for the clever one.

What would be better? The complexity boxes:

- **`O(n log n)`**: sorting, or a divide and conquer with `O(n)` work per level.
- **`O(n)`**: one pass with a hash map or a window. A hash map answers "how many equal to x", not "how many bigger than x", so it does not help here.
- **`O(log n)`** per item: binary search in something sorted.

Here is a tempting idea for the `O(n log n)` box: sort the heights, then for each height count the bigger ones with binary search. **But that is the wrong answer!** Sorting forgets which post came first. In the sample, 9 is bigger than `7 + 2`, but 9 comes **after** 7, so `(9, 7)` is not a pair. Plain sorting would count it.

**Lesson: when the rule needs "`i` comes before `j`", a plain sort destroys the information. Merge sort is different: inside each call, it knows which items came from the left half and which from the right.**

### Optimal

Let's recall how merge sort counts inversions, and then change only what must change.

`sortCount(a, lo, hi)` cuts `a[lo..hi]` at `mid`. Every pair `i < j` inside the range is one of three kinds:

- both in the left half: the call on the left half counts them (we trust it);
- both in the right half: the call on the right half counts them (we trust it);
- **cross pairs**: `i` in the left half, `j` in the right half.

After the two calls return, both halves are **sorted**, and every left item came from a position before every right item. So any left item with any right item is a real pair `i < j`. We can count the cross pairs from the values alone.

Now fix one right item `a[j]`. A left item `a[i]` is good when `a[i] > a[j] + k`. The left half is sorted, so the good left items are the **biggest** ones: a block at the end of the left half, `a[p..mid]`, where

- `p` = the first left position with `a[p] > a[j] + k`.

The number of good left items is `mid − p + 1` (zero when `p = mid + 1`).

Walk `j` through the right half from left to right. The right half is sorted, so `a[j]` only grows, and so does the threshold `a[j] + k`. A left item that was too small for one `a[j]` is too small for every later `a[j]`. So **`p` only moves right**. Over one call, `p` moves at most over the left half and `j` over the right half: `O(hi − lo + 1)` steps, the same as the merge.

> **Note:** The pointer pass runs **before** the merge, on the two sorted halves, as a separate loop. This is the same pattern as the `a[i] > 2 · a[j]` example in the lesson: when the counting rule is not the merge's own comparison, count first, then merge.

Could we use binary search instead of the pointer? Yes, and it is a fine first version. The left half is sorted, so for each right item we can binary search the first left item bigger than `a[j] + k`. That costs `O(log n)` per right item, so a call on `m` items costs `O(m log m)` instead of `O(m)`, and the whole sort becomes `O(n log^2 n)`: about `2 · 10^5 · 18 · 18 ≈ 6.5 · 10^7` steps. That is fast enough here, but the pointer is both simpler and faster, because it uses one more fact: the right half is **also** sorted, so the answer for the next `a[j]` starts where the last one ended.

Pseudocode:

```text
sortCount(a, lo, hi):
    if lo >= hi: return 0
    mid = (lo + hi) / 2
    total = sortCount(a, lo, mid) + sortCount(a, mid + 1, hi)
    p = lo
    for j in mid + 1 .. hi:
        move p right while p <= mid and a[p] <= a[j] + k
        total += mid - p + 1
    merge a[lo..mid] and a[mid + 1..hi] (usual merge, shared buffer)
    return total
```

Let's run it by hand on our sample, `a = [7, 2, 9, 3, 4]`, `k = 2`. The tree of ranges:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

Calls finish from the bottom up; single items are base cases and return 0.

```text
sortCount(0..1):  left [7], right [2]
    a[j] = 2: threshold 4: p stays at 7          -> add 1   (7, 2)
    merge -> [2, 7]                                returns 1
sortCount(0..2):  left [2, 7], right [9]
    a[j] = 9: threshold 11: p skips 2 and 7      -> add 0
    merge -> [2, 7, 9]                             returns 1
sortCount(3..4):  left [3], right [4]
    a[j] = 4: threshold 6: p skips 3             -> add 0   (3 - 4 is a rise)
    merge -> [3, 4]                                returns 0
sortCount(0..4):  left [2, 7, 9], right [3, 4]
    a[j] = 3: threshold 5: p skips 2, stops at 7 -> add 2   (7, 3) and (9, 3)
    a[j] = 4: threshold 6: p stays at 7          -> add 2   (7, 4) and (9, 4)
    merge -> [2, 3, 4, 7, 9]                       returns 1 + 0 + 4 = 5
```

The answer is 5, the same five pairs we found by hand. Notice the last call: when `a[j]` moved from 3 to 4, `p` did not have to start again from the left; it stayed where it was. That is the whole saving.

Here are the stack frames for the first part, the calls going down and the counts coming back up:

```text
sortCount(0..4)    waits for sortCount(0..2)
  sortCount(0..2)    waits for sortCount(0..1)
    sortCount(0..1)    waits for sortCount(0..0)
      sortCount(0..0)    base case, returns 0
    sortCount(0..1)    now waits for sortCount(1..1)
      sortCount(1..1)    base case, returns 0
    sortCount(0..1)    cross pairs 1, merges, returns 1
  sortCount(0..2)    now waits for sortCount(2..2)
    sortCount(2..2)    base case, returns 0
  sortCount(0..2)    cross pairs 0, merges, returns 1
sortCount(0..4)    now waits for sortCount(3..4) ...
```

Now the second sample, `a = [5, 5, 6, 4]` with `k = −1`. The threshold is `a[j] − 1`, below `a[j]`:

```text
sortCount(0..1):  left [5], right [5]
    a[j] = 5: threshold 4: p stays at 5          -> add 1   (5, 5)
sortCount(2..3):  left [6], right [4]
    a[j] = 4: threshold 3: p stays at 6          -> add 1   (6, 4)
sortCount(0..3):  left [5, 5], right [4, 6]
    a[j] = 4: threshold 3: p stays at the first 5 -> add 2   (5, 4) and (5, 4)
    a[j] = 6: threshold 5: p skips both 5s       -> add 0
total = 1 + 1 + 2 + 0 = 4
```

**Why this example?** The pair (5, 5) is counted in the very first call, where the two items are **equal**. In an inversion count an equal pair adds nothing. Here it adds 1. Keep this run in mind for the wrong turn below.

One more run, with a negative `k` where the later post is **higher** and still counts: `a = [1, 4, 2, 5, 3]` with `k = −3`. The threshold is `a[j] − 3`.

```text
sortCount(0..1):  left [1], right [4]
    a[j] = 4: threshold 1: p skips 1             -> add 0   (1 - 4 = -3 is not > -3)
sortCount(0..2):  left [1, 4], right [2]
    a[j] = 2: threshold -1: p stays at 1         -> add 2   (1, 2) and (4, 2)
sortCount(3..4):  left [5], right [3]
    a[j] = 3: threshold 0: p stays at 5          -> add 1   (5, 3)
sortCount(0..4):  left [1, 2, 4], right [3, 5]
    a[j] = 3: threshold 0: p stays at 1          -> add 3   (1, 3), (2, 3), (4, 3)
    a[j] = 5: threshold 2: p skips 1 and 2       -> add 1   (4, 5)
total = 0 + 2 + 1 + 3 + 1 = 7
```

**Why this example?** Look at the pairs (1, 2), (1, 3), (2, 3) and (4, 5): in each of them the later post is **higher**, by 1 or 2, and each counts because `k = −3` allows a rise of less than 3. The pair (1, 4) rises by exactly 3 and does not count. In the last call, the right item 3 counts the left items 1 and 2, which are **smaller** than 3. No inversion count would ever look at them, and that is exactly why the separate pass is needed.

It helps to see where the threshold sits for each kind of `k`:

```text
k > 0:   threshold a[j] + k is above a[j]   good left items: bigger than a[j], by more than k
k = 0:   threshold a[j]                     good left items: bigger than a[j] (inversions)
k < 0:   threshold a[j] + k is below a[j]   good left items: also some equal or smaller ones
```

Why is every drop pair counted **exactly once**? Take any pair `i < j` in the whole array. Follow the recursion from the top. As long as `i` and `j` fall in the same half, the pair goes down into that half's call. At some call they are split for the first time: `i` lands in the left half and `j` in the right half, because `i < j`. That call counts the pair as a cross pair, once, in its pointer pass. No call above it counts it (there the two were in the same half), and no call below it sees both of them. So each pair is counted in exactly one call, and the trust we put in the recursive calls is earned.

Let's recap what we have so far:

1. The rule `a[i] − a[j] > k` is `a[i] > a[j] + k`: for each later item, a threshold.
2. Merge sort splits the pairs into left, right and cross pairs; trust the calls for the first two kinds.
3. For cross pairs, the good left items are a block at the end of the sorted left half, and its start `p` only moves right. One pointer counts all cross pairs of a call in linear time, for any `k`.

Why does `p` never need to move back? Take two right items in sorted order, `u ≤ v`. A left item with `a[p] ≤ u + k` also has `a[p] ≤ v + k`, because `u + k ≤ v + k`. So every left item skipped for `u` must also be skipped for `v`. The argument never used the sign of `k`. **The pointer pass is correct for every `k`, negative included.**

Now the most interesting wrong turn. A learner who knows the inversion count tries to count **inside the merge loop**, at the moment a right item goes out:

```python
while i <= mid and j <= hi:
    if a[i] <= a[j]:
        take a[i]
    else:
        # a[i..mid] are still waiting; count those bigger than a[j] + k
        p = max(p, i)
        while p <= mid and a[p] <= a[j] + k:
            p += 1
        total += mid - p + 1
        take a[j]
```

For `k ≥ 0` this is correct. When `a[j]` goes out, every left item already taken is at most `a[j]`, so at most `a[j] + k`: none of them could count. And right items that go out at the end, after the left half is empty, are at least every left item, so they count nothing either.

For `k < 0` it breaks. Run it on the second sample. In the call on `0..1`, the left 5 and the right 5 are equal, so the merge takes the **left** 5 first, and nothing is counted. When the right 5 goes out, the left half is already empty. The pair (5, 5) is lost, and the code prints 3 instead of 4. In general, the left items with `a[j] + k < a[i] ≤ a[j]` count, but the merge has already sent them out before `a[j]`.

**Lesson: counting inside the merge only sees the left items that are still waiting, which are the ones bigger than `a[j]`. If the rule can also accept smaller or equal left items, you need a separate pass over the whole sorted left half.**

A second wrong turn is about types. A learner keeps the heights and `k` in `int`, since each of them fits. But the code computes `a[j] + k`. For `a[j] = 10^9` and `k = 1.5 · 10^9` that is `2.5 · 10^9`, which wraps around to `-1794967296` in `int`. Now `a[p] <= a[j] + k` is false for every left item, `p` never moves, and every left item is counted. **Lesson: the type must hold every value you compute, not only every value you read.**

A third wrong turn is one character: `a[p] < a[j] + k` instead of `<=`. Then `p` stops on a left item equal to `a[j] + k`, so a pair with `a[i] − a[j] = k` exactly is counted. On `[5, 2, 8, 5, 2, 9]` with `k = 3` that adds the three pairs with difference exactly 3, and prints 4. **Lesson: translate the rule carefully. `a[i] > a[j] + k` means skip while `a[p] <= a[j] + k`.**

How deep is the recursion? Each call halves the range, so at most about `log2(2 · 10^5) ≈ 18` levels: safe in every language.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Base case: a range of 0 or 1 items returns 0. Yes.
- Does `p` start at `lo` once per call, not once per `j`? Yes.
- Pointer rule: skip while `a[p] <= a[j] + k`, then add `mid − p + 1`. Check: if every left item is skipped, `p = mid + 1` and we add 0. Yes.
- Is the pass done **before** the merge, while both halves are still separate? Yes.
- Is `a[j] + k` computed in 64 bits? In C++ and Java the array is `long long` / `long`, so yes.
- Is the count 64-bit? Yes.
- Does `countDropPairs` sort a copy, so the caller keeps the original order? In C++ it takes the vector by value; in Java and Python it copies; in C the array is the program's own and is not needed again.

[[code-tabs]]

Notice how small the change from the inversion count is: one separate loop with a shifted threshold. The thinking was in knowing why counting inside the merge is not enough.

> **Note:** In JavaScript, Numbers are exact up to `2^53`. Our largest values are `a[j] + k`, about `3 · 10^9`, and the count, about `2 · 10^10`, both far below. So plain Numbers work here; there is no need for `BigInt`.

## Testing / Reflection

Let's watch the code on the first sample: every right item of every merge shows its threshold and the block of good left items.

[[visual:drop-pairs-dry-run]]

### What is the time complexity?

Each call does a linear pointer pass and a linear merge on its range, so each level of the recursion tree costs `O(n)`. There are about `log2 n` levels. The time complexity is **`O(n log n)`**: about `2 · 10^5 · 18 ≈ 3.6 · 10^6` steps per pass, against `2 · 10^10` pair checks for the brute force.

```text
n            pairs (brute force)          merge sort steps (about 2 n log2 n)
1000         499500                        about 20000
70000        about 2.45 * 10^9             about 2.3 * 10^6
200000       about 2 * 10^10               about 7 * 10^6
```

Let's count the pointer steps exactly for one call, to be sure the pass is linear. In a call on `m` items, the left half has `⌈m / 2⌉` items and the right half `⌊m / 2⌋`. The `for` loop runs once per right item, and `p` moves at most once per left item over the whole loop, because it never moves back. So the pass makes at most `m` steps plus `⌊m / 2⌋` checks that stop the `while` loop. The merge also makes `m` steps. On one level of the tree the calls together hold `n` items, so a level costs about `3n` steps, and there are about 18 levels.

### What is the space complexity?

`O(n)` for the copy of the array and the shared buffer, plus `O(log n)` stack frames.

### Interesting observations

- The inversion count is the case `k = 0`. With `k = −1` we count pairs with `a[i] ≥ a[j]`; with `k = 5`, pairs that drop by more than 5. One method covers all of them.
- Counting inside the merge works only because, for `k ≥ 0`, every good left item is still waiting when `a[j]` goes out. That is a fact about `k`, not about merge sort. A separate pass has no such condition.
- The pointer pass needs only two things: both halves sorted, and a threshold that grows with `a[j]`. Any rule of the form `a[i] > f(a[j])` with an increasing `f` works the same way, for example `a[i] > 2 · a[j]` from the lesson.
- The sort is a side effect. Nobody asked for sorted heights; we sort because sorted halves make the cross pairs easy to count.
- The count does not depend on the order of the two halves after sorting, only on which half each item came from. That is why merge sort can scramble the values inside a half and still count correctly.
- Overflow can hide in a value the input never shows. Every input number here fits in 32 bits; `a[j] + k` does not.

### Common mistakes

- Counting inside the merge loop: right for `k ≥ 0`, wrong for negative `k`.
- `a[j] + k` in 32-bit arithmetic: wraps around near `3 · 10^9`.
- `<` instead of `<=` in the pointer loop: pairs with difference exactly `k` are counted.
- A count in `int`: up to about `2 · 10^10` does not fit.
- Resetting `p` for every `j`: correct but `O(n^2)` in the worst case.
- Sorting the whole array first and then counting: the order `i < j` is lost.
- Writing the rule as `a[j] − a[i] > k` by mistake: that counts rises, the mirror problem.

Before trusting the fast solution, run it against the brute force on many small random tests. Use negative, zero and positive `k`, many equal heights, and `k` equal to a real difference `a[i] − a[j]`, so that the strict rule is tested. This **stress test** finds the counting-inside-the-merge bug as soon as `k` is negative and there are ties.

### Edge cases our tests check

One post (answer 0), two posts with a drop and with a small rise, all heights equal with `k = −1` (every pair, up to `19999900000`) and with `k = 0` (no pair), sorted rising and falling heights, differences exactly equal to `k`, the extreme `k = 2 · 10^9` and `k = −2 · 10^9` where `a[j] + k` leaves the 32-bit range, and `2 · 10^5` posts where the double loop runs out of time.

### Interview follow-ups

- "Count pairs with `a[i] − a[j] < k` instead?" That is all pairs minus the pairs with `a[i] − a[j] ≥ k`, which is our problem with `k − 1`: `n(n − 1) / 2 − count(k − 1)`.
- "Count pairs with `|a[i] − a[j]| ≤ k`?" Both orders matter now: count pairs with `−k ≤ a[i] − a[j] ≤ k`, a window of differences. Keep two pointers on the left half, like in the stretches-with-total-in-a-range problem.
- "Can you do it without recursion?" Yes, with bottom-up merge sort: merge runs of width 1, 2, 4, ... and run the pointer pass before each merge.
- "What if the heights arrive one by one and you must report the count after each?" Then you need a structure that counts the earlier values above a threshold as they arrive, such as a Fenwick tree over compressed values. That is a later chapter.
- "Print the drop pairs themselves?" There can be about `2 · 10^10` of them, so printing all of them is impossible within any limit. But if there are few, the pass can list them in time proportional to their number: for each right item, the block `a[p..mid]` is exactly its list of partners. Keep the original positions next to the values to print them.

**Reflection links a new idea to an old one: an inversion is the case `k = 0`, and the merge-sort count still works for any `k` as long as we count in a separate pass over the sorted halves, because the threshold `a[j] + k` only grows while the pointer only moves right.**
