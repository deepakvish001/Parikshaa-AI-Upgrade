## Problem

**Given `n` different tower positions on a straight beach, find the smallest distance between 2 towers and list every pair at exactly that distance, from south to north.**

```
Input:
6
14 -2 20 -10 9 3

Output:
5 2
-2 3
9 14
```

From south to north the towers stand at −10, −2, 3, 9, 14 and 20. Neighbours on the beach are 8, 5, 6, 5 and 6 apart. The smallest distance is 5, and 2 pairs have it: −2 and 3, and 9 and 14.

## Understand The Problem

Let's not jump to code. The words "any 2 towers" sound like we must look at every pair. Let's read the statement slowly and see if that is really true.

Break the statement into parts:

- **The beach is a line.** Each tower is 1 number. The distance between 2 towers is the bigger position minus the smaller one.
- **We need 2 things.** The smallest distance `d`, and **all** pairs that are exactly `d` apart, not just 1 of them.
- **The pairs have an order.** Each pair is printed south tower first, and the pairs go from south to north.
- **All positions are different.** So every distance is at least 1, never 0.

The shape of the solution, before we know it:

```
read the positions -> put them in order -> look at the gaps -> print the smallest and its pairs
```

> **Note:** When a problem asks for "all pairs with the best value", it really asks 2 things: the best value, and the list. Plan for both from the start. A common slip is to find the best value correctly and then forget to throw away pairs that were collected for an older, worse value.

### Questions about the input

- How many towers? **From 2 to 4 · 10^4.** There is always at least 1 pair.
- How big is a position? **From −2 · 10^9 to 2 · 10^9.** A 32-bit `int` goes up to 2147483647, so each position fits. But a **distance** can be as large as 2 · 10^9 − (−2 · 10^9) = 4 · 10^9. That does **not** fit in an `int`. We must remember this when we subtract.
- Are the positions sorted? **No**, they come in any order.
- What type does the answer `d` need? **A 64-bit integer**: `long long` in C++, `long` in Java. Its smallest value is 1 and its largest 4 · 10^9.

### Questions about the output

- How many lines? **1 + c**, where `c` is the number of closest pairs. `c` can be as large as n − 1, when all towers are evenly spaced.
- Is the output unique? **Yes**, as we will see: 2 closest pairs never start at the same tower.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small beaches by hand.

**Example 1:** towers `14 -2 20 -10 9 3` → `5 2`, then `-2 3` and `9 14`.

**Why this example?** The smallest gap, 5, appears 2 times, in 2 different places. So we must collect a list, not 1 pair. Also, the first gap we meet after sorting is 8, which is not the answer: our "best so far" must be able to drop and restart.

**Example 2:** towers `-2000000000 2000000000` → `4000000000 1`, then `-2000000000 2000000000`.

**Why this example?** It is the largest distance possible, 4 · 10^9. If the program keeps the gap in a 32-bit `int`, the number wraps around and becomes negative. Then the "smallest" gap is a nonsense number.

**Example 3:** towers `40 10 30 50 20` → `10 4`, then `10 20`, `20 30`, `30 40`, `40 50`.

**Why this example?** Sorted, all 4 gaps are 10, so every neighbour pair is printed. But look at the input: 40 and 10 are side by side there, and they are 30 apart. 10 and 30 are 20 apart. The input order says nothing about who stands next to whom on the beach.

What did we do by hand each time? We **drew the towers on a line from south to north**. Then we only looked at towers that are next to each other on the line. We never measured from a tower to one 2 places away. Why not? Because a tower in between is always closer.

Let's prove that, because the whole solution stands on it. Take 3 towers in sorted order, a < b < c. Then

c − a = (c − b) + (b − a).

Both parts are at least 1, because positions are different. So c − a is **bigger** than b − a. In words: the pair (a, c) is always farther apart than the pair (a, b) inside it. The same holds for any pair that skips at least 1 tower. So a pair that is not made of neighbours can never be the closest, and it can never even tie with the closest.

Observations:

- After sorting, the closest pairs are always **neighbours**. There are only n − 1 neighbour pairs.
- So 1 scan over the n − 1 gaps finds the smallest gap `d` and every pair that has it.
- The scan goes from south to north, so the pairs come out already in the right order. 2 different neighbour pairs start at 2 different towers, so the order is unique.

### Brute force

The plain way is to do what the statement says: look at every pair.

```
best = infinity, found = empty list
for each i:
    for each j > i:
        d = |a[i] - a[j]|
        if d < best: best = d, found = [the pair]
        else if d == best: add the pair to found
sort found by the south tower
print best, the size of found, and the pairs
```

This is clearly correct. But n = 4 · 10^4 towers give n · (n − 1) / 2, about 8 · 10^8 pairs. In Python that takes minutes. We keep it for small tests.

