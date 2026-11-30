## Problem

**A ledger has `n` amounts in no order. For each of `q` queries `x y`, print how many entries equal `x` plus how many equal `y`, and `YES` if `x` appears more often than `y`, else `NO`.**

```
Input:
9 6
500 -200 500 1000 -200 500 0 1000 7
500 1000
-200 7
1000 500
0 42
42 42
7 -200

Output:
5 YES
3 YES
5 NO
1 YES
0 NO
3 NO
```

The amount 500 appears 3 times, 1000 twice, -200 twice, and 0 and 7 once each. So `500 1000` is 3 + 2 = 5, and 3 > 2 gives `YES`. `1000 500` has the same total, but 2 > 3 is false, so `NO`. Nobody wrote 42, so `0 42` is 1 + 0 with `YES`, and `42 42` is 0 + 0 with `NO`.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **The ledger is not sorted.** Entries are in the order the clerk wrote them.
- **Amounts can be negative, zero or positive.** A withdrawal is negative. The range is -2 · 10^9 to 2 · 10^9.
- **Each query has 2 amounts.** We need the count of each one, not only whether it is there.
- **We print the sum of the 2 counts, then `YES` or `NO`.** `YES` only when the count of `x` is strictly greater than the count of `y`. A tie is `NO`.
- **`x` and `y` can be equal.** Then the sum is twice the count, and the answer is `NO`, because a number is never strictly greater than itself.
- **A queried amount may not be in the ledger.** Its count is 0. That is a normal answer, not an error.

The shape of the solution, before we know it:

```
read the ledger -> prepare it once -> for each query: count x, count y -> print
```

> **Note:** "How many times does `x` appear?" is a question about a block. If the ledger is sorted, all copies of `x` stand side by side, and the count is just the length of that block. Finding where a block starts and ends in a sorted array takes 2 binary searches.

### Questions about the input

- How many entries and queries? **Up to 2 · 10^5 entries and 10^5 queries.**
- How big is an amount? **From -2 · 10^9 to 2 · 10^9.** A 32-bit `int` holds -2147483648 to 2147483647, so every amount fits. The counts are at most 2 · 10^5, and their sum at most 4 · 10^5, so they fit too.
- Does reading negative numbers need care? **Yes, in a hand-written Java reader.** It must accept a `-` sign.

### Questions about the output

- How many lines? **`q`.** Each line is a number, a space, and `YES` or `NO`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 9 entries and 6 queries above → `5 YES`, `3 YES`, `5 NO`, `1 YES`, `0 NO`, `3 NO`.

**Why this example?** The copies of 500 and of 1000 are spread out through the ledger. The pair `500 1000` and the pair `1000 500` have the same total but different answers, so the order inside a query matters. `0 42` and `42 42` ask about an amount that is missing, and `42 42` is a query with `x = y`.

**Example 2:** 4 entries `2000000000 -2000000000 2000000000 -2000000000`, queries `2000000000 -2000000000` and `-2000000000 1` → `4 NO`, `2 YES`.

**Why this example?** It uses the 2 extreme amounts. A tie, 2 against 2, must print `NO`. It also checks that negative numbers are read correctly, including the smallest one.

**Example 3:** 1 entry `5`, queries `5 5`, `6 5` and `5 6` → `2 NO`, `1 NO`, `1 YES`.

**Why this example?** With a single entry, the counts are only 0 or 1. `5 5` is the query `x = y`. `6 5` and `5 6` are the same pair in both orders.

What did we do by hand? We looked at the ledger and **grouped equal amounts together**: three 500s, two 1000s, two -200s, one 0, one 7. Then each query was **2 lookups in that grouped table**, a sum and a comparison. We did the grouping once, not once per query.

Observations:

- Counting by looking at every entry costs O(n) per value.
- If the entries are sorted, the copies of a value form 1 block, and the block's length is its count.
- The comparison is strict: equal counts give `NO`.

