## Problem

**You get `n` prices sorted from low to high (prices may repeat) and `q` questions. For each question `x`, print how many prices are exactly `x`.**

```
Input:
9 5
150 150 320 450 450 450 700 980 980
450 150 600 980 1000

Output:
3
2
0
2
0
```

450 appears at positions 4, 5 and 6, so the answer is 3. 150 and 980 appear 2 times each. 600 and 1000 are not in the list, so they get 0.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The list is **already sorted**. That one fact changes everything. In a sorted list, all copies of the same value sit next to each other. They form 1 unbroken **block**.

Break the statement into parts:

- **The prices** come in non-decreasing order: each price is at least the one before it.
- **A question `x`** asks for the size of the block of `x`. If `x` is not in the list, the block is empty and the answer is 0.

The shape of the solution:

```
for each question x:
    start = first position with a value >= x
    end   = first position with a value >  x
    print end - start
```

### Questions about the input

- How many prices and questions? **Up to 10^5 each.** So up to 10^5 · 10^5 = 10^10 pairs. Remember this number.
- How big are the values? **From 1 to 10^9.** They fit in a 32-bit `int`. The answer is at most `n`, so it fits too.
- Can a question be bigger or smaller than every price? **Yes.** Then the answer is 0.

### Questions about the output

- 1 line per question, in order: 1 count, which can be 0.

## Coming Up With The Solution

Let's try some questions by hand.

**Example 1:** the sample above → `3`, `2`, `0`, `2`, `0`.

**Why this example?** It has a block in the middle (450), a block at the very start (150) and one at the very end (980). It also has a miss between 2 prices (600) and a miss above all of them (1000).

**Example 2:** prices `1000000000`, questions `1`, `1000000000`, `999999999` → `0`, `1`, `0`.

**Why this example?** There is only 1 price, and it is the largest allowed value. A question 1 below it must not be counted.

**Example 3:** prices `7 7 7 7 7 7`, questions `7`, `8` → `6`, `0`.

**Why this example?** The block is the whole list. The start of the block is index 0 and the end is index 6, the length of the list.

Observations:

- The answer is the length of a block. A block is fixed by 2 positions: where it starts and where it stops.
- Both positions can be found by binary search, because the list is sorted.

### Brute force

For every question, walk the whole list and count the equal prices.

```
for each question x:
    c = 0
    for v in prices: if v == x: c += 1
    print c
```

This is correct, but it costs O(n) per question. With 10^5 prices and 10^5 questions, that is 10^10 comparisons. Python's `a.count(x)` is the same walk written in C, and it still needs many seconds. It ignores the one gift the problem gives us: the order.

### Optimal

Define 2 positions for a value `x`:

- **lower bound**: the first index whose value is `>= x`. This is where the block of `x` starts.
- **upper bound**: the first index whose value is `> x`. This is just past the end of the block.

The count is `upper - lower`. If `x` is missing, both bounds point to the same index, and the count is 0. That needs no special case.

Take the sample and `x = 450`. Index 3 is the first value `>= 450`, and index 6 (the 700) is the first value `> 450`. So the count is 6 - 3 = 3. For `x = 600`, both bounds stop at index 6, so the count is 0.

Now the library calls, which are the point of this chapter.

- **C++:** `equal_range(a.begin(), a.end(), x)` returns a pair of iterators: `first` is `lower_bound`, `second` is `upper_bound`. The count is `second - first`. You can also write `upper_bound(...) - lower_bound(...)`. Both take O(log n).
- **Java:** there is **no** `lower_bound` or `upper_bound` for arrays. There is `Arrays.binarySearch(a, x)`, and it is tempting.

Here is the tempting wrong turn. A student writes: "if `Arrays.binarySearch` finds `x`, print 1, else print 0". **But this gives the wrong answer!** `binarySearch` only answers "is `x` there?". It returns **some** index of `x`, not the first or the last, and it says nothing about how many copies exist. For 450 in the sample it prints 1, but the answer is 3. Even moving left and right from the found index to count copies is no fix: with a block of 10^5 equal values, that walk is O(n) again.

> **Note:** `Arrays.binarySearch` returns an index `>= 0` if found. If not found, it returns `-(insertion point) - 1`, a negative number. Among duplicates the index can be any of them. Use it to test presence, never to count.

So in Java we write the 2 bounds by hand. They differ in 1 character: lower bound moves right while `a[mid] < x`, upper bound moves right while `a[mid] <= x`.

A second wrong turn hides in C++. A student remembers "use `upper_bound`" and writes it for **both** ends. Both calls return the same iterator, so every answer is 0. The start of the block needs `lower_bound`.

> **Note:** Write `int mid = lo + (hi - lo) / 2`. Here `lo + hi` is at most 2 · 10^5, so `(lo + hi) / 2` is also safe, but the habit protects you when indices get large.

## Writing The Solution

Sanity checks first:

- Does 450 give 3, and not 1 or 0?
- Does a question above every price give 0, with no crash past the end?
- Does a list of 6 equal prices give 6?

[[code-tabs]]

C++ calls `equal_range` once per question and takes the distance between the 2 iterators. Java writes `lowerBound` and `upperBound` as 2 small loops over a half-open range `[lo, hi)`. Python uses `bisect_left` and `bisect_right`, which are exactly lower and upper bound. C and JavaScript write 1 binary search with a `strict` flag that switches between `<` and `<=`.

> **Note:** Read the input fast. In C++ use `ios::sync_with_stdio(false)`, in Java `StreamTokenizer`, and build the output in 1 string. With 10^5 lines, printing line by line can cost more than the searches.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:sorted-count-dry-run]]

**Time complexity:** O((n + q) log n): reading is O(n), and each question costs 2 binary searches of O(log n). The brute force was O(n · q).

**Space complexity:** O(n) for the prices.

Interesting observations:

- **A missing value is not a special case.** Both bounds land on the insertion point, and the difference is 0.
- **Lower and upper bound differ only in `<` versus `<=`.** Learn them as a pair.
- **"Found" is not "how many".** A search that returns 1 index can answer yes or no, nothing more.

Common mistakes:

- Walking the list for every question: correct, but TLE.
- Printing 1 when `Arrays.binarySearch` finds the value: WA on repeats.
- Using `upper_bound` for both ends: always 0.
- Forgetting that the bounds may equal `n`: never read `a[n]`.

Related problems in this chapter: `insertion-point-queries` (where would `x` go: the lower bound itself) and `frequency-by-search` (sort first, then count with the same 2 bounds).

Interview follow-ups:

- **What if the list was not sorted?** Sort it once in O(n log n), then answer as here. Or count with a hash map in O(n + q).
- **How many prices lie between `L` and `R`?** `upper_bound(R) - lower_bound(L)`, the same idea with 2 different values.

**Revision card:** in a sorted list, the copies of `x` form 1 block of length `upper_bound(x) - lower_bound(x)`. C++ `equal_range`; Java writes the 2 bounds by hand, because `Arrays.binarySearch` returns any 1 index. A linear count is TLE, "found → 1" is WA, `upper_bound` twice gives 0.

**In a sorted list, count with 2 bounds, not with 1 search.**