A tempting halfway step is to sort first and then **still** check every pair i < j. Every check is right, so the answers are right. But the number of pairs is still 8 · 10^8: sorting alone does not save anything unless we use what the sort tells us. Our proof says: skip every pair that is not 2 neighbours.

Now the opposite mistake. Someone hears "only neighbours matter" and checks only towers that are side by side **in the input**, without sorting. **But this gives the wrong answer!** In Example 3 the input neighbours are 40 and 10, 10 and 30, 30 and 50, 50 and 20. Their distances are 30, 20, 20 and 30. The program prints `20 2`, but the right answer is 10. "Neighbours" in our proof means neighbours on the beach, and only sorting puts them side by side in the array.

### Optimal

So the plan is: **sort, then scan the neighbours.**

```
sort a from small to big
best = a[1] - a[0], pairs = empty
for i from 0 to n - 2:
    gap = a[i + 1] - a[i]
    if gap < best:  best = gap, pairs = [i]     # a new record: start again
    else if gap == best: add i to pairs
print best, the size of pairs, then a[i] a[i + 1] for each i in pairs
```

**The sort and its comparator.** In C++ the reference writes the comparator out:

```cpp
sort(a.begin(), a.end(), [](int x, int y) { return x < y; });
```

It answers "does `x` go before `y`?" with "yes, when `x` is smaller". That is south to north. It is strict: for equal values both `x < y` and `y < x` are false. Here no 2 positions are equal anyway, so there is exactly 1 sorted order. In Java, `Arrays.sort(a)` on an `int[]` sorts from small to big; a primitive array takes no comparator, and none is needed.

Why does the direction matter? If you sorted north to south, with `x > y`, the gaps `a[i + 1] - a[i]` would all be negative, and the pairs would come out from north to south. Then you would have to flip both. Sorting small to big makes the gaps positive and the pairs already in output order. Choosing the comparator is choosing what the rest of the code can assume.

**The gap must be 64-bit.** The largest gap is 4 · 10^9. In C++:

```cpp
long long gap = (long long)a[i + 1] - a[i];
```

The cast comes **before** the minus. Then `a[i + 1]` becomes a `long long`, and the subtraction is done in 64 bits. If you write `(long long)(a[i + 1] - a[i])`, the subtraction happens first, in 32 bits, and it has already wrapped before the cast. For Example 2 the 32-bit result is 4000000000 − 4294967296 = −294967296. That is negative, so it "wins" as the smallest gap, and the program prints a negative distance. In Java the rule is the same: `long gap = (long) a[i + 1] - a[i];`.

How would you notice this bug in your own testing? A distance can never be negative. If your program ever prints a negative `d`, or a `d` smaller than a gap you can see by hand, suspect overflow first. That is why Example 2 is in the samples: it makes the bug visible on the very first run.

> **Note:** "Each value fits in an `int`" does not mean "every result fits". A sum or difference of 2 values can be 2 times as big. Check the range of every **result**, not only of the input.

**Restarting the list.** When a gap is smaller than `best`, every pair collected so far is now wrong: it belongs to an older, bigger gap. So the list starts again with only the new pair. In C++ that is `pairs.assign(1, i)`; in Java the reference keeps an `int[]` and a `count`, and sets `count = 1`. When the gap equals `best`, we add the pair. When it is bigger, we do nothing.

We store only `i`, the index of the south tower, not the 2 positions. The north tower is always `a[i + 1]`, so 1 number is enough.

Notice what we did **not** need: a second sort. The brute force collects pairs in any order and must sort them at the end. It sorts tuples (south, north), and a tuple compares its 1st field and then its 2nd, so pairs go by their south tower. Our scan visits the pairs from south to north already, because the array is sorted. So the list is born in the right order, and no comparator for pairs is needed. A good first sort often saves a second one.

**Python and JavaScript.** Python's `sorted(...)` on integers is small to big, and Python integers never overflow, so `a[i + 1] - a[i]` is always exact. JavaScript needs `a.sort((x, y) => x - y)`, because the default sort compares text. Its numbers hold 4 · 10^9 exactly, so the gap is fine there too.

Let's check the plan on Example 1. Sorted: −10, −2, 3, 9, 14, 20. `best` starts at 8. i = 0: gap 8, equal, so `pairs = [0]`. i = 1: gap 5, smaller, so `best = 5` and `pairs = [1]`. i = 2: gap 6, bigger. i = 3: gap 5, equal, so `pairs = [1, 3]`. i = 4: gap 6, bigger. We print `5 2`, then `a[1] a[2]` = `-2 3` and `a[3] a[4]` = `9 14`. Correct.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Do we sort before looking at gaps?
- Is the comparator small to big, so gaps are positive and pairs come out in order?
- Is the gap a `long long` (C++) or `long` (Java), with the cast **before** the minus?
- When a smaller gap appears, do we throw away the old pairs?
- Is the count `c` printed on the first line, before the pairs?
- Is the output built in 1 string? With up to 4 · 10^4 pair lines, printing line by line is slow.

