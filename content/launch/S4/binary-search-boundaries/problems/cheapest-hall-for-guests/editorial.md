## Problem

**There are `n` halls, each with a capacity `c[i]` and a rent `r[i]`, in no order. For each of `q` families with `g` guests, print the smallest rent among the halls with `c[i] ≥ g`, or -1 if no hall is big enough.**

```
Input:
5 4
300 90000
150 40000
500 120000
200 65000
450 70000
250 180 600 100

Output:
70000
65000
-1
40000
```

For 250 guests, the halls of 300, 450 and 500 seats are big enough. Their rents are 90000, 70000 and 120000, so the answer is 70000: the 450 hall is bigger than the 300 hall **and** cheaper. For 180 guests the 200 hall joins them, and at 65000 it is the cheapest. No hall seats 600 guests, so that family gets -1. For 100 guests every hall fits, and the 150 hall at 40000 wins.

The first line of that answer is the whole problem in small: the smallest hall that fits is not always the cheapest hall that fits. If it were, this would be a plain "first true" search. It is not, so we need 1 more idea next to the search.

## Understand The Problem

Break the statement into parts:

- **Each hall is a pair:** a capacity and a rent. The 2 numbers belong together. If you sort 1 of them, the other must move with it.
- **The list is in no order.** Not by capacity, not by rent. Binary search needs an order, so we will have to make one.
- **"Big enough" means `c[i] ≥ g`.** A hall that seats exactly `g` guests is big enough. This decides `>=` against `>` in the code.
- **Among the big enough halls, we want the smallest rent.** Not the smallest hall, not the first one in the list.
- **No big enough hall means -1.** This happens exactly when `g` is more than the largest capacity.
- **The families do not change the list.** Every question is asked about the same `n` halls.

Sample 1 sorted by capacity:

| place | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| capacity | 150 | 200 | 300 | 450 | 500 |
| rent | 40000 | 65000 | 90000 | 70000 | 120000 |

Look at the rent row: 40000, 65000, 90000, 70000, 120000. It goes up and then down and then up. **Rent does not follow capacity.** That one row explains why the problem is harder than it looks.

> **Note:** Once the halls are sorted by capacity, the halls that fit `g` guests are always a **suffix** of the list: some place `p` and everything after it. A hall after place `p` is at least as big as the hall at place `p`, so if that one fits, so do all the later ones. This turns "the halls that fit" from a scattered set into 1 starting place.

The shape of the solution:

```
read the halls -> sort by capacity -> prepare the cheapest rent of every suffix -> for each g: find where the suffix starts, look up its cheapest rent
```

### Questions about the input

- How many halls? **From 1 to 10^5.**
- How many families? **From 1 to 10^5.** So `n · q` can be `10^10`: checking every hall for every family is too slow.
- How big are the numbers? **Capacities, rents and guest counts are up to 10^9.** They fit in a 32-bit `int` (the limit is 2147483647). We never add 2 of them, so nothing overflows. The search uses `mid = lo + (hi - lo) / 2` by habit.
- Can 2 halls have the same capacity? **Yes,** and then both must be considered. Sorting keeps them next to each other.
- Can a hall be bigger and cheaper than another? **Yes.** That is the whole point.

### Questions about the output

- How many lines? **1 per family, `q` lines.**
- What can be printed? **A rent from the list, or -1.** Never a capacity.
- Does it matter which hall gives the smallest rent? **No.** Only the rent is printed, so ties between halls do not matter.

## Coming Up With The Solution

Let's answer some families by hand.

**Example 1:** Sample 1 and `g = 250` → `70000`.

**Why this example?** The smallest hall that fits (300 seats, 90000) is not the cheapest one that fits (450 seats, 70000). A solution that takes "the first hall that fits" prints 90000 here.

**Example 2:** Sample 2, halls `(100, 5000)`, `(100, 3000)`, `(80, 1000)` and `g = 100` → `3000`.

**Why this example?** 2 halls seat exactly 100. Both fit, because the rule is "at least `g`". A solution that asks for capacity strictly more than `g` finds no hall at all and prints -1. It also has 2 halls with the same capacity, and the answer must look at both of them.

**Example 3:** Sample 2 and `g = 80` → `1000`.

