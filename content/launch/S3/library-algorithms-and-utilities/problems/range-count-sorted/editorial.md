## Problem

**Given `n` amounts in any order and `q` questions `l r`, print for each question how many amounts `v` satisfy `l ≤ v ≤ r`.**

```
Input:
7 5
450 -120 900 450 0 -120 300
0 450
-500 -120
100 299
901 5000
-2000000000 2000000000

Output:
4
2
0
0
7
```

In sorted order the ledger is -120, -120, 0, 300, 450, 450, 900. The 1st question asks for amounts from 0 to 450: those are 0, 300, 450 and 450, so the answer is 4. The 2nd asks from -500 to -120 and finds the 2 entries of -120. The 3rd range, 100 to 299, falls in the gap between 0 and 300, so 0. The 4th range starts above the largest amount, so 0. The last range covers everything, so all 7.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Both ends are included.** An amount equal to `l` counts. An amount equal to `r` counts too. This is the detail that most wrong answers get wrong.
- **Copies count separately.** If 2 entries are both 450, a range that contains 450 counts 2, not 1.
- **The ledger is not sorted.** The amounts come in the order they were written. Nothing in the statement promises any order.
- **The ledger never changes.** All `q` questions are about the same `n` amounts. Nothing is added or removed between questions.
- **Amounts can be negative.** Withdrawals are below 0, and a range can sit fully below 0.
- **A range can be empty of amounts.** Then the answer is simply 0.

The shape of the solution, before we know it:

```
read the amounts -> prepare them once -> for each question: count the amounts in [l, r] fast -> print
```

> **Note:** "The data never changes, but many questions come" is a strong signal. It means we can spend time once, at the start, to arrange the data. After that, each question should be cheap. Here the arrangement will be sorting.

### Questions about the input

- How many amounts and questions? **Each up to 1.5 · 10^5.**
- How big is an amount? **From -2 · 10^9 to 2 · 10^9.** A 32-bit `int` holds values up to 2147483647, so every amount fits in `int` in C++ and Java. We only compare amounts; we never add or subtract 2 of them. So nothing overflows. If we did compute `r - l`, that could reach 4 · 10^9 and would not fit, but we do not need it.
- Can `l` be greater than `r`? **No.** The constraints promise `l ≤ r`.

### Questions about the output

- How many lines? **Exactly `q`, 1 per question**, in the input order.
- How big can an answer be? At most `n`, so an `int` is enough.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** amounts 450, -120, 900, 450, 0, -120, 300 and the questions above → `4 2 0 0 7`.

**Why this example?** It has copies (450 twice, -120 twice), a range whose right end is a copied value (0 to 450), a range whose right end is the smallest value (-500 to -120), a range in a gap (100 to 299), a range above everything, and the widest range allowed. A solution that drops the copies of `r` prints 2 for the 1st question instead of 4.

**Example 2:** amounts 5, 1, 4, 2, 3 and questions `2 4`, `3 3`, `6 10` → `3 1 0`.

**Why this example?** The ledger is a jumble. A solution that forgets to sort and searches anyway gets nonsense here. The question `3 3` is a range of exactly 1 value, so both ends meet.

**Example 3:** amounts 2000000000, -2000000000, 2000000000 and questions `2000000000 2000000000` and `-2000000000 1999999999` → `2 1`.

**Why this example?** It uses the largest and smallest amounts allowed. The 2nd range stops 1 paisa below the top value, so it must not count the 2 entries of 2000000000. It also shows that every value fits in `int`.

What did we do by hand? For Example 1 we did not look at the jumbled ledger again and again. We wrote it down once in sorted order. Then, for each range, we put 1 finger on the first amount that is at least `l`, and another finger just past the last amount that is at most `r`. The answer was the number of amounts between the fingers.

Observations:

- In sorted order, the amounts from `l` to `r` are **1 unbroken block**. Every amount before the block is less than `l`. Every amount after the block is greater than `r`.
- So the answer is "where the block ends" minus "where it starts".
- The block starts at the first index whose amount is `≥ l`.
- The block ends at the first index whose amount is `> r`. That index is 1 past the last amount we count.