### Brute force

Let's first write something we are sure is correct. It follows the definition word for word.

```
for each query (x, y):
    cx = number of entries equal to x      # look at all n entries
    cy = number of entries equal to y      # look at all n entries again
    print cx + cy, and YES if cx > cy else NO
```

This is clearly correct, because it compares every entry with `x` and with `y`. But each query looks at all `n` entries twice. With 2 · 10^5 entries and 8 · 10^4 queries, that is 2 · 2 · 10^5 · 8 · 10^4 = 3.2 · 10^10 comparisons.

The library makes this loop look harmless. In C++ it is 1 call, `count(a.begin(), a.end(), x)`. In Java it is `Collections.frequency(list, x)`. Both are correct, and both are a full loop over the container on every call. **The call is short, but the work is not.** We timed the C++ `count` version and the Java `Collections.frequency` version on our anti tests: both ran for more than 10 seconds, against limits of 1 and 2 seconds. The Java one is slower per step, because each element is a boxed `Integer` and every comparison calls `equals`.

> **Note:** A library call has the cost of the algorithm inside it. `count`, `find`, `Collections.frequency`, `List.contains` and `List.indexOf` are all O(n). Calling one of them inside a loop of `q` queries is O(n · q), even though the code has only 1 loop.

Is the sort always worth it? If there were only 1 query, 2 plain counts would cost about 2n steps, while the sort alone costs about n log n, roughly 18n here. Sorting pays off once the number of queries passes about 10, because from then on each query costs about 72 steps instead of 4 · 10^5. With up to 10^5 queries, the sort is clearly the right choice.

### Optimal

Here is the plan with library calls.

```
sort a                                       # once, O(n log n)
for each query (x, y):
    cx = length of equal_range(a, x)         # 2 binary searches
    cy = length of equal_range(a, y)
    print cx + cy, and YES if cx > cy else NO
```

Why is this correct? After sorting, every copy of `x` stands in 1 block, because no other value can sit between 2 equal values in a sorted array. The block starts at the first index whose value is `≥ x` (that is `lower_bound`), and it ends just before the first index whose value is `> x` (that is `upper_bound`). Every index in between holds `x`, and no index outside does. So the length `upper_bound - lower_bound` is exactly the count. If `x` is missing, both searches return the same index, and the length is 0.

**C++: `sort` and `equal_range`.** `equal_range(first, last, v)` returns a pair of iterators: `first` is `lower_bound(v)` and `second` is `upper_bound(v)`. The count is their difference:

```cpp
sort(a.begin(), a.end());
auto [lo, hi] = equal_range(a.begin(), a.end(), x);
int cx = hi - lo;
```

The `auto [lo, hi]` form is a structured binding, from C++17. Each query costs 4 binary searches, about 4 · 18 = 72 steps, instead of 4 · 10^5.

Let's watch the 2 searches for `x = 500` on the sorted ledger `-200 -200 0 7 500 500 500 1000 1000`, with indexes 0 to 8. `lower_bound` looks for the first value that is not below 500. It checks the middle, index 4, which holds 500: not below 500, so the answer is index 4 or earlier. It checks index 2, which holds 0: below 500, so the answer is after it. Index 3 holds 7, also below, so the block starts at index 4. `upper_bound` looks for the first value above 500. Index 4 holds 500, not above, so it goes right. Index 7 holds 1000, above, so the answer is index 7 or earlier. Index 6 holds 500, not above, so the answer is after it: the block ends just before index 7. The count is 7 - 4 = 3. Each search halves the part still in play, so it needs only a few steps even for 2 · 10^5 entries.

