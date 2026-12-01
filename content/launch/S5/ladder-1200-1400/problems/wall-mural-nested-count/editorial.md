## Problem

**The wall is marked from metre `0` to `10^6`. Mural `i` covers metres `l[i]` to `r[i]`, and no two murals have the same pair. Mural `j` is inside mural `i` when `l[i] ≤ l[j]` and `r[j] ≤ r[i]`. For every mural, print how many other murals lie inside it. Up to `5 · 10^4` murals.**

```text
Input        Output
6            5
1 10         2
2 6          0
2 4          1
5 10         0
3 6          0
7 9
```

The mural `1 10` holds all five others. The mural `2 6` holds `2 4` (same left end) and `3 6` (same right end). The mural `5 10` holds `7 9`. The other three murals hold nothing at all.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so the first job is to find out **what kind of problem it is**. The story is about a wall, but the question is about pairs: "for every mural, how many murals of a certain kind". A question that asks a count of pairs for every element, with `5 · 10^4` elements, is a strong clue.

> **Note:** In an interview, ask three things first for any "how many are inside" question: "do shared ends count?", "can two items be exactly the same?" and "do you want one total or one number per item?". Here: yes, no, and one number per mural, in input order.

Let's break the statement into its **key parts**:

- A mural is a pair of numbers, a **left end** `l` and a **right end** `r`, with `l < r`.
- Mural `j` is **inside** mural `i` when **both** conditions hold: `l[i] ≤ l[j]` and `r[j] ≤ r[i]`.
- The signs are `≤`, not `<`. Sharing a left end, a right end, or both ends of a smaller piece, is fine.
- **No two murals are the same pair.** So "inside each other" in both directions never happens.
- We print **one number per mural**, in the order of the input.
- A mural never counts itself.

Before any logic, let's write the shape of the function we will fill in:

```python
def count_inside(l, r):
    # l[i], r[i]: mural i covers metres l[i] .. r[i], with l[i] < r[i]
    # no two murals have the same pair (l[i], r[i])
    # return: a list ans, ans[i] = how many j != i have l[i] <= l[j] and r[j] <= r[i]
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many murals? **1 to `5 · 10^4`.**
- How big are the ends? **0 to `10^6`.** They fit easily in a 32-bit int; the reference code keeps them in 64 bits anyway, which costs nothing.
- Are the murals sorted? **No.** They come in any order.
- Can two murals share a left end? **Yes.** Only the full pair must be different.
- Can two murals share a right end? **Yes.**

### Questions about the method

- May we check every pair? **It is correct, but slow.** `5 · 10^4` murals make about `1.25 · 10^9` pairs.
- Is there an order of the murals that makes one of the two conditions automatic? **Yes.** If we sort by left end, every mural later in the list already passes the left condition. Then only the right ends are left to compare.
- What is left after sorting, then? **A pure counting question on one array**: for every position, how many later positions hold a value that is not bigger. That is a close cousin of counting inversions.

### Questions about the output

- How big can one answer be? **At most `n − 1`.** It fits in an int.
- Can an answer be 0? **Yes.** A mural with nothing inside, for example the shortest one, prints `0`.
- In which order do we print? **Input order.** If we sort, we must remember where each mural came from.

### Which tool and why

Two conditions on a pair, `l[i] ≤ l[j]` and `r[j] ≤ r[i]`, is the shape of a **two-dimensional dominance count**. The standard move is: kill one dimension by **sorting**, then count the other dimension with a **divide and conquer** count, the same merge step that counts inversions. The clue was "for every element, count the others that are smaller in two ways", with `n` up to `5 · 10^4`, which rules out the `O(n^2)` pair check. A heap or a stack does not help here: nothing arrives or leaves over time, we only compare pairs. So the tool is **sorting plus merge-sort counting**.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
murals 2 6, 2 4                      ->  1 0
```

**Why this example?** Both murals start at metre 2. The mural `2 4` is inside `2 6`, because sharing a left end is allowed. If we sort by left end and, on a tie, put the **shorter** mural first, then `2 6` comes second and the pair is missed: the method only looks to the right. On a tie in `l`, the **longer** mural must come first.

