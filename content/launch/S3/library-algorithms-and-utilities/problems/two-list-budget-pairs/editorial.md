## Problem

**There are `n` venue costs and `m` caterer costs. For each of `q` budgets `t`, count the pairs of 1 venue and 1 caterer whose total cost is at most `t`.**

```
Input:
3 4 2
7 3 5
4 2 9 4
9 11

Output:
7
9
```

The venues cost 7, 3 and 5, and the caterers cost 4, 2, 9 and 4. Take the budget 9. With the venue of cost 7, only the caterer of cost 2 fits, because 7 + 2 = 9. With the venue of cost 3, the caterers of cost 2, 4 and 4 fit, but not 9. With the venue of cost 5, the caterers of cost 4, 2 and 4 fit: 5 + 4 = 9 is exactly the budget, and that is allowed. So there are 1 + 3 + 3 = 7 pairs. For the budget 11, every venue goes with the caterers of cost 2, 4 and 4, so the answer is 3 + 3 + 3 = 9.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **A pair is 1 venue and 1 caterer.** We pick 1 item from each list. There are `n · m` pairs in all.
- **Items are counted, not costs.** 2 venues with the same cost are still 2 different venues. If both fit with a caterer, that is 2 pairs.
- **"At most `t`" includes `t`.** A pair whose total is exactly the budget fits.
- **Each budget is a separate question.** The lists stay the same. Only the budget changes.

The shape of the solution, before we know it:

```
read both lists -> prepare them once -> for each budget, count the pairs fast -> print all answers at once
```

> **Note:** The order of the items in the lists does not matter for the answer. Counting pairs does not care where an item stands. So we are free to sort a list before we count, and that is the key idea of this problem.

### Questions about the input

- How long are the lists? **From 1 to 10^5 each.** So there can be 10^5 · 10^5 = 10^10 pairs. Trying them all is too slow, as we will see.
- How big are the costs? **From 1 to 2 · 10^9.** A 32-bit `int` holds up to 2147483647, so each cost fits in an `int`. But the sum of 2 costs can be 4 · 10^9, and that does not fit.
- How big are the budgets? **From 1 to 4 · 10^9.** A budget does not fit in an `int` either. It needs `long long` in C++ and `long` in Java.
- How many budgets? **From 1 to 20.** Few questions, but each one is over very long lists.

### Questions about the output

- How big can an answer be? **Up to 10^10**, when every pair fits. That is far more than 2147483647, so the count must be 64-bit too.
- Is the answer unique? **Yes.** Each answer is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 7 and 9.

**Why this example?** The pair of the venue of cost 5 and a caterer of cost 4 has a total of exactly 9, the first budget. And there are 2 caterers of cost 4, so this happens twice. A program that only counts totals strictly below the budget misses both of these pairs and the pair 7 + 2. It prints 4 instead of 7.

**Example 2:**

```
2 2 3
2000000000 1500000000
2000000000 1
4000000000 2000000001 1
```

The answers are 4, 2 and 0.

**Why this example?** The costs are as large as the problem allows. 2000000000 + 2000000000 = 4000000000, which is exactly the first budget, so all 4 pairs fit. For the budget 2000000001, only the pairs with the caterer of cost 1 fit. In a 32-bit `int`, 2000000000 + 2000000000 wraps around to a negative number, and a negative number looks like it fits every budget. Then the program would print 4 for all 3 budgets.

**Example 3:**

```
4 3 2
1 1 1 1
1 1 1
2 1
```

The answers are 12 and 0.

**Why this example?** Every cost is 1, so every total is 2. For the budget 2 all 4 · 3 = 12 pairs fit, even though there is only 1 different total. This shows that we count items, not different costs. For the budget 1 nothing fits, and the answer 0 is a normal answer, not a special case.

What do we notice?

- **Fix the venue, and the question gets simple.** If the venue costs `a`, then a caterer of cost `b` fits when `a + b ≤ t`, which is the same as `b ≤ t - a`. So for this venue, we only need to know: **how many caterers cost at most `t - a`?**
- **That is a counting question on 1 list.** If the caterer list is sorted, all caterers with cost at most `x` sit together at the front of the list. Their number is the position of the first caterer that costs more than `x`.
- **Sorting once serves all the questions.** The caterer list never changes, so we sort it 1 time and then answer every venue and every budget from it.