[[code-tabs]]

The C++ and Java code match line for line: read, sort, start `best` at the first gap, scan, print. Both readers handle the minus sign by hand. In C, `qsort` takes a compare function that returns `(x > y) - (x < y)`, and the gaps are `long long`, printed with `%lld`.

The output can be big. When the towers are evenly spaced, all 39999 neighbour pairs are closest pairs, and each line holds 2 numbers of up to 11 characters. That is close to 1 MB of text. So every reference collects the lines in 1 string (`string` in C++, `StringBuilder` in Java, a list joined once in Python) and writes it with 1 call. Printing 4 · 10^4 lines with `endl` or `println` would flush the output 4 · 10^4 times.

> **Note:** You can also start `best` at a huge value, like `LLONG_MAX` in C++ or `Long.MAX_VALUE` in Java, and let the first gap replace it. Both ways work. Starting at the first gap avoids a magic number, and n ≥ 2 makes sure that gap exists.

## Testing / Reflection

Let's run the code on Example 1. We watch the sort, the start value of `best`, and every gap as the scan walks south to north.

[[visual:gap-dry-run]]

The sort gives −10, −2, 3, 9, 14, 20, and `best` starts at 8. The first gap, 8, ties with it, so the list holds the pair at index 0. The next gap, 5, is a new record: `best` drops to 5 and the list restarts with index 1. Gap 6 changes nothing. Gap 5 ties, so index 3 joins the list. Gap 6 changes nothing. The answer is 5 with 2 pairs.

**Time complexity:** O(n log n) for the sort, about 6 · 10^5 comparisons for n = 4 · 10^4. The scan is O(n). Reading and printing are O(n).

**Space complexity:** O(n) for the positions, the list of pairs and the output.

Interesting observations:

- **Sorting turns "every pair" into "neighbours".** 8 · 10^8 pairs become 4 · 10^4 gaps, and the proof is 1 line: c − a = (c − b) + (b − a).
- **The comparator decides what the rest of the code can assume.** Small to big gives positive gaps and pairs in output order for free.
- **Ranges grow when you subtract.** Positions fit in 32 bits; their differences need 64.

How we tested it:

- The brute force, which checks every pair and sorts its list, checked every small test.
- Tests with 4 · 10^4 towers catch the solution that checks every pair.
- A test with 2 towers at −2 · 10^9 and 2 · 10^9, and tests with 2 groups at the 2 ends of the beach, catch a 32-bit gap.
- Tests where the closest towers are far apart in the input catch the version that never sorts.
- Evenly spaced towers make every pair a closest pair: the largest output.

Common mistakes:

- Not sorting, and measuring only input neighbours.
- Sorting, but still checking every pair.
- An `int` gap, or a cast after the subtraction.
- Forgetting to clear the list when a smaller gap shows up.
- Printing only 1 pair, or forgetting the count on the first line.

Related problems in this chapter: `kth-after-sort` (sort once, then read positions) and `min-max-pair-sum` (another problem where sorting tells you which pairs to form).

Interview follow-ups:

- **What if 2 towers may stand at the same place?** Then the smallest distance can be 0. Equal positions sit next to each other after sorting, so the scan still works, but now 3 towers at the same place make 3 pairs, not 2: (x, x) 3 times, and 2 of them are not neighbours. You would count each group of k equal positions as k · (k − 1) / 2 pairs.
- **What if you need the largest gap between neighbours instead?** The same scan with `>` instead of `<`. Note that the largest distance between **any** 2 towers is just `a[n − 1] − a[0]`, with no scan at all.
- **What if you must count pairs with distance at most D, not the smallest?** Sort, then use 2 pointers: for each tower, move a second pointer north while the distance stays at most D. That is O(n log n) for the sort and O(n) for the count.
- **What if the towers are points on a 2D field?** Sorting by x alone no longer puts the closest points side by side. The classic answer is a divide-and-conquer algorithm in O(n log n), which still starts by sorting.
- **What if the beach is a circle, like a running track of length L?** Then the last tower and the first one are also neighbours, across the start line, at distance L − (a[n − 1] − a[0]). Add that 1 extra gap to the scan; everything else stays the same.
- **What if towers are added one by one, and after each you need the smallest gap?** Keep the positions in an ordered set (`std::set`, Java `TreeSet`). A new tower only creates gaps with its 2 neighbours in the set, which you find in O(log n).

**Revision card:** sort small to big, scan the n − 1 neighbour gaps as `(long long)a[i + 1] - a[i]` (Java `(long)`), keep `best` and restart the list on a smaller gap; O(n log n). Never check all pairs, never skip the sort, never keep the gap in an `int`.

**After sorting, the closest pair is always 2 neighbours, so 1 scan of the gaps answers everything.**
