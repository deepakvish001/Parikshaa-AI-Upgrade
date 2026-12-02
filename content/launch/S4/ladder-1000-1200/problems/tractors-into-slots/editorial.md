## Problem

**`n` tractors stand at positions `x[1..n]` on a road (positions can be negative or repeat). The slots 1, 2, ..., `n` must get exactly 1 tractor each, and driving from `p` to `s` costs `|p - s|` metres. Print the smallest total distance.**

```
Input:
6
4 -2 9 4 1 6

Output:
9
```

Written in increasing order, the positions are `-2 1 4 4 6 9`. Send the first to slot 1, the second to slot 2, and so on. The costs are `3, 1, 1, 0, 1, 3`, and the total is 9. No other plan is shorter.

## Understand The Problem

This is a ladder problem: the statement does not name a method. So we read it as a puzzle first. What exactly are we choosing?

We are choosing **which tractor goes to which slot**. That is a matching: every tractor gets 1 slot, every slot gets 1 tractor. Once the matching is fixed, the cost is simple: add `|x - s|` over all pairs. There is no order of driving, no traffic, no time. Tractors can pass each other freely, so the only thing that matters is the matching.

How many matchings are there? The first tractor can take any of `n` slots, the second any of the `n - 1` left, and so on: `n!` matchings. For `n = 20` that is already more than 2 · 10^18. We will need a reason to pick 1 matching without trying them all.

The details that decide the output:

- **Positions can be negative or 0.** A tractor behind the gate drives forward to its slot. `|p - s|` handles both directions.
- **Positions can repeat.** 2 tractors at the same spot still need 2 different slots.
- **The slots are 1 to `n`, not 0 to `n - 1`.** This matters for the code.
- **The answer can be huge.** Up to about `2 · 10^5 · (10^9 + 2 · 10^5)`, around `2 · 10^14`. It needs a 64-bit type.

The shape of the solution, before we know it:

```
read n, x -> choose the matching tractor -> slot -> add |x - slot| over all pairs -> print the total
```

> **Note:** When a problem asks you to pair 2 lists (people with seats, jobs with machines, tractors with slots) at the smallest total cost, first ask: "If 2 pairs cross, does uncrossing them help?" If yes, the answer is to sort both lists and pair them in order.

### Questions about the input

- How many tractors? **From 1 to `2 · 10^5`.** So `O(n log n)` is fine and `O(n^2)` is not.
- How far can a tractor stand? **From `-10^9` to `10^9`.** It fits in an `int`, but the distances will be added.
- Can positions repeat? **Yes.**
- Are the positions given in order? **No.** Sample 1 starts `4 -2 9`, which is not sorted.

### Questions about the output

- What is printed? **1 integer, the smallest total.**
- Can it be 0? **Yes,** when the tractors already stand on the slots 1 to `n`, 1 each, in any input order (Sample 2).
- Is the answer unique? **Yes.** Several matchings may tie, but we only print the total.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** positions `4 -2 9 4 1 6` → `9`.

**Why this example?** It has a negative position, a repeat (2 tractors at 4) and an input that is not sorted. It is small enough to check by hand, and it needs every idea of the problem.

**Example 2:** positions `3 1 2` → `0`.

**Why this example?** The tractors already stand on the 3 slots, only listed out of order. A solution that sends "the first tractor of the input to slot 1" makes them all drive: `2 + 1 + 1 = 4`. The true answer is 0.

**Example 3:** positions `1000000000 -1000000000 1000000000` → `2999999996`.

**Why this example?** The total does not fit in a 32-bit `int` (its limit is 2147483647). It checks the type of the total.

Let's start from index 0 with only 2 tractors to see the main idea. Say the tractors stand at `p < q` and the slots are `s < t`. There are only 2 matchings:

- **In order:** `p → s` and `q → t`. Cost `|p - s| + |q - t|`.
- **Crossed:** `p → t` and `q → s`. The tractor that stood behind ends up in front. Cost `|p - t| + |q - s|`.