But first let's build a slow solution that we fully trust.

### Brute force

Try every venue with every caterer for every budget.

```
for each budget t:
    count = 0
    for each venue cost a:
        for each caterer cost b:
            if a + b <= t: count = count + 1
    print count
```

Why is it correct? It looks at every pair exactly once and applies the rule from the statement.

How fast is it? There are up to 10^10 pairs, and we look at all of them for each of up to 20 budgets. That is 2 · 10^11 checks. Even at 10^9 simple steps per second in C++, that is minutes, not seconds. Our C++ version of it did not finish 20 budgets in 10 seconds. We keep this method only as a checker for the small tests.

### Optimal

We use the observation: for a venue of cost `a`, count the caterers with cost at most `t - a`. On a sorted list, that count is exactly what `upper_bound` gives.

**What `upper_bound` and `lower_bound` return.** Both work on a sorted range and use binary search, so each call costs O(log m).

- `lower_bound(x)` points to the first value that is **not less than** `x`, that is, the first value `≥ x`.
- `upper_bound(x)` points to the first value that is **greater than** `x`.

Take the sorted caterer list `2 4 4 9` from the sample, with positions 0 to 3.

- `lower_bound(4)` is position 1, the first 4.
- `upper_bound(4)` is position 3, the 9, just after the last 4.

Now look at what the positions mean. Everything before `upper_bound(4)`, positions 0, 1 and 2, is a value `≤ 4`. So **the number of values `≤ x` is `upper_bound(x) - begin`**. Everything before `lower_bound(4)` is a value `< 4`, so the number of values `< x` is `lower_bound(x) - begin`. And `equal_range(x)` gives both at once; the gap between them is the number of copies of `x`, here 3 - 1 = 2.

We want "at most", so we want `upper_bound`.

The whole method:

1. Sort the caterer costs `B` once.
2. For each budget `t`: set `total = 0`. For each venue cost `a`, add `upper_bound(B, t - a)` to `total`.
3. Print `total`.

Let's run the sample. Sorted, `B` is `2 4 4 9`.

- Budget 9, venue 7: `t - a = 2`. The values `≤ 2` are just `2`, so `upper_bound` gives 1. `total = 1`.
- Budget 9, venue 3: `t - a = 6`. The values `≤ 6` are `2 4 4`, so we add 3. `total = 4`.
- Budget 9, venue 5: `t - a = 4`. The values `≤ 4` are `2 4 4`, so we add 3. `total = 7`.
- Budget 11, venue 7: `t - a = 4`, add 3. Venue 3: `t - a = 8`, add 3. Venue 5: `t - a = 6`, add 3. `total = 9`.

The answers are 7 and 9. Correct.

What if `t - a` is smaller than every caterer cost, even 0 or negative? Then no value is `≤ t - a`, `upper_bound` returns the start of the list, and we add 0. What if `t - a` is larger than every cost? Then `upper_bound` returns the end, and we add `m`. No special cases are needed.

**Why loop over the venues and search the caterers?** The rule `a + b ≤ t` treats both lists the same way, so we could also sort the venues and search them once for every caterer. Both give the same answer. The cost is `n` searches of `log m` steps in one case and `m` searches of `log n` steps in the other. With both lists up to 10^5 long, the 2 costs are about the same, so we simply sort `B`. When 1 list is much shorter than the other, it is faster to loop over the long list and search in the short one: the searches then take fewer steps.

**Why is it correct?** For a fixed venue of cost `a`, the caterers that fit are exactly those with `b ≤ t - a`. In the sorted list they are the first `upper_bound(t - a)` values, no more and no fewer. Every pair has exactly 1 venue, so adding the counts over all venues counts every fitting pair exactly once. Sorting `B` does not change which pairs fit, because the rule only looks at costs.

**How fast is it?** Sorting `B` costs O(m log m), about 10^5 · 17 ≈ 1.7 · 10^6 steps. Each budget makes `n` searches of about 17 steps each, so 20 budgets make about 20 · 10^5 · 17 ≈ 3.4 · 10^7 steps. That runs well under 1 second in C++ and Java, and in about 1 second in Python.

