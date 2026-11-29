## Problem

**A survey team has `n` height readings in micrometres, above (positive) or below (negative) a benchmark. Print all of them from the highest to the lowest.**

```
Input:
5
170 -40 1200 0 85

Output:
1200 170 85 0 -40
```

1200 is the highest point and −40 is the only one below the benchmark, so it comes last.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** Sorting in descending order sounds like a one-line task, and it is. This problem is about writing that one line in a way that is always right, even for the biggest values.

Break the statement into parts:

- **Every reading is printed.** Nothing is removed, and repeated values are printed as many times as they appear.
- **Highest first.** The order is descending, not the usual ascending one.
- **One line**, values separated by single spaces.

The shape of the solution:

```
list of numbers -> the same numbers, largest first
```

### Questions about the input

- How many readings? **1 to 5 × 10^4.**
- How big? **−2 × 10^9 to 2 × 10^9.** Each value fits in a 32-bit `int`, because `int` goes up to 2^31 − 1 = 2147483647.
- But the **difference** of 2 readings can be 4 × 10^9, and that does **not** fit in an `int`. Keep this in mind.

### Questions about the output

- Can values repeat? **Yes.** Equal values simply sit next to each other.

## Coming Up With The Solution

Let's sort some readings by hand.

**Example 1:** 170 −40 1200 0 85 → `1200 170 85 0 -40`.

**Why this example?** It has positive values, a 0 and a negative one, so we see that −40 is lower than 0.

**Example 2:** 2000000000 −2000000000 7 −7 → `2000000000 7 -7 -2000000000`.

**Why this example?** It holds the 2 extreme values. The gap between them is 4 × 10^9, which is the case that breaks a popular comparator.

**Example 3:** 5 5 −3 5 −3 0 → `5 5 5 0 -3 -3`.

**Why this example?** It has repeats. Every copy must appear, in a block.

Observations:

- This is just a sort with the order turned around.
- The library sort is O(n log n). We only have to tell it what "comes first" means.

### Brute force

Selection sort by hand: find the largest value left, print it, take it out, and repeat.

```
while the list is not empty:
    j = index of the largest value
    print a[j]
    remove a[j]
```

This is correct, but it does about n²/2 comparisons. For 5 × 10^4 readings that is more than 10^9 steps. We can do better with one call.

### Optimal

Use the library sort and give it a **comparator**. A comparator answers one question: "must `x` come before `y`?" For highest first, the answer is "yes when `x > y`".

- **C++:** `sort(h.begin(), h.end(), [](int x, int y) { return x > y; });`. The lambda returns `true` when `x` must come first. It is a strict order: `x > x` is false, as `sort` requires. The library also has `greater<int>()`, which means exactly the same.
- **Java:** a `Comparator` returns a number: negative if `x` comes first, positive if `y` comes first, 0 if they tie. `Arrays.sort(h, (x, y) -> Integer.compare(y, x));` gives a negative number when `y < x`, so the larger value goes first. A comparator needs objects, so the array is `Integer[]`, not `int[]`.

```
sort h with "x before y when x > y"
print h
```

Now the tempting wrong turn. Many people write the Java comparator as `(x, y) -> y - x`. It is short, and for small numbers it works. **But this gives the wrong answer!** Take `y = 2000000000` and `x = -2000000000`. The true value of `y - x` is 4000000000. An `int` cannot hold it, so it wraps around and becomes −294967296, a negative number. The sort now believes `y` must come after `x`, so the biggest reading lands at the wrong end. On example 2 this program printed `7 -7 -2000000000 2000000000`: the highest point is printed last.

> **Note:** Never write a comparator as a subtraction of `int` values. Use `Integer.compare(y, x)` in Java, or a plain `x > y` in C++. They only compare, so they never overflow.

Why exactly does the wrap happen? An `int` keeps only 32 bits. 4000000000 is more than 2^31 − 1, so the top bit is set, and the top bit means "negative". 4000000000 − 2^32 = −294967296. The sign of the comparator's answer is the only thing the sort reads, and here the sign is wrong.

A second wrong turn is easier to see. Calling plain `sort(h.begin(), h.end())` sorts from the smallest up. If we print that as it is, the order is the reverse of what was asked. Either give the comparator, or print the sorted list from the back.

> **Note:** In JavaScript, `(x, y) => y - x` is safe here. Numbers are doubles, and every whole number up to 2^53 is exact, so a difference of 4 × 10^9 is no problem. The same lambda is safe in one language and wrong in another.

There is one more safe trick in Java: sort an `int[]` ascending with `Arrays.sort` and then print it backwards. It needs no comparator at all. We use the comparator here because this chapter is about comparators.

## Writing The Solution

Sanity checks first:

- Is the largest value printed first?
- Does the comparator compare, and never subtract?
- Are repeated values all printed?
- Is the output built in one string and printed once?

[[code-tabs]]

C++ sorts a `vector<int>` with the lambda `x > y`. Java reads with `StreamTokenizer` into an `Integer[]` and sorts with `Integer.compare(y, x)`. Python uses `sort(reverse=True)`; its integers never overflow. JavaScript uses `y - x`, which is exact for doubles at this size. C passes `qsort` a function that returns `(x < y) - (x > y)`, again with no subtraction of the values.

## Testing / Reflection

Let's run the code on the first sample, 170 −40 1200 0 85. Watch the sort put 1200 in front and −40 at the back, and then the loop print them in that order.

[[visual:sort-heights-dry-run]]

**Time complexity:** O(n log n) for the sort and O(n) to print. The brute force was O(n²).

**Space complexity:** O(n) for the readings and the output string.

Interesting observations:

- **The comparator is the whole program.** The sort is ready-made; our only job is to say what "comes first" means.
- **Subtraction is not comparison.** `y - x` has the right sign only while it fits in the type.
- **The type matters.** The same `y - x` is wrong for Java `int`, but fine for JavaScript doubles and for Python integers.

Common mistakes:

- Writing `(x, y) -> y - x` for values near ±2 × 10^9.
- Calling plain `sort` and forgetting to reverse.
- Passing a comparator to `Arrays.sort` on an `int[]`: it does not compile; it needs `Integer[]`.

Related problems in this chapter: `sort-by-absolute` (a comparator on a different key) and `kth-after-sort` (sort, then pick one place).

Interview follow-ups:

- **What if the values are `long` and can reach 10^18?** Then use `Long.compare(y, x)` in Java and `x > y` on `long long` in C++. A subtraction would overflow even a `long`.
- **What if we only need the 3 highest readings?** Sort and take the first 3, or use `partial_sort` in C++, which sorts only the front part.

**Revision card:** descending sort: C++ `sort(..., [](int x, int y) { return x > y; })` or `greater<int>()`; Java `Arrays.sort(Integer[], (x, y) -> Integer.compare(y, x))`; never `y - x` on `int` values that can be far apart.

**A comparator must compare, not subtract.**