```text
murals 2 6, 3 6                      ->  1 0
```

**Why this example?** Both murals end at metre 6. The mural `3 6` is inside `2 6`. If we count only right ends that are **strictly** smaller, the pair is missed. The comparison must be `≤`.

```text
murals 0 5, 0 3, 3 5, 4 8            ->  2 0 0 0
```

**Why this example?** It is the second sample, reordered. The mural `0 5` holds `0 3` and `3 5`, which only touch each other at metre 3. The mural `4 8` overlaps `0 5` and `3 5` but holds neither, because it sticks out on the right. Overlap is not the same as inside.

```text
murals 0 20, 1 19, 2 18, ..., 9 11   ->  9 8 7 ... 0
```

**Why this example?** Murals nested like an onion. The answers are as large as they can be. A slow pair check does all `n · (n − 1) / 2` comparisons here, and every one of them succeeds.

Let's write down what we notice:

- If the murals are sorted by left end, a mural **later** in the list has a left end that is not smaller. Only the right end is left to check.
- A mural **earlier** in the list has a smaller left end, so it can never be inside the current one. The one exception is an equal left end, and the tie rule takes care of it.
- So after the right sort, the answer for the mural at sorted place `p` is: **how many places `q > p` have `rs[q] ≤ rs[p]`**, where `rs` lists the right ends in sorted order.

Let's make sure the tie rule really covers every case. Take two murals with the same left end. Because the pairs are different, their right ends differ. With the longer one first, the shorter one sits to its right with a smaller right end: it is counted, correctly. The longer one sits to the left of the shorter one, so the shorter one never looks at it: it is not counted, correctly, since a longer mural is not inside a shorter one. Now take two murals with different left ends. The one with the smaller left end comes first, and the later one is inside it exactly when its right end is not bigger. The earlier one can never be inside the later one, and the method never asks. Every pair is decided correctly.

### Brute force

The first correct idea follows the definition: for every mural, look at every other mural.

```python
def count_inside(l, r):
    n = len(l)
    ans = [0] * n
    for i in range(n):
        for j in range(n):
            if j != i and l[i] <= l[j] and r[j] <= r[i]:
                ans[i] += 1
    return ans
```

It is clearly correct: it is the definition written as a loop. But it does `n^2` checks. For `n = 5 · 10^4` that is `2.5 · 10^9` checks. Even the smarter version that looks at each pair once, `1.25 · 10^9` checks, takes many seconds in C++. That is our **wrong turn**: the pair check is the natural first idea, and it fails on the large tests. The lesson: when `n` is `5 · 10^4` and the question is about pairs, look for a way to count many pairs at once.

### Optimal

After sorting by `(l ascending, r descending)` we have one array `rs` of right ends. For every place `p` we need the number of later places with a value `≤ rs[p]`. Counting "later and not bigger" for every element is what **merge sort** does well.

Merge sort splits the array into a left half and a right half, sorts each half by recursion, and merges them. While merging, every element of the left half meets the right half **already sorted**. When we put a left element `x` into the merged output, the right elements that went out before it are exactly the right-half elements `≤ x`. Every right-half element is later in the original array than every left-half element. So we add that number to the count of `x`.

Why does every pair get counted exactly once? Take two places `p < q`. Follow the recursion down: at some call, `p` falls in the left half and `q` in the right half for the first time. That call is the only merge that looks at this pair, and it counts it if `rs[q] ≤ rs[p]`. Calls above it see both in the same half; calls below it see only one of them.

The merge rule must take a right element **first** when it is **equal** to the left element. Then equal right ends from the right half go out before the left element, and they are counted. This is the `≤` from the second example.

The elements move around while sorting, so we sort **positions**, not values: `pos` lists the sorted places, and `cnt[p]` keeps the count of place `p` wherever `p` travels. At the end, `order[p]` tells us which input mural sits at sorted place `p`.