### Brute force

Let's first write something we are sure is correct. For each question, walk through every amount and count.

```
for each question (l, r):
    cnt = 0
    for each amount v:
        if l <= v <= r: cnt += 1
    print cnt
```

This is clearly correct, because it checks every entry against the rule in the statement. It does not even need sorting. But each question walks all `n` amounts. With 1.5 · 10^5 questions and 1.5 · 10^5 amounts that is `1.5 · 10^5 · 1.5 · 10^5 = 2.25 · 10^10` checks. A computer does roughly 10^9 simple steps per second, so this needs about 20 seconds. Our C++ version took about 13 seconds on the largest test. The time limit is 1 second. We keep the Python brute only as a checker for small tests.

### Optimal

The observation gives the plan. Sort once, then find the 2 ends of the block with binary search. The chapter gives us exactly the 2 searches we need.

- `lower_bound(first, last, x)` returns the first position whose value is `≥ x`.
- `upper_bound(first, last, x)` returns the first position whose value is `> x`.

So the start of the block is `lower_bound(l)` and the end of the block is `upper_bound(r)`:

```
sort(vals)
for each question (l, r):
    lo = lower_bound(vals, l)    # first amount >= l
    hi = upper_bound(vals, r)    # first amount > r
    print hi - lo
```

Let's check it on Example 1. The sorted array is:

```
index:  0     1     2   3    4    5    6
value: -120  -120   0   300  450  450  900
```

For `0 450`: `lower_bound(0)` is index 2, the first value `≥ 0`. `upper_bound(450)` is index 6, the first value `> 450`, which is 900. The answer is 6 - 2 = 4. That matches.

For `-500 -120`: `lower_bound(-500)` is index 0, because every value is `≥ -500`. `upper_bound(-120)` is index 2, the 0. The answer is 2 - 0 = 2.

For `100 299`: `lower_bound(100)` is index 3 (the 300). `upper_bound(299)` is also index 3. The answer is 3 - 3 = 0. When the 2 fingers meet, the block is empty, and the subtraction gives 0 by itself. We need no special case.

For `901 5000`: both searches return index 7, which is `end()`, 1 past the last element. Again 7 - 7 = 0.

Why is this correct? Because the array is sorted, the values `≥ l` form a suffix that starts at `lo`, and the values `≤ r` form a prefix that ends just before `hi`. The amounts we want are exactly those in both: the positions from `lo` up to `hi - 1`. There are `hi - lo` of them. And `lo ≤ hi` always holds: since `l ≤ r`, a value `> r` is also `≥ l`, so the first value `≥ l` can never come after the first value `> r`. So the difference is never negative.

Now the tempting wrong turn. The names `lower_bound` and `upper_bound` sound like "the lower end" and "the upper end" of a range. Someone thinks "`lower_bound` finds a value, so I'll use it for both ends" and writes:

```cpp
auto lo = lower_bound(vals.begin(), vals.end(), l);
auto hi = lower_bound(vals.begin(), vals.end(), r);
cout << hi - lo;
```

Let's run it on the 1st question of Example 1. `lower_bound(0)` is index 2, fine. `lower_bound(450)` is index 4: the first value `≥ 450`, which is the first 450. The code prints 4 - 2 = 2. **But this gives the wrong answer!** The right answer is 4. The block should run up to and including both copies of 450, but `lower_bound(450)` stops in front of them. This version counts the range `[l, r)`, with `r` left out. On a test where no amount equals `r`, it happens to be right, which is why it can survive a quick check by hand.

> **Note:** For a closed range `[l, r]` on sorted data, the count is `upper_bound(r) - lower_bound(l)`. Read it as "everything up to and including `r`, minus everything strictly below `l`". If you ever need `[l, r)` instead, it becomes `lower_bound(r) - lower_bound(l)`. Pick the pair from what the ends mean, not from the names.

