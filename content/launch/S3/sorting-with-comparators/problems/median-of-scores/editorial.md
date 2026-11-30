## Problem

**A quiz has `n` scores, and `n` is odd. Print the median: the score that sits exactly in the middle once all the scores are in order.**

```
Input:
7
62 15 88 40 73 40 91

Output:
62
```

In order the scores are 15 40 40 62 73 88 91. 62 has 3 scores below it and 3 above it, so it is the median.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** "The middle" has 2 meanings: the middle of the list as it was typed, and the middle of the list in order. Only the second one is the median. The sort is what turns one into the other.

Break the statement into parts:

- **Put the scores in order** (from low to high, or from high to low: for an odd `n` the middle is the same).
- **Take the one in the middle.** With `n` odd there is exactly one middle place.
- **Print one number.**

The shape of the solution:

```
list of scores -> sorted list -> the element at the middle index
```

### Questions about the input

- How many scores? **1 to 99999, and always odd.**
- How big? **0 to 10^6.** An `int` is more than enough.
- Can scores repeat? **Yes.** Repeats are counted every time they appear.

### Questions about the output

- Just the median, on one line.

## Coming Up With The Solution

Let's find some medians by hand.

**Example 1:** 62 15 88 40 73 40 91 → sorted 15 40 40 62 73 88 91 → `62`.

**Why this example?** The middle of the input, at index 3, is 40, which is wrong. And the score at index 4 of the sorted list is 73, also wrong. Only index 3 of the **sorted** list gives 62.

**Example 2:** 500 → `500`.

**Why this example?** With 1 score, the median is that score. The middle index is 0, and an index that is 1 too far is outside the list.

**Example 3:** 1000000 0 1000000 0 7 → sorted 0 0 7 1000000 1000000 → `7`.

**Why this example?** The median can be a value that appears only once, between big blocks of repeats. Here the input's middle is 1000000, far from the answer.

Observations:

- In a sorted list of `n` items, the item at 0-based index `n / 2` has exactly `n / 2` items before it and `n / 2` items after it.
- For `n = 7`: `7 / 2 = 3` in integer division. Indexes 0, 1, 2 are before it and 4, 5, 6 are after it.
- Counting from 1, the same place is number `(n + 1) / 2`, which is 4 for `n = 7`. The 2 numbers name the same place in 2 counting systems.

### Brute force

No sort at all: try each score `x`, count how many scores are strictly below it and strictly above it. The median is a score with at most `n / 2` on each side.

```
h = n / 2
for each x in a:
    below = count of y < x
    above = count of y > x
    if below <= h and above <= h: print x and stop
```

Why "at most" and not "exactly"? With repeats, like 40 40, several equal scores share the middle. This is correct, but it does about n² comparisons: about 10^10 for 99999 scores.

### Optimal

Sort, then read index `n / 2`.

- **C++:** `sort(a.begin(), a.end(), [](int x, int y) { return x < y; });`. The lambda says "x comes before y when x is smaller". It is the same as the default `sort`, written out to show the comparator. It is strict, because `x < x` is false, so it is a valid order for `sort`. Then `a[n / 2]` is the median.
- **Java:** `Arrays.sort(a, (x, y) -> Integer.compare(x, y));` on an `Integer[]`. `Integer.compare` returns a negative number when `x < y`, so the order is ascending. It compares and never subtracts. `Arrays.sort` on a plain `int[]` gives the same order with no comparator, and it is a little faster.

```
sort a ascending
print a[n / 2]
```

Now the tempting wrong turn. "The median is the middle one", so a quick program reads `a[n / 2]` straight from the input. **But this gives the wrong answer!** The middle place holds the median only after the sort. On example 1 the input's index 3 holds 40, but the median is 62. On example 3 it holds 1000000, but the median is 7.

> **Note:** Before you read a position like "the middle", "the first" or "the k-th", ask: "the k-th in which order?" If the answer is "in sorted order", the sort must come first.

The second wrong turn is an off-by-one. A student learns at school that the median of 7 numbers is "the 4th one". That is counting from 1. Writing `a[(n + 1) / 2]` in code counts from 0, so it reads one place too far. On example 1 it prints 73 instead of 62. On example 2, `(1 + 1) / 2 = 1`, which is outside an array of size 1. In Java that throws `ArrayIndexOutOfBoundsException`. In C++ it silently reads memory that is not part of the vector.

> **Note:** 1-based place `k` is 0-based index `k - 1`. So the 1-based place `(n + 1) / 2` is the index `(n + 1) / 2 - 1`, which equals `n / 2` when `n` is odd.

There is a trap in JavaScript too. `a.sort()` with no comparator compares the values as **text**. Then "100" comes before "9", because the character "1" comes before "9". Always pass `(x, y) => x - y` for numbers. Here the subtraction is safe, because the scores are at most 10^6.

## Writing The Solution

Sanity checks first:

- Is the list sorted before the middle is read?
- Is the index `n / 2`, counting from 0?
- Does `n = 1` work?
- In JavaScript, is there a number comparator?

[[code-tabs]]

C++ reads into a `vector<int>` and sorts it with the lambda `x < y`. Java reads with `StreamTokenizer` into an `Integer[]` and sorts with `Integer.compare`. Python uses `sort()`. JavaScript passes `(x, y) => x - y`. C uses `qsort` with `(x > y) - (x < y)`.

## Testing / Reflection

Let's run the code on the first sample. Watch the 7 scores being read, then the sort, then index 3 giving 62.

[[visual:median-scores-dry-run]]

**Time complexity:** O(n log n) for the sort; reading the middle is O(1). The brute force was O(n²).

**Space complexity:** O(n) for the scores.

Interesting observations:

- **A position only means something in an order.** "The middle" of an unsorted list is just a random score.
- **0-based and 1-based are both right**, as long as you do not mix them in one line.
- **The direction of the sort does not matter here.** Ascending or descending, the middle of an odd list is the same score.

Common mistakes:

- Reading the middle without sorting.
- Writing `a[(n + 1) / 2]` in a 0-based language.
- Calling JavaScript's `sort()` with no comparator on numbers.

Related problems in this chapter: `kth-after-sort` (any position, not only the middle) and `sort-heights-desc` (the same sort, in the other direction).

Interview follow-ups:

- **Can we find the median without a full sort?** Yes. C++ `nth_element(a.begin(), a.begin() + n / 2, a.end())` puts the right value at index `n / 2` in O(n) on average. Everything before it is not larger, and everything after it is not smaller.
- **What if `n` can be even?** Then there are 2 middle places, `n / 2 - 1` and `n / 2`. The statement must say which one to print, or to print their average. Watch for overflow if you add them as `int` values that can be large.

**Revision card:** median of an odd count: sort (C++ `sort` with `x < y`, Java `Arrays.sort` with `Integer.compare(x, y)`, JS `(x, y) => x - y`), then `a[n / 2]`. No sort gives the input's middle (WA); `a[(n + 1) / 2]` is 1 place too far (WA, and out of range for n = 1).

**The middle index means the median only after the sort.**