Try numbers. `p = 1, q = 5, s = 2, t = 3`. In order: `1 + 2 = 3`. Crossed: `2 + 3 = 5`. In order wins. Try `p = 10, q = 20, s = 1, t = 2`. In order: `9 + 18 = 27`. Crossed: `8 + 19 = 27`. A tie. Try any numbers you like: the crossed version is **never strictly better**.

Why? Picture the road. When 2 paths cross, both tractors drive over the stretch between them in some way; un-crossing the paths makes them share the road without one overtaking the other, and that never adds distance. A cleaner way to say it is a small case check. Every one of the 6 orders of `p < q` and `s < t` on the line gives `|p - s| + |q - t| ≤ |p - t| + |q - s|`. For example, if all of `p, q` are left of `s, t`, both plans cost `(s + t) - (p + q)`, a tie. If `p ≤ s ≤ q ≤ t`, the plan in order costs `(s - p) + (t - q)` and the crossed one costs `(t - p) + (q - s)`, which is larger by `2(q - s) ≥ 0`. The other cases work the same way.

This gives us the whole solution through an **exchange argument**:

1. Take the best matching.
2. If 2 of its pairs cross, swap their slots. The cost does not grow, so the matching is still the best.
3. Repeat until nothing crosses.

A matching where nothing crosses is exactly "the smallest position gets slot 1, the next gets slot 2, ..., the largest gets slot `n`". So that matching is optimal.

Observations:

- **The answer is `sum of |sorted x[i] - i|` for `i = 1..n`.**
- **Only the order of positions matters for the matching,** not the input order.
- **Ties between equal positions do not matter.** 2 tractors at 4 can take slots 3 and 4 in either order; the cost is the same.
- **The total is a sum of up to `2 · 10^5` distances of up to about `10^9`,** so it needs 64 bits.

### Brute force

The plain way tries every matching.

```
best = infinity
for every order (s[1], ..., s[n]) of the slots 1..n:
    cost = |x[1] - s[1]| + ... + |x[n] - s[n]|
    best = min(best, cost)
print best
```

This is clearly correct, and it is our `brute.py`. But it does `n!` orders with `n` additions each. For `n = 8` that is 40320 orders, fine. For `n = 12` it is about 479 million orders: too slow even in C++. For `n = 2 · 10^5` it is not even a number we can write. The brute force is only a checker for tiny tests.

A smarter brute force exists too: the minimum-cost matching can be found by a general assignment algorithm in `O(n^3)`. For `n = 2 · 10^5` that is 8 · 10^15 steps. Still far too slow. We need the structure of this problem, the line and the absolute values, not a general tool.

### Optimal

From the exchange argument:

```
sort x
total = 0
for i = 1 to n:
    total = total + |x[i] - i|
print total
```

On Example 1, sorted `x` is `-2 1 4 4 6 9`:

- slot 1: `|-2 - 1| = 3`, total 3.
- slot 2: `|1 - 2| = 1`, total 4.
- slot 3: `|4 - 3| = 1`, total 5.
- slot 4: `|4 - 4| = 0`, total 5.
- slot 5: `|6 - 5| = 1`, total 6.
- slot 6: `|9 - 6| = 3`, total 9.

We print 9. On Example 2, sorted `x` is `1 2 3`, every distance is 0, total 0.

On Example 3, sorted `x` is `-1000000000 1000000000 1000000000`. The tractor behind the gate drives `1000000001` metres to slot 1. The 2 tractors at `10^9` drive `999999998` and `999999997` metres to slots 2 and 3. The total is `2999999996`. Each single distance fits in an `int`; only the sum does not. That is the usual shape of an overflow bug: every piece looks safe, and the total is not.