There is a 2nd trap that is even easier to fall into: forgetting the sort. `lower_bound` and `upper_bound` do not check that the data is sorted. They just do binary search, and binary search on unsorted data gives positions that mean nothing. Take Example 2 without sorting: the array is 5, 1, 4, 2, 3, and the question is `3 3`. The search looks at the middle element, 4. Since 4 is bigger than 3, it decides that the answer must be to the left, and it never looks at the last element, which is the 3 we want. Both searches return index 2, and the code prints 0. The right answer is 1.

> **Note:** Every binary search in the library has the same contract: the range must be sorted by the same order the search uses. Breaking it is not an error the compiler or the run can catch. You just get a wrong number. Sort first, and sort with the same comparison you search with.

**C++.** Read the amounts into a `vector<int>`, call `sort(vals.begin(), vals.end())` once, then for each question compute `upper_bound(vals.begin(), vals.end(), r) - lower_bound(vals.begin(), vals.end(), l)`. The 2 iterators are subtracted directly; the result is a `ptrdiff_t`, and `to_string` turns it into text. Both calls are library functions from `<algorithm>`, and both take O(log n).

**Java.** `Arrays.sort(vals)` sorts an `int[]` quickly. For the searches, it is tempting to use `Arrays.binarySearch`. But with copies, `Arrays.binarySearch` returns the index of **some** element equal to the key, not the first or the last one. It also gives no simple answer when the key is missing. So it cannot find the ends of a block. Java has no `lower_bound` or `upper_bound` for arrays, so the reference writes both, each 8 lines long:

```java
static int lowerBound(int[] a, int x) {   // first index with a[i] >= x
    int lo = 0, hi = a.length;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (a[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}
```

`upperBound` is the same with `a[mid] <= x`. The only difference between the 2 is that 1 comparison, and it is exactly the difference between "`≥ x`" and "`> x`".

> **Note:** In Java, `(lo + hi) >>> 1` computes the middle without trouble even if `lo + hi` passed the `int` limit, because `>>>` treats the bits as unsigned. Here `hi ≤ 1.5 · 10^5`, so `(lo + hi) / 2` would also be safe. The habit costs nothing, though.

**Python.** The `bisect` module is the library here. `bisect_left(vals, l)` is the first index whose value is `≥ l`, exactly like `lower_bound`. `bisect_right(vals, r)` is the first index whose value is `> r`, exactly like `upper_bound`. The answer is `bisect_right(vals, r) - bisect_left(vals, l)`.

**C.** `qsort` sorts, with the comparator `(a > b) - (a < b)`. Do not write `a - b` in the comparator: with amounts near ±2 · 10^9, `a - b` can reach 4 · 10^9 and overflow `int`, and then the sort order is wrong. The 2 searches are written by hand, like in Java.

**JavaScript.** All amounts fit in 32 bits, so the reference puts them in an `Int32Array` and calls `.sort()`. A typed array sorts by number. A plain array's `.sort()` with no comparator would sort as text, and `-120` would come before `-2000000000`, the wrong way round. The 2 searches are again written by hand.

A last idea worth killing: why not count with `std::count_if` per question? It is a library call, and it is tidy. But it still walks all `n` amounts, so it is the brute force in nicer clothes, and it gets TLE just the same. A library call is only fast if the algorithm inside it is fast.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the array sorted once, before any search, and never again?
- Is the start of the block `lower_bound(l)` and the end `upper_bound(r)`?
- Does an empty block come out as 0 with no special case?
- In Java, did we avoid `Arrays.binarySearch` for the ends?
- In C, does the comparator avoid `a - b`?
- Is all output collected and printed once?

[[code-tabs]]

The C++ and Java code have the same shape. First all `n` amounts are read into an array of `int`. Then 1 sort. Then 1 loop reads each question, does 2 binary searches, and appends their difference to the output. In C++ the answers go into 1 `string` written with 1 `cout`. In Java a `StreamTokenizer` reads the numbers fast and a `StringBuilder` collects the output for 1 `print`. `StreamTokenizer` reads every number as a `double`, which holds every integer up to 2^53 exactly, so ±2 · 10^9 is read without loss. The Python version keeps the answers in the list `out` and joins them at the end.