```text
merge(lo, hi):
    if hi - lo <= 1: return
    mid = (lo + hi) / 2
    merge(lo, mid); merge(mid, hi)        # both halves are now sorted by right end
    i = lo, j = mid
    while left half not empty:
        if right half not empty and rs[pos[j]] <= rs[pos[i]]:
            output pos[j]; j += 1          # a right end that is not bigger goes out first
        else:
            cnt[pos[i]] += j - mid         # all right elements already out are <= this one
            output pos[i]; i += 1
    output the rest of the right half
```

Every level of the recursion does `O(n)` work, and there are about `log2(n) ≈ 16` levels. The sort at the start is `O(n log n)` too.

Let's run the first sample by hand, from index 0. Sorted by `(l, −r)` the murals are:

```text
place p   0      1     2     3     4      5
mural     1 10   2 6   2 4   3 6   5 10   7 9
rs        10     6     4     6     10     9
```

Now the merges, bottom up:

1. Places 1 and 2: left `6`, right `4`. `4 ≤ 6`, so `4` goes out first. Then `6` goes out with `j − mid = 1`: `cnt[1] = 1` (the mural `2 4`).
2. Places 0 and [1, 2]: left `10`, right sorted `4 6`. Both go out first, then `10` with 2: `cnt[0] = 2`.
3. Places 4 and 5: left `10`, right `9`. `9` goes out, then `10` with 1: `cnt[4] = 1` (the mural `7 9`).
4. Places 3 and [4, 5]: left `6`, right sorted `9 10`. `9 > 6`, so `6` goes out with 0: `cnt[3] = 0`.
5. The top merge: left sorted `4 6 10` (places 2, 1, 0), right sorted `6 9 10` (places 3, 5, 4).
   - `4`: the right head is `6 > 4`, so `4` goes out with 0.
   - `6` (place 1): the right head `6 ≤ 6` goes out first; then `9 > 6`, so place 1 goes out with 1: `cnt[1] = 2`.
   - `10` (place 0): `9` and `10` go out first; the right half is empty; place 0 goes out with 3: `cnt[0] = 5`.

The counts by place are `5 2 0 0 1 0`. Put back in input order (`1 10`, `2 6`, `2 4`, `5 10`, `3 6`, `7 9`): `5 2 0 1 0 0`. That is the expected output.

### A second wrong turn: sort by length

Another idea people try is to sort the murals by length, from short to long, because a mural can only hold shorter murals. That is true, but it only removes **part** of the work. After sorting by length, a mural still has to check every shorter mural for both ends, so the cost is still `O(n^2)` in the worst case. Length is not one of the two conditions; it is a mix of both. The lesson: sort by **one of the conditions themselves**, so that condition becomes automatic and disappears.

### Why counting "later and not bigger" is an inversion count

Look at `rs` again for the first sample: `10 6 4 6 10 9`. A pair of places `p < q` with `rs[q] ≤ rs[p]` is a pair where the later value does not go up. If the condition were `rs[q] < rs[p]`, this would be the classic **inversion**: a pair that is in the wrong order for an increasing list. Our pairs are inversions plus the pairs of equal values. Merge sort counts inversions because, during a merge, it sees the left half and the right half both sorted, and one pointer walk compares every left element with every right element at once. Here we need the count for **every** element, not only the total, so we add to `cnt` for the left element instead of to one global counter.

### The recursion calls for the first sample

Let's list the calls in the order they start, with the range `[lo, hi)` of places each one sorts. The indent shows the depth.

```text
merge(0, 6)
  merge(0, 3)
    merge(0, 1)          one place: returns at once
    merge(1, 3)
      merge(1, 2)        one place
      merge(2, 3)        one place
      merging [6] and [4]          -> cnt[1] += 1
    merging [10] and [4 6]         -> cnt[0] += 2
  merge(3, 6)
    merge(3, 4)          one place
    merge(4, 6)
      merge(4, 5)        one place
      merge(5, 6)        one place
      merging [10] and [9]         -> cnt[4] += 1
    merging [6] and [9 10]         -> cnt[3] += 0
  merging [4 6 10] and [6 9 10]    -> cnt[2] += 0, cnt[1] += 1, cnt[0] += 3
```