**A free speed-up: sort the venues too.** Our references also sort `A`. The answer does not change, because every venue is still visited once. But now the keys `t - a` come in decreasing order, so each search ends near where the last one ended, and the computer finds that part of `B` already in its fast cache. On our largest tests this made the C++ loop about 3 times faster.

**Another optimal way: 2 pointers.** Sort both lists. For one budget, walk the venues from cheapest to dearest with `i`, and keep a pointer `j` at the last caterer that still fits with venue `i`. When the venue gets dearer, the fitting caterers can only get fewer, so `j` only moves left. Each pointer moves at most `n` or `m` steps, so a budget costs O(n + m) after sorting. This is a bit faster, but it has more places to slip: the pointer must stop at -1, and the sum `a[i] + b[j]` must be computed in 64 bits. The binary search version is shorter and uses the tool of this chapter, so it is our reference.

Let's run it on the sample with the budget 9. Sorted, the venues are `3 5 7` and the caterers are `2 4 4 9`. The pointer `j` starts at the last caterer, position 3.

- Venue 3: 3 + 9 = 12 is over 9, so `j` moves to position 2. 3 + 4 = 7 fits, so `j` stops. The caterers at positions 0 to 2 fit: add 3.
- Venue 5: 5 + 4 = 9 fits, so `j` stays at 2. Add 3.
- Venue 7: 7 + 4 = 11 is over, so `j` moves to 1. 7 + 4 = 11 is still over, so `j` moves to 0. 7 + 2 = 9 fits. Add 1.

The total is 3 + 3 + 1 = 7, the same as before. Over the whole budget `j` moved only 3 steps, and it can never move more than `m` steps in all.

**C++: `long long` for the budget, the key and the total.**

```cpp
vector<long long> B(m);
sort(B.begin(), B.end());
long long total = 0;
for (long long a : A) total += upper_bound(B.begin(), B.end(), t - a) - B.begin();
```

`upper_bound` returns an iterator. Subtracting `B.begin()` turns it into a position, which is the count. The budget `t` is read into a `long long`, because 4 · 10^9 does not fit in an `int`. If `t` were an `int`, `cin` would fail on 4000000000: since C++11 it stores 2147483647 and stops reading, so every later number is lost.

> **Note:** `total` must be `long long`. With `int total`, the count 10^10 wraps around modulo 2^32 and prints 1410065408. Each single addition looks harmless, so the bug only shows on big tests.

**Java: no `upper_bound`, and `Arrays.binarySearch` is not one.** Java has `Arrays.binarySearch(B, key)`. It returns the index of the key if it is in the array, or `-(insertion point) - 1` if it is not. The insertion point is where the key would go, which is the number of values smaller than the key. When the key is missing, that is exactly our count, and we can decode it as `-(idx + 1)`. But when the key is present and has copies, `binarySearch` returns the index of **some** copy, not the last one. On `2 4 4 9`, searching for 4 can return position 1, and then `idx + 1` gives 2 instead of 3. So we write our own `upperBound`:

```java
static int upperBound(long[] b, long key) {
    int lo = 0, hi = b.length;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (b[mid] <= key) lo = mid + 1;   // b[mid] fits: the answer is to the right
        else hi = mid;                      // b[mid] is too big: the answer is here or left
    }
    return lo;                              // the first index with b[lo] > key
}
```

The loop keeps 1 promise: everything before `lo` is `≤ key`, and everything from `hi` on is `> key`. When `lo` meets `hi`, that point is the first value greater than `key`. Let's check it on `2 4 4 9` with the key 4. At the start `lo = 0` and `hi = 4`. `mid = 2`, and `b[2] = 4` is `≤ 4`, so `lo = 3`. Next `mid = 3`, and `b[3] = 9` is too big, so `hi = 3`. Now `lo = hi = 3`, and the answer is 3: the values `2 4 4` are at most 4. With the key 1, every `b[mid]` is too big, `hi` walks down to 0, and the answer is 0. Notice the test `b[mid] <= key`. If you write `b[mid] < key`, the same loop becomes `lowerBound`, and it counts only the values below the key. The `>>> 1` is an unsigned shift. It halves `lo + hi` correctly even if the sum ever passed the `int` range. We store the costs in a `long[]`, so that `t - a` and every comparison are in 64 bits, and `total` is a `long`.