Now the tempting shortcut: "`equal_range` is a binary search, so it is fast. Why spend time on a sort?" Let's try it on Example 1 without sorting. The ledger is `500 -200 500 1000 -200 500 0 1000 7`. For 500, `equal_range` returns the empty block at index 7, so it says 500 appears 0 times. For 1000, it returns the block from index 7 to index 9, which holds 1000 and 7, so it says 1000 appears 2 times. The first query prints `2 NO`. **But this gives the wrong answer!** The right line is `5 YES`. A binary search assumes that everything left of the middle is smaller and everything right of it is bigger. On an unsorted array that is false, so the search throws away the half that holds the answer. No error is reported; the numbers are just wrong.

> **Note:** `lower_bound`, `upper_bound`, `equal_range` and `binary_search` all require a sorted range. The library does not check this for you. If the data is not sorted, the result is not "slow", it is meaningless.

**Java: `Arrays.sort` and 2 hand-written bounds.** Java has no `equal_range` and no `lower_bound`. `Arrays.binarySearch(a, x)` finds **one** index that holds `x`, if any, and says nothing about the block. You could walk left and right from that index to find the ends, but then a value that appears 10^5 times costs 10^5 steps per query, and we are back to O(n) per query.

So the Java reference sorts the `int[]` with `Arrays.sort` and writes 2 short loops: `lowerBound(v)`, the first index with `a[i] ≥ v`, and `upperBound(v)`, the first index with `a[i] > v`. They differ in 1 character: `a[mid] < v` against `a[mid] <= v`. The count is `upperBound(v) - lowerBound(v)`.

A trick you may see is `lowerBound(v + 1) - lowerBound(v)`. It works for integers, because the first value `> v` is the first value `≥ v + 1`. Here `v + 1` is at most 2000000001, which still fits in an `int`. But if the amounts could reach 2147483647, `v + 1` would overflow to a negative number. Writing a real `upperBound` avoids that question.

Java's reader also needs care. `Scanner` is too slow for 4 · 10^5 numbers. The reference reads bytes from a `DataInputStream` and builds each number by hand, and it accepts a leading `-` for withdrawals.

**Python: `sort` and `bisect`.** `bisect_right(a, x) - bisect_left(a, x)` is the count, the same pair of searches.

**JavaScript:** an `Int32Array` sorts as numbers, which matters with negative values: the default `sort()` of a plain array compares strings, and it would put -200 before -2000000000 and 1000 before 7.

**C: `qsort` and 1 bound function.** C has `qsort` and `bsearch`, but `bsearch`, like Java's `binarySearch`, finds only some equal element. The C reference sorts with `qsort` and writes 1 bound function with a flag: without the flag it moves right while `a[mid] < v`, which is `lower_bound`; with it, it also moves right when `a[mid] == v`, which is `upper_bound`.

**What about a map?** It is a fine answer too. Count every amount once into a hash map (`unordered_map<int, int>` in C++, `HashMap<Integer, Integer>` in Java), then each query is 2 lookups, O(1) on average. Or use a sorted map (`map`, `TreeMap`) with O(log n) lookups. So why is sort plus search "the library way" here?

- It is 1 array of `int`. No hashing, no boxed `Integer` keys, and no extra memory per entry. In Java, a `HashMap<Integer, Integer>` with 2 · 10^5 entries is several times the memory of an `int[]`.
- Hash maps can be slowed down on purpose. In contests, some tests are built to make many keys land in the same bucket. A sorted array always costs O(log n) per search, whatever the values.
- The same sorted array answers more questions with no extra code: "how many amounts lie between `l` and `r`?" is `upper_bound(r) - lower_bound(l)`, which a hash map cannot do.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the array sorted **before** any binary search?
- Is the count `upper - lower`, using the first index `> v` for the upper end, not `≥ v`?
- Is the comparison strict, `cx > cy`, so that a tie prints `NO`?
- Does a missing amount give a count of 0?
- Does the Java reader handle the `-` sign?
- Is the output built in 1 string and printed once?

[[code-tabs]]

The C++ code reads the ledger into a `vector<int>`, sorts it once, and wraps `equal_range` in a small lambda `countOf` that returns the block length. Each query calls it twice and appends 1 line to the output string. The Java code reads with a `DataInputStream`, sorts with `Arrays.sort`, and uses its own `lowerBound` and `upperBound`. The Python version sorts and uses `bisect_left` and `bisect_right`.