**Why this example?** Every hall fits. The answer is the cheapest rent in the whole list. It checks that the search can land on the very first hall in capacity order, place 1.

**Example 4:** Sample 1 and `g = 600` → `-1`.

**Why this example?** No hall fits. The search finds nothing, and the code must turn "nothing" into -1 instead of reading a hall that does not exist.

Let's work Example 1 by hand, starting from hall 1 in the input order:

- hall 1: 300 seats ≥ 250, fits, rent 90000. Best so far 90000.
- hall 2: 150 seats < 250, too small.
- hall 3: 500 seats, fits, rent 120000. Best stays 90000.
- hall 4: 200 seats, too small.
- hall 5: 450 seats, fits, rent 70000. Best becomes 70000.

The answer is 70000. We had to look at every hall, because in the input order a small hall can come after a big one, and a cheap one can come last.

Observations:

- **In the input order nothing can be skipped.** Any hall could be the one that fits and is cheapest.
- **After sorting by capacity, the halls that fit are a suffix.** For `g = 250` they are places 3, 4 and 5.
- **So each question is "the smallest rent of a suffix".** Only the starting place depends on `g`.
- **There are only `n` different suffixes.** We can compute the smallest rent of every suffix once, before the questions, and reuse it.

**A wrong turn first.** After sorting by capacity, the first hall that fits looks like the natural answer: binary search for the first capacity `≥ g` and print that hall's rent. On Example 1 that is the 300 hall, rent 90000. **But this gives the wrong answer!** The 450 hall is bigger and cheaper. Sorting by capacity orders the halls by size, not by price. **Lesson: binary search finds a boundary in the order you sorted by. If the question asks about a different value, you still need a way to answer it over everything on the right side of the boundary.**

**A second wrong turn.** Someone writes the search with `cap[mid] > g`. On Example 2 with `g = 100`, no hall seats more than 100, so the search finds nothing and prints -1. **But this gives the wrong answer!** 2 halls seat exactly 100, and 100 guests fit in them. **Lesson: translate the words of the statement into the comparison once, slowly. "At least `g`" is `>=`.**

**A third wrong turn.** Someone writes a perfect search and a perfect suffix minimum, and forgets to sort. On Sample 1 in the input order the capacities are 300, 150, 500, 200, 450. For `g = 250` the predicate "capacity `≥ 250`" reads true, false, true, false, true: it flips 4 times, and a binary search over it can stop at any of the true places. **Lesson: a binary search is only as good as the order under it. Check that the predicate flips once on the array you actually search.**

### Brute force

The plain way follows the definition:

```
for each family g:
    best = -1
    for each hall (c, r):
        if c >= g and (best == -1 or r < best): best = r
    print best
```

It is clearly correct: it looks at every hall and keeps the cheapest one that fits. It also handles -1 for free, since `best` stays -1 when nothing fits.

How slow is it? `n` checks per family. With `n = q = 10^5` that is `10^10` checks. In our largest tests (5.5 · 10^4 halls and 7.5 · 10^4 families) it is about `4.1 · 10^9` checks, and the C++ version runs for more than 10 seconds against a 1 second limit, because the "is this hall big enough?" branch is hard for the processor to guess on random data.

Where is the waste? 2 places. Every family checks every hall for "big enough", but after sorting, those halls are 1 suffix whose start a binary search can find. And every family recomputes the minimum of a suffix, but there are only `n` suffixes, and their minimums can be computed once from the back.

### Optimal

**Step 1: sort the halls by capacity,** keeping each rent with its hall. Call the sorted capacities `cap[0..n-1]` and the rents in the same order `rent[0..n-1]`.

**Step 2: the cheapest rent of every suffix.** Let `suf[i]` be the smallest of `rent[i], rent[i + 1], ..., rent[n - 1]`. Fill it from the back:

```
suf[n - 1] = rent[n - 1]
for i = n - 2 down to 0:
    suf[i] = min(rent[i], suf[i + 1])
```

The suffix that starts at `i` is hall `i` plus the suffix that starts at `i + 1`, so its minimum is the smaller of `rent[i]` and `suf[i + 1]`.

**Step 3: for each family, the start of its suffix.** That is the first index with `cap[i] >= g`, a first true. With the closed template: if `cap[mid] >= g`, then `mid` fits, and a smaller fitting hall may be to its left, so save `mid` and go left. Otherwise go right.

