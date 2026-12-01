## Problem

**Given the positions of `n` poles on a straight road (from -10^9 to 10^9, in any order, repeats allowed), print the largest distance between 2 poles that are neighbours along the road, or 0 if there is only 1 pole.**

```
Input:
6
40 5 25 90 60 30

Output:
30
```

Along the road the poles stand at 5, 25, 30, 40, 60 and 90. The wires between neighbours are 20, 5, 10, 20 and 30 metres long. The longest is 30, from the pole at 60 to the pole at 90.

## Understand The Problem

Let's not jump to code. The key word is **neighbours**, so let's be sure what it means.

2 poles are neighbours along the road if **no other pole stands strictly between them**. A wire hangs only between neighbours. So the pole at 5 and the pole at 30 are not neighbours in the example, because the pole at 25 stands between them. The wire from 5 goes to 25, and from 25 to 30.

The list in the input is in the order the poles were **put up**, not their order along the road. In the example the list starts `40 5`, but these 2 are 35 metres apart with 2 poles between them. Being next to each other in the list means nothing about the road.

Now the details that decide the output:

- **Positions can be negative.** West of the chowk is negative. The distance between `a` and `b` along the road is `b - a` when `a ≤ b`.
- **2 poles can stand at the same place.** They are neighbours with a distance of 0. That never makes the answer larger, but it must not break anything.
- **With 1 pole there is no wire.** The answer is 0.
- **We print 1 number:** the largest distance.

The shape of the solution, before we know it:

```
read positions -> find all pairs of neighbouring poles -> print the largest distance (0 if none)
```

### Questions about the input

- How many poles? **From 1 to 2 · 10^5.**
- What can a position be? **From -10^9 to 10^9.** Too wide for a count array with 1 box per position.
- Can positions repeat? **Yes.**
- Is the input sorted? **No.**

### Questions about the output

- How big can the answer be? **Up to 10^9 - (-10^9) = 2 · 10^9.** The largest signed 32-bit integer is 2^31 - 1 = 2147483647, about 2.1 · 10^9. So the answer **just fits** in an `int`. Our code still uses `long long` / `long`, because one small change to the limits (say positions up to 1.5 · 10^9) would break `int`, and the safe type costs nothing here.
- Is there always an answer? **Yes.** With 1 pole it is 0.
- Can several outputs be right? **No.** Only 1 number is printed.

> **Note:** When the answer is a difference of 2 inputs, compute its largest value from the limits: here `max - min = 2 · 10^9`. Then compare it with 2^31 - 1, about 2.1 · 10^9. Being close to the limit is a warning sign; it takes very little to go over.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** poles `40 5 25 90 60 30` → `30`.

**Why this example?** The list is shuffled, so neighbours in the list are not neighbours on the road. And the longest wire is the **last** one along the road, from 60 to 90, which catches a loop that stops 1 step too early.

**Example 2:** 1 pole at `123` → `0`.

**Why this example?** There is no pair at all. A program that starts its answer from "the first wire" has no first wire to look at, and may crash.

**Example 3:** poles `12 12 7 12 7` → `5`.

**Why this example?** Positions repeat. Along the road we have 7, 7, 12, 12, 12. 4 wires: 0, 5, 0, 0. Only one of them is a real distance, 5. It checks that repeats are handled without a special case.

Let's solve Example 1 by hand, the way a lineman with the list would. A list in the order the poles were put up is useless for this question. So he first writes the poles in the order he meets them walking east along the road, which means **sorting** the positions:

```
index:    0   1   2   3   4   5
position: 5  25  30  40  60  90
```

Now neighbours along the road are neighbours in this list. Walk from index 0:

- index 0 to 1: 25 - 5 = 20. Longest so far: 20.
- index 1 to 2: 30 - 25 = 5.
- index 2 to 3: 40 - 30 = 10.
- index 3 to 4: 60 - 40 = 20. Not longer than 20.
- index 4 to 5: 90 - 60 = 30. Longest so far: 30.

The answer is 30. 6 poles gave 5 wires: in general **`n` poles give `n - 1` wires**.

Observations:

- **After sorting, the neighbours of `p[i]` are `p[i - 1]` and `p[i + 1]`.** Nothing can stand between 2 sorted neighbours.
- **So every wire is `p[i] - p[i - 1]` for some `i` from 1 to `n - 1`,** and there are exactly `n - 1` of them.
- **After sorting, `p[i] - p[i - 1] ≥ 0`.** No `abs` is needed.
- **Repeats give a wire of 0,** which never beats the answer, so they need no special case.
- **The answer starts at 0,** which is already right when there are no wires.

What about the counting idea from the first problem of this chapter? With marks from 0 to 100 we made 101 boxes and read them in order. Here a box per position would need 2 · 10^9 + 1 boxes, from -10^9 to 10^9. That is about 8 GB as `int`, and even as single bits it is 250 MB, more than the memory limit. And most boxes would be empty: 2 · 10^5 poles over 2 · 10^9 metres is 1 pole every 10 km on average. Counting needs a **small range**, and this range is huge. So here we sort. Later in this chapter, `widest-gap-bucket-method` shows that a coarser kind of box, a bucket that covers many metres, does work for this exact question.