The deepest call is 4 levels down. Each call trusts that its two halves come back sorted: that is the **leap of faith** of every divide and conquer. Seven times a left element goes out of a merge, and each time its count grows by the number of right elements already out. Those seven moments are exactly the frames of the dry run below.

## Writing The Solution

The plan in code:

1. Read the murals. Make `order`, the indices sorted by `l` ascending and, on equal `l`, by `r` descending.
2. Make `rs[p] = r[order[p]]`, and `pos = 0, 1, ..., n − 1`.
3. Run the merge sort on `pos`, comparing `rs[pos[...]]`, and add to `cnt[p]` when place `p` goes out of the left half.
4. Write `ans[order[p]] = cnt[p]` and print `ans` in input order.

A few details matter in every language:

- **The tie order** in the sort: `r` descending on equal `l`. In C++ and Java this is a comparator; in Python the key `(l[i], -r[i])` does it.
- **The merge comparison** is `rs[pos[j]] <= rs[pos[i]]`: right first on equal.
- The recursion is only about 16 levels deep, so the default stack is fine in every language.
- In C the comparator for `qsort` reads the global arrays `L` and `R`; it returns `-1`, `0` or `1` and never subtracts, so it cannot overflow.

### The merge loop, line by line

The heart of the code is one `while` loop. Let's read it slowly, because every line has a reason.

- `while i < mid`: we stop when the **left** half is used up. Right elements that are still waiting after that are never needed for any count, so they are simply copied out after the loop.
- `if j < hi and rs[pos[j]] <= rs[pos[i]]`: the right head goes out first when it is **not bigger**. The check `j < hi` comes first, so we never read past the right half.
- `cnt[p] += j - mid`: `j − mid` is how many right elements have gone out so far. All of them are `≤` the current left element, because each one went out before some left element that is `≤` this one, or before this one itself.
- All right elements still waiting are `>` the current left element, because the loop chose the left element only when the right head was bigger.
- `pos[lo:hi] = tmp[lo:hi]`: the merged order is copied back, so the caller sees a sorted range.

Those two facts together, "everything out is `≤`" and "everything waiting is `>`", are the **invariant** of the loop. They hold before the first step and after every step, so the count added for each left element is exactly right.

One more point about memory. The helper array `tmp` is made **once**, before the recursion, and every call writes only into its own range `[lo, hi)`. Making a new list in every call would also work, but it creates about `n log n` small lists, which is slow in Python and Java.

[[code-tabs]]

## Testing / Reflection