**Python, C and JavaScript.** Python has `bisect_right(B, x)`, which is exactly `upper_bound`, and Python integers never overflow. C has `bsearch`, but it has the same problem as Java's `binarySearch`, so the C reference writes the same loop as Java. Its `qsort` comparator returns `(x > y) - (x < y)`. It never returns `x - y`, because that difference can overflow. JavaScript keeps `B` in a `Float64Array`, whose `sort()` compares numbers. A plain array's default `sort()` compares text, and it would put 10 before 9.

> **Note:** All numbers here stay below 2^53, so JavaScript's `Number` is exact: budgets are at most 4 · 10^9 and counts at most 10^10. In C++ and Java the line to watch is the sum or the difference of 2 values, never a single value.

### The tempting wrong turns

**Wrong turn 1: the count in an `int`.** The search is right, but the total is declared as `int total = 0;`.

**But this gives the wrong answer!** Take 10^5 venues and 10^5 caterers whose costs are at most 1000, and the budget 4000000000. Every pair fits, so the answer is 10^10. An `int` keeps only the value modulo 2^32, and the program prints 1410065408. In Java the same happens with `int total`. The fix is `long long` or `long`.

**Wrong turn 2: `lower_bound` instead of `upper_bound`.** `lower_bound(t - a)` counts the caterers with `b < t - a`. It misses every pair whose total is exactly the budget. In Example 1 it prints 4 and 7 instead of 7 and 9. Many of our tests use costs on a grid, where totals equal to a budget are common.

**Wrong turn 3: 2 pointers with an `int` sum.** In Java it is natural to keep the costs in `int[]`, since each one fits. Then `a[i] + b[j] > t` is computed in `int` first. 2000000000 + 2000000000 wraps to -294967296, which is less than every budget, so the pointer stops too early and pairs over the budget are counted. In Example 2 this prints 4, 4 and 4 instead of 4, 2 and 0. Write `(long) a[i] + b[j]`, or keep the costs in `long[]`.

**Wrong turn 4: decode `Arrays.binarySearch` as if it found the last copy.** `idx >= 0 ? idx + 1 : -(idx + 1)` is right when the key is missing and when it has no copies. With copies it is wrong. In Example 1, searching for 4 in `2 4 4 9` returns position 1, so the count for that venue is 2, not 3, and the program prints 6 and 8.

**Wrong turn 5: try every pair.** This is the brute force. It is correct, but 10^10 pairs per budget is far too slow. On our largest tests it runs more than 10 seconds and gets TLE.

**Wrong turn 6: the budget in an `int`.** In Java, `Integer.parseInt("4000000000")` throws a `NumberFormatException`, and the program crashes. In C++, reading 4000000000 into an `int` fails, as described above. Read budgets into `long` or `long long`.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is `B` sorted once, before any budget?
- Is the search `upper_bound` (count of `b ≤ t - a`), not `lower_bound`?
- In Java, is the search our own loop, not a decoded `Arrays.binarySearch`?
- Are the budget, `t - a` and the total 64-bit?
- Are the answers collected in 1 string and printed once?

[[code-tabs]]

The C++ and Java code match line by line: read `n`, `m` and `q`, read both lists into 64-bit arrays, sort `B`, then for each budget add the `upper_bound` of `t - a` over all venues and append the total. C++ uses the library `upper_bound`. Java uses our `upperBound` loop. Java reads with a `StreamTokenizer`: it is fast for 2 · 10^5 numbers, and its `double` value is exact for whole numbers up to 2^53. Python uses `bisect_right`. C and JavaScript write the same loop as Java.

> **Note:** Java's `Arrays.sort` on a `long[]` is a quicksort. On random data it is fast, but a test built against it can make it slow. Some judges have such tests. If you worry, shuffle the array first, or sort a `Long[]`, which uses merge sort. Our tests are not built that way.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the budget `t`, the venue cost `a`, the search result `k` and the running `total`.

[[visual:budget-pairs-dry-run]]

