## Problem

**We get `n` ledger entries, which can be negative, and a range from `L` to `R`. We must count the entries `x` with `L ≤ x ≤ R`, both ends included, in a function `countInRange(a, lo, hi)`.**

```text
Input                       Output
8                           4
45 12 60 75 30 60 18 90
30 60
```

The entries from `30` to `60` are `45`, `60`, `30` and `60`. So the answer is `4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any range, the first question is: are the ends inside or outside?

Let's break the statement into its **key parts**:

- We get `n` **entries**, then the two ends **`L` and `R`** on the last line.
- We print **one number: how many entries are in the range**.
- The range is **closed**: an entry equal to `L` or to `R` counts.
- Each entry counts once per time it appears.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int countInRange(const vector<int>& a, int lo, int hi) {
    int count = 0;
    // add 1 for every entry from lo to hi
    return count;
}
```

We don't know the test yet. But we know what goes in (the entries and two ends), what comes out (one count), and that the count starts at 0.

### Questions about the entries

- Can an entry be negative? **Yes**, down to `-10^9`.
- Can entries repeat? **Yes**. Each one counts.
- Do they fit in `int`? **Yes**. We only compare them, we never add them.

### Questions about the range

- Are the ends included? **Yes**, both.
- Can `L` be bigger than `R`? **No**. `L ≤ R` always.
- Can `L` equal `R`? **Yes**. Then only entries equal to `L` count.
- Can the range be all negative? **Yes**, for example `-7` to `-3`.

### Questions about the output

- Can the answer be 0? **Yes**, when no entry is in the range.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
45 12 60 75 30 60 18 90,  L = 30, R = 60   ->  4
```

**Why this example?** Three of the four counted entries sit exactly on an end: `30` once and `60` twice. A test that leaves out the ends prints `1`.

```text
3 3 4 2 3,  L = 3, R = 3                   ->  3
```

**Why this example?** `L` equals `R`. The range has just one value, and only a test with `<=` on both sides finds anything.

```text
-5 -6 -7,  L = -10, R = -1                 ->  3
```

**Why this example?** Everything is negative, `R` too. This example catches a test that only looks right for positive numbers.

We will use the first sample for our hand run.

Some observations:

- "`x` is in the range" is really **two** tests: `x ≥ L` and `x ≤ R`.
- Both must be true **at the same time**, so they are joined with **and**.
- Counting is the lesson's sum of 1s: start at 0 and add 1 for every entry that passes.

### Brute force

The most direct idea: copy every entry that is in the range into a new list, then print how long the list is.

```python
kept = []
for x in a:
    if x >= lo:
        if x <= hi:
            kept.append(x)
print(len(kept))
```

This is correct, and the two nested `if`s show the "and" very clearly. But it stores up to `10^5` entries only to count them.

### Optimal

One counting walk. The test joins the two parts with `&&` (Python `and`), and both parts use `<=`, so the ends count.

```python
def count_in_range(a, lo, hi):
    count = 0
    for i in range(len(a)):
        if lo <= a[i] and a[i] <= hi:
            count += 1
    return count
```

Let's run it by hand on `45 12 60 75 30 60 18 90` with `lo = 30` and `hi = 60`, starting from index 0.

- `i = 0`: `30 <= 45` and `45 <= 60`. Yes. `count = 1`.
- `i = 1`: `30 <= 12` is false. No.
- `i = 2`: `30 <= 60` and `60 <= 60`. Yes, the end counts. `count = 2`.
- `i = 3`: `75 <= 60` is false. No.
- `i = 4`: `30 <= 30` and `30 <= 60`. Yes, the other end. `count = 3`.
- `i = 5`: `60` again. Yes. `count = 4`.
- `i = 6`: `30 <= 18` is false. No.
- `i = 7`: `90 <= 60` is false. No.

The answer is `4`.

A wrong turn worth seeing: in maths we write `30 ≤ x ≤ 60`, so many people type `lo <= a[i] <= hi`. Python reads that the way we mean it, but C++ does not: it computes `lo <= a[i]` first, which gives `0` or `1`, and then asks whether that `0` or `1` is `<= 60`. It always is, so all `8` entries are counted. Java refuses to compile it. **Lesson: in C++ and Java write a range as two comparisons joined by `&&`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are both comparisons `<=`, not `<`? Yes.
- Are they joined with `&&`, not `||`? Yes.
- Does `count` start at 0? Yes.
- Does the range `-10` to `-1` count `-5 -6 -7`? Yes, `3`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every entry is tested, and the count goes up on each hit.

[[visual:count-range-dry-run]]

### What is the time complexity?

One walk, two comparisons per entry, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: the count and the loop index.

### Interesting observations

- A closed range uses `<=` on both sides. A problem that says "strictly between" would use `<` on both sides; read the words.
- With `||` the test is always true when `L ≤ R`: any number below `L` is also below `R`. So the "or" version counts all `n` entries.
- The order of the two parts does not change the answer: `a[i] <= hi && lo <= a[i]` is the same test.

### Common mistakes

- Using `<` on the ends, which misses entries equal to `L` or `R`.
- Joining with `||`, which counts everything.
- Writing `lo <= a[i] <= hi` in C++, which compares `0` or `1` with `hi`.

### Edge cases our tests check

One entry inside and outside, `L` equal to `R`, nothing in the range, every entry on an end, ranges of negative numbers, the widest range `-10^9` to `10^9`, and long ledgers with many entries exactly on `L` or `R`.

### Interview follow-ups

- "Answer `q` different ranges on the same ledger." Walking each time is `O(n·q)`; after sorting (a later chapter) each range can be answered fast with binary search.
- "Count the entries outside the range." It is `n` minus our answer, or the test `a[i] < lo || a[i] > hi`: here "or" is right.

**Reflection: a range is two tests that must both hold, so write both, use `<=` for included ends, and join them with and.**