## Testing / Reflection

Let's run the code on sample 1 and watch the sort and each block.

[[visual:ledger-dry-run]]

First the 7 amounts are sorted into -120, -120, 0, 300, 450, 450, 900. Question 0 to 450: the block starts at index 2 and ends before index 6, so 4. Question -500 to -120: from index 0 to before index 2, so 2. Question 100 to 299: both ends are index 3, so 0. Question 901 to 5000: both ends are index 7, so 0. Question -2000000000 to 2000000000: from index 0 to before index 7, so 7.

**Time complexity:** O((n + q) log n). Sorting costs O(n log n) once. Each of the `q` questions does 2 binary searches of O(log n) each. With `n = q = 1.5 · 10^5`, that is about 1.5 · 10^5 · 17 steps for the sort and 2 · 1.5 · 10^5 · 17 for the questions: well under 10^7 steps in total.

**Space complexity:** O(n) for the sorted amounts.

Interesting observations:

- **Sort once, answer many.** When the data does not change, a one-time sort turns every question from O(n) into O(log n).
- **A range on sorted data is a block.** Its size is always "end minus start", and both ends come from binary search.
- **`upper_bound(r)` includes `r`; `lower_bound(r)` excludes it.** The pair for a closed range is `upper_bound(r) - lower_bound(l)`.
- **Binary search trusts you.** On unsorted data it runs fine and returns garbage.

How we tested it:

- The brute force, which checks every amount for every question, checked every small test.
- Tests where many amounts equal `r` catch `lower_bound(r)` used for the right end.
- Tests with a jumbled or falling ledger catch a missing sort.
- Tests with amounts at ±2 · 10^9 check that the values are read and compared without trouble.
- Ranges in gaps, below everything and above everything check the empty block.
- Tests with 1.5 · 10^5 amounts and 1.4 · 10^5 questions that each cover every amount catch the scan per question.

Common mistakes:

- Using `lower_bound(r)` for the right end, which drops the copies of `r`.
- Searching an array that was never sorted.
- Using Java's `Arrays.binarySearch` to find the ends of a block of copies.
- Writing `a - b` in a C comparator with values near ±2 · 10^9.
- Calling `count_if` for every question and expecting it to be fast.

Related problems in this chapter: `sorted-count-lookup` (the same 2 searches on a single value) and `frequency-by-search` (counting copies of a value with `equal_range`).

Interview follow-ups:

- **What if each question asks for `l < v < r`, both ends left out?** Use `lower_bound(r) - upper_bound(l)`. Now the start skips copies of `l` and the end stops before copies of `r`. Since this can be negative when `l = r`, clamp it at 0.
- **What if each question also asks for the total of the amounts in the range?** Build prefix sums on the sorted array with `partial_sum`, and answer `pre[hi] - pre[lo]`. A total can reach 1.5 · 10^5 · 2 · 10^9 = 3 · 10^14, so the prefix array must be `long long` in C++ and `long` in Java.
- **What if new entries are added between questions?** A sorted `vector` then needs an O(n) insert each time. With many inserts, use a Fenwick tree over compressed values, which comes later in the course.
- **What if there is only 1 question?** Then sorting is not worth it: 1 scan in O(n) beats a sort in O(n log n). Sorting pays off only when there are many questions.

**Revision card:** for many "how many values in `[l, r]`" questions on fixed data, sort once, then print `upper_bound(r) - lower_bound(l)` in C++ or `bisect_right(r) - bisect_left(l)` in Python. In Java, sort with `Arrays.sort` and write the 2 bounds by hand, since `Arrays.binarySearch` can land on any copy. Never use `lower_bound(r)` for a closed right end, and never search before sorting.

**Sort once, then every range is 1 block: its size is upper_bound(r) minus lower_bound(l).**