First `B` is sorted to `2 4 4 9`, and `A` to `3 5 7`. For the budget 9, the venues of cost 3 and 5 find 3 caterers each, and the venue of cost 7 finds 1, so the first answer is 7. For the budget 11, every venue finds 3 caterers, and the second answer is 9.

**Time complexity:** O(m log m + q · n log m). Sorting `B` once costs O(m log m). Each budget makes `n` binary searches on `B`, each O(log m). For 10^5 items and 20 budgets that is about 3.6 · 10^7 steps. The brute force needs O(q · n · m), up to 2 · 10^11 steps.

**Space complexity:** O(n + m) for the 2 lists.

Interesting observations:

- **Fixing 1 side turns a pair question into a list question.** "Count pairs with `a + b ≤ t`" became "for each `a`, count `b ≤ t - a`".
- **"How many values `≤ x`" is `upper_bound`.** "How many `< x`" is `lower_bound`. "How many `= x`" is `equal_range`. These 3 cover most counting on a sorted list.
- **Sorting is allowed whenever order does not matter.** Here only costs matter, so sorting `B` is free to do.
- **Single values fit, sums do not.** Every cost fits in an `int`, but sums, budgets and counts do not. The overflow is in the line that adds, not in the line that reads.

How we tested it:

- The brute force, which tries every pair, checked every small test.
- Tests with costs on a grid make many totals equal to a budget and many copies. They catch `lower_bound` and a decoded `Arrays.binarySearch`.
- Tests with costs near 2 · 10^9 and budgets near 4 · 10^9 catch the `int` sum.
- Tests with 10^5 items in both lists and huge budgets give counts of 10^10, and one test gives exactly 46341 · 46341 = 2147488281, just past the `int` limit. They catch the `int` count.
- Budgets below every total check the answer 0, and the budget 4 · 10^9 checks the answer `n · m`.
- The large tests make trying every pair run out of time.

Common mistakes:

- Counting in an `int`.
- Using `lower_bound` when the rule says "at most".
- Decoding `Arrays.binarySearch` with copies in the array.
- Adding 2 `int` costs before widening to 64 bits.
- Reading the budget into an `int`.
- Sorting a JavaScript array with the default text sort.
- Counting different costs instead of items.

Related problems in this chapter: `sorted-count-lookup` (how many times a value appears in a sorted list, found with `lower_bound` and `upper_bound`) and `range-count-sorted` (how many values lie between `L` and `R`, with 2 searches per question).

Interview follow-ups:

- **What if the question is `L ≤ a + b ≤ R`?** Count the pairs with total at most `R`, and subtract the pairs with total at most `L - 1`.
- **What if we need pairs with a total of exactly `t`?** For each `a`, use `equal_range(t - a)`; the length of that range is the number of caterers of cost `t - a`. Or keep a count map of `B`.
- **What if there are 10^5 budgets?** Then `q · n log m` is about 1.7 · 10^11, too slow. If the costs are small, say at most 10^5, count the items of each cost and combine the 2 count lists; with a fast convolution all totals can be counted at once. That is a later chapter.
- **What if both items come from 1 list, with `i < j`?** Sort the list, and for each `i` search only in the part after `i`, or use 2 pointers that move towards each other.
- **Which list should we sort?** Either works for the answer. For speed, sort the short list and search it once for every item of the long list: the sort is cheap, and each search takes only a few steps.
- **What if a family wants the dearest pair that still fits?** For each venue `a`, the dearest caterer that fits sits just before `upper_bound(t - a)`, if that position is not the start. Take the largest `a + b` over all venues. It is the same search, read 1 step to the left.
- **What if the costs could be 0 or negative?** Nothing changes in the method. Only the ranges change: with costs down to -2 · 10^9, `t - a` can reach 6 · 10^9, which still fits easily in 64 bits.

**Revision card:** sort `B` once; for each budget, total = sum over `a` of `upper_bound(B, t - a)`; `upper_bound` counts `≤`, `lower_bound` counts `<`; Java has no `upper_bound`, and `Arrays.binarySearch` returns any copy, so write the loop; budgets, `t - a` and totals are 64-bit; O(m log m + q · n log m).

**Fix the venue, and the question becomes "how many caterers cost at most `t - a`": sort the caterers once and let upper bound count them in 64 bits.**