### Brute force

Can we answer without sorting? Yes, straight from the definition: for every pole, find the nearest pole east of it (the smallest position that is larger), and measure the distance. Those 2 are neighbours, because the nearest one leaves no room for another pole between them.

```
best = 0
for each position v:
    next = the smallest position w with w > v (if any)
    if next exists: best = max(best, next - v)
print best
```

Poles at the same place need care: they are neighbours at distance 0, which never changes `best`, so it is enough to look at the **different** positions and the next **larger** one. This is our `brute.py`, and it checks every small test.

How slow is it? For each of up to `n` positions it scans all positions to find the next larger one. That is `n · n` steps. For `n = 2 · 10^5` that is **4 · 10^10 steps**, about 40 seconds in C++, and the limit is 1 second.

Look at what the brute force keeps searching for: "the next larger position". Sorting answers that question for every pole at once: in a sorted list, the next larger position is simply the next element.

### Optimal

1. Sort the positions.
2. Start `best = 0`.
3. For `i` from 1 to `n - 1`: `best = max(best, p[i] - p[i - 1])`.
4. Print `best`.

Let's walk Example 3 with it, from index 0. Sorted, the poles are `7 7 12 12 12`.

- `i = 1`: `7 - 7 = 0`. `best` stays 0.
- `i = 2`: `12 - 7 = 5`. `best = 5`.
- `i = 3`: `12 - 12 = 0`.
- `i = 4`: `12 - 12 = 0`.

The answer is 5. The repeats gave wires of 0 and did no harm. And Example 2: with `n = 1`, the loop from 1 to 0 does not run at all, `best` stays 0, and we print 0.

**Why is it correct?** After sorting, for each `i ≥ 1` no position lies strictly between `p[i - 1]` and `p[i]`, so they are neighbours and `p[i] - p[i - 1]` is a real wire. Conversely, every pair of neighbours along the road appears next to each other in the sorted list (if anything stood between them in the list, it would stand between them on the road). So the loop measures exactly all wires, and `best` ends as the longest. Poles at the same place are neighbours at distance 0, which the loop also measures, and 0 never beats `best`.

Now the tempting wrong turns.

The first is to skip the sort and measure `abs(p[i] - p[i - 1])` in the input order. It feels like "neighbours", and `abs` even handles the order inside each pair. On Example 1 the input `40 5 25 90 60 30` gives 35, 20, 65, 30 and 30, so it prints 65. **But this gives the wrong answer!** 25 and 90 are next to each other in the list, but on the road the poles at 30, 40 and 60 stand between them, so no wire goes from 25 to 90. The lesson: neighbours in a list mean nothing until the list is sorted by the thing you measure.

The second wrong turn is the loop bound. After sorting, a loop like `for (i = 1; i < n - 1; i++)` looks harmless, but it never measures the last wire, `p[n - 1] - p[n - 2]`. On Example 1 that wire, from 60 to 90, is the answer, so it prints 20. With `n` poles there are `n - 1` wires, and `i` must reach `n - 1`.

The third wrong turn is the start value. It is tempting to begin with the first wire: `best = p[1] - p[0]`, then loop from `i = 2`. That works for 2 or more poles. On Example 2 there is only 1 pole, `p[1]` does not exist, and Java throws an `ArrayIndexOutOfBoundsException` (C++ silently reads garbage). Starting from 0 is correct for every `n`, because every wire is at least 0. Here 0 is a safe start, unlike in problems with negative values, because a distance can never be negative.

> **Note:** For a "largest difference between neighbours" loop, check 3 things on tiny inputs: `n = 1` (no pairs, answer 0), `n = 2` (exactly 1 pair, the loop must run once), and a case where the answer is the **last** pair. They catch the 3 most common bugs.

**C++: sort, then 1 walk over neighbours.**

```cpp
vector<long long> p(n);
for (int i = 0; i < n; i++) cin >> p[i];
sort(p.begin(), p.end());
long long best = 0;
for (int i = 1; i < n; i++) {
    long long gap = p[i] - p[i - 1];
    if (gap > best) best = gap;
}
cout << best << "\n";
```

**Java: the same on a `long[]`.**

```java
long[] p = new long[n];
for (int i = 0; i < n; i++) p[i] = in.nextLong();
Arrays.sort(p);
long best = 0;
for (int i = 1; i < n; i++) {
    long gap = p[i] - p[i - 1];
    if (gap > best) best = gap;
}
System.out.println(best);
```

`Arrays.sort` on a `long[]` sorts numbers directly. If you use `int[]`, the subtraction still fits here, as computed above, but only just.

## Writing The Solution

Sanity checks before the code:

- Do you sort before looking at neighbours?
- Does the loop run for `i` from 1 up to and including `n - 1`?
- Does `best` start at 0, so `n = 1` prints 0 without touching `p[1]`?
- Is the difference taken as `p[i] - p[i - 1]`, which is never negative after sorting?
- Is the type wide enough for 2 · 10^9?

[[code-tabs]]

All 5 programs sort and take the largest difference between neighbours, starting from 0. C sorts `long long` values with `qsort` and a comparison that returns `(a > b) - (a < b)`; returning `a - b` would overflow for values this far apart. JavaScript stores the positions in a `Float64Array`, whose `sort` compares numbers; every position and every gap is an integer far below 2^53, so the doubles are exact.

## Testing / Reflection

Let's run the code on Example 1 and watch each wire being measured.

[[visual:post-gaps-dry-run]]

After sorting, the 5 wires are 20, 5, 10, 20 and 30. The best changes only twice: to 20 at the first wire, and to 30 at the last one. The second 20 does not change it, because it is not longer.

**Time complexity:** O(n log n) for the sort, plus O(n) for the walk. For `n = 2 · 10^5` that is about 3.6 · 10^6 comparisons, against 4 · 10^10 steps for the brute force.

**Space complexity:** O(n) for the positions.

A quick sanity check you can do by hand on any answer: the wires along the road add up to the total length of the line of poles, `p[n - 1] - p[0]`. In Example 1 the wires are 20 + 5 + 10 + 20 + 30 = 85, and 90 - 5 = 85. So the longest wire is at least the average, `85 / 5 = 17`, and at most the total, 85. Our 30 is between them. If your program ever prints something above `max - min`, or below `(max - min) / (n - 1)`, it has a bug. That lower bound is the seed of the bucket method.

Interesting observations:

- **Sorting turns "neighbours on the road" into "neighbours in the array".** That is the whole trick.
- **`n` items have `n - 1` neighbour pairs.** Loop bounds follow from that.
- **0 is a safe start for a largest distance.** Distances are never negative, and 0 is the answer when there is no pair.
- **2 · 10^9 is just inside `int`.** Close calls deserve a wider type.
- **A count array does not fit here,** because the positions span 2 · 10^9 + 1 values. But the bucket idea from the lesson does, and it even beats sorting; see the follow-ups.

How we tested it:

- The brute force over different positions checked every small test.
- Shuffled inputs, and inputs where poles far apart in the list are close on the road, catch the missing sort.
- Inputs where the widest gap is the last one after sorting catch a loop that stops at `n - 2`.
- Inputs with 1 pole catch a start value of `p[1] - p[0]`.
- Inputs with all poles at 1 place, or few places, check repeats and the answer 0.
- The gap from -10^9 to 10^9 checks the largest answer, 2000000000.
- 2 · 10^5 poles check the speed of the sort.

Common mistakes:

- Measuring neighbours in the input order.
- Missing the last pair of the sorted list.
- Starting from `p[1] - p[0]` and crashing on `n = 1`.
- Keeping the answer in a type too small for 2 · 10^9 when the limits are a little wider.
- Sorting numbers as text in JavaScript.

Related problems in this chapter: `gaps-in-ticket-series` (the same walk over sorted neighbours, but printing the numbers in each gap), `widest-gap-bucket-method` (this exact question solved in O(n) without sorting), and `exam-marks-counting-sort` (when the values are small enough to count instead of sort).

Interview follow-ups:

- **Can you do it in O(n), without sorting?** Yes, with the **pigeonhole bucket** idea. Split the range from `min` to `max` into `n - 1` equal buckets. There are `n - 2` poles strictly inside, so at least one bucket is empty, and the widest gap is at least the bucket width. So no wire inside one bucket can be the answer; only the jump from the largest pole of one non-empty bucket to the smallest pole of the next non-empty bucket can be. Keep only the min and max of each bucket. That is `widest-gap-bucket-method`.
- **What if you want the shortest wire instead?** The same walk with `min`. Repeats then give 0.
- **What if the road is a circle, like a ring road?** Add 1 more wire, from the last pole back around to the first: `L - p[n - 1] + p[0]` for a ring of length `L`.
- **What if poles keep being added and you must report the widest gap after each one?** Keep the positions in a balanced tree (`set` in C++, `TreeSet` in Java) and the gaps in a multiset. A new pole splits 1 gap into 2.
- **What if you must also print which 2 poles the longest wire connects?** Remember `p[i - 1]` and `p[i]` whenever `best` changes.

**Revision card:** sort; `best = 0`; for `i = 1 .. n - 1`, `best = max(best, p[i] - p[i - 1])`; no `abs` needed; `n = 1` gives 0; 2 · 10^9 is just inside `int`; O(n log n), or O(n) with buckets.

**"Neighbours" is a sorted-order word: sort by the thing you measure, and every neighbour question becomes 1 walk over the array.**