## Testing / Reflection

Let's run the code on sample 1 and watch the sorted ledger and the counts.

[[visual:ledger-dry-run]]

After sorting, the ledger is `-200 -200 0 7 500 500 500 1000 1000`. Query `500 1000`: the block of 500 is indexes 4 to 6, 3 entries; the block of 1000 is indexes 7 and 8, 2 entries; so `5 YES`. Query `-200 7`: 2 and 1, so `3 YES`. Query `1000 500`: 2 and 3, so `5 NO`. Query `0 42`: 1 and 0, so `1 YES`; for 42 both searches stop at index 4, where 500 is the first value above 42, so the block is empty. Query `42 42`: 0 and 0, so `0 NO`. Query `7 -200`: 1 and 2, so `3 NO`.

**Time complexity:** O(n log n + q log n). The sort is O(n log n). Each query is 4 binary searches, O(log n).

**Space complexity:** O(n) for the array. No map, no extra copies.

Interesting observations:

- **Sort once, search many times.** The sort costs O(n log n) one time; every query after that is cheap.
- **A count is the length of a block.** `equal_range` gives both ends in 1 call.
- **A short library call can hide a full loop.** `count` and `Collections.frequency` are O(n) each.
- **Binary search on unsorted data gives wrong answers, not slow ones.**
- **A map also works,** but the sorted array is smaller, safe from bad hash cases, and also answers range counts.

How we tested it:

- The brute force, which compares every entry with `x` and `y`, checked every small test.
- Shuffled ledgers with many copies of each amount catch `equal_range` without a sort.
- An already sorted ledger checks that sorting twice does no harm.
- Amounts at -2 · 10^9, -1, 0, 1 and 2 · 10^9 check negative numbers and the ends of the range.
- Queries with `x = y`, with ties, and with missing amounts check the `YES` and `NO` rule.
- 2 · 10^5 small amounts with 8 · 10^4 queries catch `count` and `Collections.frequency`.

Common mistakes:

- Calling `count` or `Collections.frequency` for every query.
- Using `equal_range` or `lower_bound` on the ledger before sorting it.
- Using `Arrays.binarySearch` and assuming it tells you how many copies there are.
- Printing `YES` on a tie.
- A Java reader that drops the `-` sign.
- `lowerBound(v + 1)` where `v + 1` can overflow.

Related problems in this chapter: `dedupe-sorted-list` (sort and binary search, but removing the copies instead of counting them) and `target-day-prefix` (`lower_bound` on running totals, where equal values also appear).

Interview follow-ups:

- **What if a query asks how many amounts lie between `l` and `r`?** On the sorted array it is `upper_bound(r) - lower_bound(l)`, O(log n). A hash map cannot answer this.
- **What if new entries keep arriving between the queries?** A sorted array is slow to insert into. Use a map from amount to count (`map` or `HashMap`) and add 1 on each new entry.
- **What if we only need to know whether `x` appears at all?** `binary_search` in C++ or `Arrays.binarySearch(a, x) >= 0` in Java is enough.
- **What if we need the amount that appears most often?** Walk the sorted array once and track the longest block: O(n) after the sort.
- **What if the amounts were up to 10^18?** Only the type changes: `long long` in C++, `long[]` in Java. Sorting and the 2 searches work the same way, and the counts still fit in an `int`.

**Revision card:** to count copies of a value many times, sort once and take the length of its block: `equal_range(b, e, x)` in C++ (`hi - lo`), `upperBound(x) - lowerBound(x)` written by hand in Java, `bisect_right - bisect_left` in Python. `count` and `Collections.frequency` are O(n) per call. Binary search needs sorted data.

**Sort the ledger once, and every count becomes the length of a block that 2 binary searches can find.**