```
lo = 0, hi = n - 1, idx = -1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if cap[mid] >= g: idx = mid, hi = mid - 1
    else: lo = mid + 1
```

**Step 4: the answer** is `suf[idx]`, or -1 when `idx = -1`.

Let's walk Sample 1. After sorting:

| i | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| cap[i] | 150 | 200 | 300 | 450 | 500 |
| rent[i] | 40000 | 65000 | 90000 | 70000 | 120000 |
| suf[i] | 40000 | 65000 | 70000 | 70000 | 120000 |

`suf` is filled from the right: `suf[4] = 120000`, `suf[3] = min(70000, 120000) = 70000`, `suf[2] = min(90000, 70000) = 70000`, `suf[1] = min(65000, 70000) = 65000`, `suf[0] = min(40000, 65000) = 40000`.

Now `g = 250`:

- `lo = 0`, `hi = 4`, `mid = 2`. `cap[2] = 300 >= 250`: true. Save `idx = 2`, `hi = 1`.
- `lo = 0`, `hi = 1`, `mid = 0`. `cap[0] = 150 >= 250`: false. `lo = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`. `cap[1] = 200 >= 250`: false. `lo = 2`.
- `lo = 2 > hi = 1`: stop. `idx = 2`.

The answer is `suf[2] = 70000`. The suffix minimum "saw" the 450 hall at place 4 even though the search stopped at place 3.

`g = 180`: `mid = 2` true (`idx = 2`, `hi = 1`), `mid = 0` false (`lo = 1`), `mid = 1` true (`idx = 1`, `hi = 0`), stop. Answer `suf[1] = 65000`.

`g = 600`: `mid = 2` false, `mid = 3` false, `mid = 4` false (500 < 600), stop with `idx = -1`. Answer -1.

`g = 100`: `mid = 2` true, `mid = 0` true (`idx = 0`, `hi = -1`), stop. Answer `suf[0] = 40000`.

Notice that `suf` never goes down when you move to the right: `suf[i] ≤ suf[i + 1]` always, because the suffix at `i` contains the suffix at `i + 1`. So the more guests, the later the start, and the answer can only stay the same or rise. That matches common sense: a bigger family has fewer halls to choose from.

**What about halls with the same capacity?** Sorting puts them next to each other. The first true lands on the first of them, so the suffix contains all of them, and `suf` takes the cheapest. On Sample 2, sorted as `(80, 1000)`, `(100, 3000)`, `(100, 5000)`, the family of 100 gets `idx = 1` and `suf[1] = min(3000, 5000) = 3000`. Sorting the pairs also sorts equal capacities by rent, but nothing depends on that.

**Another way to see `suf`: throw away the halls that can never win.** A hall is useless if some other hall is at least as big and costs no more: every family that fits in the useless hall also fits in the other one, and pays no more there. On Sample 1, the 300 hall (90000) is useless, because the 450 hall is bigger and costs 70000. Remove it, and the rest read 150 (40000), 200 (65000), 450 (70000), 500 (120000): now the rents rise with the capacity, and for those halls "the first hall that fits" really is the cheapest. Our `suf` array is the same idea without removing anything. `suf[2] = 70000` says "from place 3 on, the best you can do is the 450 hall", which is exactly what the useless 300 hall hands over to its bigger, cheaper neighbour. Both views give the same answers; `suf` is just shorter to write.

**C++.**

```cpp
sort(halls.begin(), halls.end());   // pairs (capacity, rent)
for (int i = 0; i < n; i++) {
    cap[i] = halls[i].first;
    rent[i] = halls[i].second;
}
for (int i = n - 1; i >= 0; i--) {
    suf[i] = (i == n - 1) ? rent[i] : std::min(rent[i], suf[i + 1]);
}
// for each family g:
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (cap[mid] >= g) {
        idx = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int ans = (idx >= 0) ? suf[idx] : -1;
```

**Java.**