[[visual:mural-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- One mural: the answer is `0`.
- Two murals that only touch, `0 3` and `3 5`: neither is inside the other, `0 0`.
- `0 5` with `0 3` and `3 5`: `2 0 0`.
- An onion of 10 murals: `9 8 7 6 5 4 3 2 1 0` in the nesting order.
- Many murals with the same left end and different right ends: the mural with right end ranked `k`-th from the bottom holds `k − 1` others. A wrong tie order prints all zeros here.

### A second hand run: the second sample

The second sample is `4 8`, `0 5`, `0 3`, `3 5`. Sorted by `(l, −r)`:

```text
place p   0     1     2     3
mural     0 5   0 3   3 5   4 8
rs        5     3     5     8
```

- Places 0 and 1: right `3 ≤ 5` goes out first, then place 0 goes out with 1.
- Places 2 and 3: right `8 > 5`, so place 2 goes out with 0.
- The top merge: left sorted `3 5` (places 1, 0), right sorted `5 8` (places 2, 3). Place 1 (`3`): `5 > 3`, out with 0. Place 0 (`5`): the right head `5 ≤ 5` goes out first, then `8 > 5`, so place 0 goes out with 1 more: total 2.

Counts by place: `2 0 0 0`. In input order (`4 8`, `0 5`, `0 3`, `3 5`): `0 2 0 0`. The mural `0 5` holds `0 3` (same left end, handled by the sort tie) and `3 5` (same right end, handled by the merge tie). One sample tests both ties at once.

### How fast is fast enough?

| Method | Steps for `n = 5 · 10^4` | Time in C++ |
|---|---|---|
| every ordered pair | `2.5 · 10^9` | about 6 s |
| every pair once | `1.25 · 10^9` | about 3 s |
| sort + merge count | about `1.6 · 10^6` | a few ms |

The middle row is the version of the brute force that people think is "already optimised". Halving a square is still a square. A good habit before writing any code: multiply out the worst case of your idea and compare it with about `10^8` simple steps per second.

### Time and space

The time complexity is **`O(n log n)`**: one sort, and a merge sort with about 16 levels of `O(n)` merging. For `n = 5 · 10^4` that is under a million merge steps, far below a second even in Python. The extra space is **`O(n)`** for `order`, `rs`, `pos`, `tmp` and `cnt`. The recursion stack is `O(log n)`.

The brute force is `O(n^2)` time: `2.5 · 10^9` checks in the worst case.

### Observations

- **Sorting kills one condition.** A two-condition count becomes a one-condition count after the right sort. This is the most useful trick in this whole family.
- **Ties decide correctness.** The sort tie (`r` descending) and the merge tie (right first on equal) are both forced by the `≤` signs of the statement. Change a sign in the statement and both ties flip.
- **Sort positions, not values.** The count belongs to a mural, and the mural moves during the merge. Carrying the position lets the count follow it.
- **One pair, one merge.** Every pair is decided by exactly one merge call, the first one that splits it. That is why the counts add up without double counting.

### Common mistakes

- **Sorting only by `l`**, or with the shorter mural first on a tie. The pairs with the same left end are then missed. The test with many equal left ends catches it.
- **A strict `<` in the merge.** The pairs with the same right end are missed. The test with many equal right ends catches it.
- **Counting the right half when the right element goes out**, instead of when the left element goes out. That counts "right elements bigger than me", the opposite question.
- **Printing in sorted order.** The answers must go back to input order through `order`.
- **The pair check.** Correct, but about `1.25 · 10^9` steps for `n = 5 · 10^4`. Our anti test has `5 · 10^4` murals.

### Edge cases tested

- `n = 1`, and two murals that only touch.
- All murals with the same left end; all murals with the same right end; a mix of both.
- An onion of `5 · 10^4` murals, where the answers go from `n − 1` down to `0`.
- Very short murals spread over `10^6` metres, where almost every answer is `0`.
- Random murals with ends up to `10^6`, and with ends up to 20 (many ties).

### Interview follow-ups

- **"Now count, for every mural, how many murals contain it."** The same sort with the opposite tie, and count "earlier and not smaller". Or reverse the array and reuse the same merge.
- **"What if two murals can be equal?"** Then each equal copy is inside the other. Group equal pairs, add `copies − 1` to each, and count only distinct ones with the method.
- **"Can you do it without recursion?"** Yes: a Fenwick tree over the compressed right ends, scanning the sorted list from the right. Merge sort and the Fenwick tree are two answers to the same dominance count.
- **"Only the total number of nested pairs?"** Then add up the counts in a 64-bit variable: the total can reach about `1.25 · 10^9`, close to the 32-bit limit, and it grows fast with `n`.
- **"The murals arrive one by one and you must answer after each one."** Then the order is fixed by time, not by `l`, and the offline sort is no longer free. A balanced tree or a Fenwick tree over compressed coordinates answers each new mural in `O(log n)`; this is a good moment to say that merge sort works best when all the data is known in advance.
- **"What if the wall is a circle?"** Then a mural can wrap past metre 0, and "inside" needs a new definition. A good answer cuts the circle at a point, handles the wrapping murals separately, and explains which cases change.

**Reflection: when a pair question has two conditions, sort by one of them, and then count the other one with the merge step of merge sort, getting the ties right on both steps.**