Here is one more way to feel that the sorted plan is right. Look at slot 1. Some tractor must drive there. If it is not the tractor that stands furthest back, then the furthest-back tractor goes to some slot `t > 1`, and the tractor that took slot 1 stands at least as far forward. These 2 paths cross or touch. Swapping them never costs more, by the 2-tractor check. So we may give slot 1 to the furthest-back tractor, remove both, and repeat the same reasoning for slot 2 with the remaining tractors. This "fix the first choice, then solve the rest" view is how many greedy proofs are written.

It also helps to compare this problem with a cousin. If all `n` tractors had to meet at **1** point, the best point would be the median position, because moving the point towards the side with more tractors always shortens the total. Here every tractor has its **own** target, so there is no single point to choose; the targets are fixed, and only the matching is free. Both problems sort first, but for different reasons.

**Why is it correct?** The exchange argument shows that some optimal matching has no crossing. There is only 1 matching without crossings (up to swapping tractors at the same position, which costs the same). Our loop computes exactly that matching's cost, so it is the optimum.

Now the tempting wrong turns.

The first is to skip the sort. The input already lists the tractors as 1, 2, ..., `n`, so sending tractor `i` to slot `i` looks natural. On Example 1 that costs `|4 - 1| + |-2 - 2| + |9 - 3| + |4 - 4| + |1 - 5| + |6 - 6| = 3 + 4 + 6 + 0 + 4 + 0 = 17`. **But this gives the wrong answer!** The paths cross (the tractor at 9 goes to slot 3, the one at 1 goes to slot 5), and crossing costs extra. The lesson: the numbering in the input is not the order on the road.

The second is the slot number. In 0-based code the loop index runs `0, 1, ..., n - 1`, and it is easy to write `|x[i] - i|`. That aims at slots 0 to `n - 1`. On Example 2 it gives `|1 - 0| + |2 - 1| + |3 - 2| = 3` instead of 0. The fix is `|x[i] - (i + 1)|`. When an index and a value share a variable, check them on the smallest case: the first tractor must go to slot 1.

The third is the type of the total. Example 3 needs 2999999996, and Java's `int` wraps that around to a negative number without any error. C++ `int` overflow is even undefined behaviour. Declare the total as `long long` / `long` **before** the first addition. Also take the absolute value in 64 bits: in C++ use `llabs` (or `std::abs` on a `long long`), not the C `abs`, which takes an `int`.

> **Note:** A sum of up to `2 · 10^5` values of up to `10^9` can reach about `2 · 10^14`. Any time you add many large values, write the estimate "count × largest value" next to your variable, and pick its type from that number.

**C++: sort, then match in order with a 64-bit total.**

```cpp
sort(x.begin(), x.end());
long long total = 0;
for (int i = 0; i < n; i++) {
    long long slot = i + 1;
    total += llabs(x[i] - slot);
}
cout << total << "\n";
```

`x` is a `vector<long long>`, so `x[i] - slot` is computed in 64 bits and `llabs` keeps it there.

**Java: the same, sorted as objects.**

```java
List<Long> list = new ArrayList<>(n);
for (int i = 0; i < n; i++) list.add(in.nextLong());
Collections.sort(list);
long total = 0;
for (int i = 0; i < n; i++) {
    long slot = i + 1;
    total += Math.abs(list.get(i) - slot);
}
System.out.println(total);
```

Why a `List<Long>` instead of `Arrays.sort` on a `long[]`? On primitive arrays, `Arrays.sort` is a dual-pivot quicksort. It is fast on normal data, but a test made on purpose can push it to about `n^2` steps. On a judge where other people can add such tests, sort objects (a merge sort, always `O(n log n)`), or shuffle the array before sorting. Our reference copies the sorted list into a `long[] x` so that the loop works on primitives.

## Writing The Solution

If the exchange argument is clear, the code is 5 lines. Sanity checks first:

- Are the positions **sorted** before matching?
- Is the slot of index `i` (0-based) equal to `i + 1`?
- Are the total and the difference both 64-bit?
- Is the absolute value taken on 64-bit numbers (`llabs` in C++, `Math.abs(long)` in Java)?
- Does the sort compare numbers, not text (JavaScript)?

[[code-tabs]]

All 5 programs sort the positions, send the `i`-th smallest to slot `i`, and add the distances in 64 bits. JavaScript numbers are exact up to 2^53, about 9 · 10^15, and our total is at most about 2 · 10^14, so a plain number is safe; the sort uses `(a, b) => a - b`, since the default sort would order `-2, 1, 10, 9` as text. C sorts with `qsort` and a comparator that returns -1, 0 or 1, because returning `p - q` for 2 large values could overflow.

## Testing / Reflection

Let's run the code on Example 1 and watch the total grow.

[[visual:tractor-slots-dry-run]]

After sorting, each position meets its slot in order: `-2 → 1`, `1 → 2`, `4 → 3`, `4 → 4`, `6 → 5`, `9 → 6`. The running total is 3, 4, 5, 5, 6 and finally 9.

**Time complexity:** O(n log n) for the sort and O(n) for the sum. For `n = 2 · 10^5` that is about 4 · 10^6 steps. The brute force needs `n!` orders.

**Space complexity:** O(n) for the positions.

Interesting observations:

- **Uncrossing never hurts on a line.** That 1 fact turns `n!` choices into 1.
- **Sorting is the whole algorithm.** After it, the matching is fixed, and the rest is a sum.
- **Repeated positions are harmless.** Any order among equal positions gives the same cost.
- **The input order is noise.** Sample 2 proves it: the same 3 tractors listed differently cost 0.

How we tested it:

- The brute force, trying every matching, checked every test with `n ≤ 8`.
- Tests where the tractors are a shuffled `1..n` must give 0; they catch the missing sort.
- Tests with positions listed backwards make the unsorted plan as bad as possible.
- Tests near `±10^9` with `n` up to `6 · 10^4` push the total past 2^31 and catch an `int` total.
- Small tests where slot 1 matters (all tractors at 0, or 1 tractor at 1) catch slots numbered from 0.

Common mistakes:

- Matching in input order without sorting.
- Using the 0-based index as the slot. This is the stage's "off-by-one" family: an index and a value that differ by 1.
- Keeping the total in an `int`: the stage's overflow mistake. The value fits per tractor, but the sum does not.
- In C++, calling `abs` on a 64-bit difference through a header that only has the `int` version.
- In Java, `Arrays.sort` on a primitive array against anti-quicksort tests (one of the "10 common mistakes of this stage").
- In JavaScript, `sort()` without a comparator.

The tool here was taught in the S4 chapter **Greedy basics** (the exchange argument: "swap 2 crossed choices and show it does not get worse"), and it uses the sort-first habit of **Counting sort and sort thinking**. A close cousin in that chapter is `meeting-point-on-road`, where many people meet at 1 point instead of filling `n` slots.

Interview follow-ups:

- **What if the slots are at any given positions `s[1..n]`, not 1 to `n`?** The same argument works: sort both lists and pair them in order.
- **What if there are more slots than tractors, `m > n`?** Then it is no longer "pair in order": you must also choose which `n` slots to use. That needs dynamic programming over both sorted lists, `O(n · m)`.
- **What if driving forward and backward cost differently?** The uncrossing argument still holds for a cost that depends only on the signed distance and is convex; check the 2-pair case again before you trust it.
- **What if the road is a circle?** Then "in order" has `n` possible rotations; sort, then try each rotation, or find the best rotation with a smarter sum.

**Revision card:** Sort the positions; the `i`-th smallest goes to slot `i`; answer `sum |x[i] - i|` (1-based) in 64 bits; exchange argument: uncrossing 2 pairs never costs more; O(n log n).

**When 2 lists on a line must be paired at the smallest total distance, uncrossing never hurts: sort, pair in order, and add the gaps in a 64-bit total.**