```java
long[] halls = new long[n];   // capacity * 2^31 + rent
for (int i = 0; i < n; i++) {
    long c = in.nextInt(), r = in.nextInt();
    halls[i] = (c << 31) | r;
}
Arrays.sort(halls);
for (int i = 0; i < n; i++) {
    cap[i] = (int) (halls[i] >> 31);
    rent[i] = (int) (halls[i] & ((1L << 31) - 1));
}
for (int i = n - 1; i >= 0; i--) {
    suf[i] = (i == n - 1) ? rent[i] : Math.min(rent[i], suf[i + 1]);
}
// for each family g:
int lo = 0, hi = n - 1, idx = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (cap[mid] >= g) {
        idx = mid;
        hi = mid - 1;
    } else {
        lo = mid + 1;
    }
}
int ans = (idx >= 0) ? suf[idx] : -1;
```

The Java version packs each hall into 1 `long`: the capacity in the high bits and the rent in the low 31 bits. A rent is below 2^31, so the 2 parts never mix, and sorting the `long` values sorts the halls by capacity first. This avoids sorting an array of objects with a comparator, which is slower in Java and easy to get wrong. An `int[][]` with `Arrays.sort(halls, (x, y) -> Integer.compare(x[0], y[0]))` also works and is fast enough here.

**Why is it correct?** After sorting, `cap` is non-decreasing, so "`cap[i] >= g`" is false on a prefix and true on the rest: it flips once, and the first-true search returns the first index of the true part, or -1 when it is empty. The true part is exactly the set of halls that fit. `suf[idx]` is, by its definition, the smallest rent over exactly that set. When the set is empty, no hall fits and -1 is right. The search itself is correct by the template's invariant: everything left of `lo` is known to be too small, everything right of `hi` is known to fit, and `idx` is the leftmost fitting index seen so far.

> **Note:** In C++ the search can be a library call: after sorting `cap`, `lower_bound(cap.begin(), cap.end(), g) - cap.begin()` is the first index with `cap[i] >= g`, and it equals `n` when there is none. `partition_point` with the predicate `cap[i] < g` gives the same place. Python's `bisect_left(cap, g)` does it too. The suffix minimum has no library shortcut; it is the part of the solution you must think of yourself.

**Complexity boxes.** The brute force is O(n · q). Sorting costs O(n log n) once, the suffix minimum O(n) once, and each question O(log n). Could we skip the sort? Without an order, a question could not rule out any hall, so some preparation that orders the halls is needed. Could the questions be O(1)? If capacities were small, say up to 10^6, we could fill `best[g]` for every `g` directly. With capacities up to 10^9 that table is too big, and O(log n) is the right target.

## Writing The Solution

Sanity checks first:

- Are the halls sorted by capacity, with each rent still attached to its own hall?
- Is `suf` filled from the back, with `suf[n - 1] = rent[n - 1]`?
- Does the search use `cap[mid] >= g`, with `>=`?
- After a true, does it save `mid` and go left (`hi = mid - 1`)?
- Is `idx = -1` turned into the output -1, and is `suf[idx]` read only when `idx >= 0`?
- Is the output collected in 1 string and printed once?

**About the input size.** The largest tests have about 5.5 · 10^4 halls and 7.5 · 10^4 families, close to 900 KB of input; the stated limits allow 10^5 of each. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both print the whole output in 1 go.

**Test it against the brute force.** Make random hall lists with capacities and rents from 1 to 20, so that equal capacities, equal rents and "bigger but cheaper" halls are common, and guest counts from 1 to 22, so that some families get -1. Compare with the "look at every hall" brute force. Small ranges matter here: with values up to 10^9, an exact match between a guest count and a capacity almost never happens by chance, and the `>` bug would pass.

**What the bugs print on the samples.** The samples were chosen so that every wrong turn fails on them. Taking the rent of the first hall that fits prints `90000 65000 -1 40000` on Sample 1: the first line should be 70000. Using `>` prints `-1 3000 3000` on Sample 2: the family of 100 finds no hall, and the family of 80 misses the 80 hall. Forgetting to sort prints `40000 40000 -1 40000` on Sample 1: the search on the input order stops at index 0, and the suffix minimum from there also covers the 150 hall at 40000, which is far too small for 250 guests. If your output looks like 1 of these, you know which line to look at.

[[code-tabs]]

The C++ and Java code match step by step: read and sort the halls, fill `suf` from the back, then for each family run 1 first-true search and print `suf[idx]` or -1. The Python version sorts a list of tuples, which sorts by capacity first. The C version sorts an array of structs with `qsort`, and the JavaScript version sorts arrays of 2 numbers with a comparator on the capacity.

## Testing / Reflection

Let's run the code on Sample 1. First we watch `suf` being filled from the biggest hall back to the smallest, then each family's search.

[[visual:cheapest-hall-dry-run]]

`suf` becomes 120000, 70000, 70000, 65000, 40000 from the back. The families of 250, 180, 600 and 100 guests start at places 3, 2, none and 1, and get 70000, 65000, -1 and 40000.

**Time complexity:** O(n log n) for the sort, O(n) for the suffix minimum, and O(log n) per family, so O((n + q) · log n) in all. For `n = q = 10^5` that is about `3.4 · 10^6` steps, against up to `10^10` for the brute force.

**Space complexity:** O(n) for the sorted halls and `suf`.

Interesting observations:

- **Sort by the key of the condition, not by the key of the answer.** The condition is about capacity, so we sort by capacity. The answer is about rent, so we prepare rent over the suffixes.
- **"All items with key ≥ g" is a suffix after sorting.** Any question of that form becomes "find the start, then look up the suffix".
- **A suffix minimum is a prefix minimum read backwards.** Same 1-line loop, filled from the other end.
- **The answer only rises as `g` rises.** `suf` is non-decreasing, which you can use as a sanity check on your own output.
- **Only some halls can ever be an answer.** A hall that is smaller and costlier than another hall never wins. If you remove those, the remaining halls have rents that rise with capacity, and the first hall that fits is then the cheapest. That is another way to solve it, and `suf` is the same idea without the removal.

How we tested it:

- The brute force checked every small test.
- Halls where bigger means cheaper catch "take the rent of the first hall that fits".
- A cheap hall that seats exactly `g`, with all other halls costly, catches `>` instead of `>=`.
- Halls in random input order catch a search run before sorting.
- Many halls with the same capacity check that the first true lands on the first of them.
- Families bigger than every hall check -1; families smaller than every hall check place 1.
- Capacities and rents near 10^9 check the ends of the range.
- 5.5 · 10^4 halls and 7.5 · 10^4 families make the "look at every hall" solution far too slow.

Common mistakes:

- Printing the rent of the first hall that fits instead of the cheapest hall that fits.
- Using `>` instead of `>=` for "at least `g` guests".
- Running the binary search on the halls in input order.
- Sorting the capacities and the rents as 2 separate arrays, which breaks the pairs.
- Building `suf` from the front, which gives the cheapest of the **smaller** halls.
- Reading `suf[idx]` with `idx = -1`.

Related problems in this chapter: `first-tall-enough-pole` (a first true on a prefix maximum, the mirror of this suffix minimum), `last-affordable-day` (a single boundary search on a sorted list) and `admission-cutoff-ties` (2 boundary searches on a list sorted the other way).

Interview follow-ups:

- **What if a family also has a budget and wants the biggest hall within it?** Sort by rent, build a prefix maximum of capacities, and do a last true on "rent `≤` budget".
- **What if all the questions are known in advance?** Sort the families by `g` from large to small, and add halls in order of capacity from large to small while keeping a running minimum. Each family reads the running minimum when its turn comes. The total is the same O((n + q) log), with no binary search at all.
- **What if halls are added during the season?** A fixed `suf` no longer works. Keep the halls in a structure ordered by capacity that can answer "minimum rent among capacities `≥ g`", such as a segment tree over the compressed capacities.
- **What if the family wants the 3 cheapest halls that fit?** Each suffix then needs its 3 smallest rents. Keep a small sorted list of size 3 per suffix instead of 1 number.
- **What if a hall also has a minimum number of guests it accepts?** Then the fitting halls are no longer 1 suffix, because each hall now has a range of `g`. It becomes an interval problem: sweep over `g` with the halls as events.

**Revision card:** sort by capacity; `suf[i] = min(rent[i], suf[i + 1])` from the back; `idx` = first true of `cap[i] >= g` (save `mid`, go left; default -1); answer `suf[idx]` or -1; O((n + q) log n); never print the rent of the first hall that fits, never use `>`, never search before sorting.

**When a question says "the best value among all items past a threshold", sort by the threshold key, prepare the best value of every suffix, and let binary search find where the suffix starts.**
