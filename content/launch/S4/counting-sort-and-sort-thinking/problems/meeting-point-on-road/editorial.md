## Problem

**Given `n` positions on a straight lane, choose a meeting spot `p` that makes the total walk `|x[1] - p| + ... + |x[n] - p|` as small as possible. Print that total and the smallest spot that reaches it.**

```
Input:
5
9 2 14 5 3

Output:
18 5
```

Sorted, the riders stand at `2 3 5 9 14`. If they meet at 5, the walks are `3 + 2 + 0 + 4 + 9 = 18`. Meeting at 6 instead gives `4 + 3 + 1 + 3 + 8 = 19`, and meeting at 4 gives `2 + 1 + 1 + 5 + 10 = 19`. The middle rider's spot, 5, is the best.

## Understand The Problem

Let's not jump to code. Our first instinct for "a meeting point" is often "the centre", and that word hides two different ideas: the average and the middle. Let's pin down which one this problem needs.

We choose **one whole-number spot `p`**. Every rider walks straight to it. The cost is the **sum of the distances**, not the largest distance and not the squares of the distances. We want:

1. the **smallest possible total**, and
2. among the spots that give it, the **smallest spot**.

Now the details that decide the output:

- **Positions can be negative** (west of the clock tower), zero, or positive.
- **Several riders can share a position.** They count separately: 2 riders at -6 walk twice as much as 1 rider.
- **The spot does not have to be a rider's position** in the statement. Any whole number is allowed. We will see that a rider's position is always among the best spots anyway.
- **Ties go to the smallest spot.** With an even number of riders, a whole range of spots can be equally good, as Sample 2 shows.
- **We print 2 numbers:** the total, then the spot.

The shape of the solution, before we know it:

```
read n and the positions -> find the best spot p -> add up |x[i] - p| -> print total and p
```

> **Note:** "Centre" is ambiguous. For the sum of distances the answer is the **median**. For the sum of squared distances it is the **mean**. For the largest distance it is the **midpoint of the two ends**. Ask which cost is meant before you pick a formula.

### Questions about the input

- How many riders? **From 1 to 2 · 10^5.**
- How large is a position? **From -10^9 to 10^9.**
- Are the positions sorted? **No.**
- Can positions repeat? **Yes.**

### Questions about the output

- How large can the total be? **Up to `2 · 10^5 · 2 · 10^9 = 4 · 10^14`.** That needs **64 bits**: `long long` in C++, `long` in Java. Even 4 riders at ±10^9 make 4 · 10^9, more than an `int` holds.
- Can the spot be negative? **Yes**, as in Sample 3.
- Is the output unique? **Yes**, the smallest-spot rule fixes it.

Short questions, but each one changes the code: the 64-bit total, the tie rule, and the fact that positions are unsorted.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** positions `9 2 14 5 3` → `18 5`.

**Why this example?** It has an odd number of riders and a far-away rider at 14. The average is `33 / 5 = 6.6`, but the best spot is 5. It separates "average" from "middle" at once.

**Example 2:** positions `10 1 7 4` → `12 4`.

**Why this example?** It has an even number of riders. Every spot from 4 to 7 gives the total 12, so the tie rule matters: we print 4, the smaller of the 2 middle riders.

**Example 3:** positions `-6 8 -6` → `14 -6`.

**Why this example?** It has negative positions and a repeat. The best spot is where 2 riders already stand, so only 1 rider walks.

Let's hand run Example 1 from index 0. Sort first:

```
index:  0  1  2  3  4
x:      2  3  5  9 14
```

Now imagine standing at some spot and stepping 1 metre east. Every rider **west of you or at your spot** now walks 1 metre more. Every rider **east of you** walks 1 metre less. So the total changes by:

```
change = (riders at or west of p) - (riders east of p)
```

Let's step through Example 1:

- At `p = 2`: 1 rider at or west, 4 east. Stepping east changes the total by `1 - 4 = -3`. Good, keep going.
- At `p = 3`: 2 at or west, 3 east. Change `2 - 3 = -1`. Still good.
- At `p = 4`: 2 at or west (2 and 3), 3 east. Change `-1`. Keep going.
- At `p = 5`: 3 at or west, 2 east. Change `3 - 2 = +1`. Stepping east now makes it **worse**.

So the total falls until 5 and rises after 5. The best spot is 5, the rider at index 2, the middle of 5 riders.

Observations:

- **The total falls while more riders are east than west, and rises once more are west.** The turning point is the middle rider: the **median**.
- **Far-away riders do not pull the spot.** Moving the rider at 14 to 1000 changes the total, but not the best spot, because only the count of riders on each side matters.
- **For an even `n`, the total is flat between the 2 middle riders.** In Example 2, between 4 and 7 there are 2 riders on each side, so each step changes the total by `2 - 2 = 0`.
- **We need the riders in order** to know who is in the middle. That is the sort.

### Brute force

Try every rider's position as the spot, add up all the walks, and keep the best.

```
best = none
for each distinct position p:
    total = sum of |x[i] - p| over all i
    if best is none or total < best.total: best = (total, p)
print best.total, best.p
```

Why only riders' positions? Between 2 neighbouring riders the total changes by the same amount at every step, so it is a straight line there. A straight line is smallest at one of its ends, which are riders' positions. Outside all riders the total only grows. So the best total, and also the smallest spot that reaches it, is at a rider. If we go through the positions from small to large and replace only on a strictly smaller total, ties keep the smaller spot.

How slow is it? `n` candidate spots, each costing `n` additions: `n^2` steps. For `n = 2 · 10^5` that is `4 · 10^10`, far too slow. On small tests it is our checker, `brute.py`.

### Optimal

The stepping argument tells us the answer directly: **sort the positions and take the middle one.**

Which middle? With 0-based indices:

- **Odd `n`:** there is 1 middle rider, at index `(n - 1) / 2`. For `n = 5` that is index 2.
- **Even `n`:** there are 2 middle riders, at indices `n / 2 - 1` and `n / 2`. Every spot between them is equally good. The smallest is the **lower** one, at index `n / 2 - 1`, which equals `(n - 1) / 2` in integer division. For `n = 4`, `(4 - 1) / 2 = 1`.

So one formula covers both cases: **`p = x[(n - 1) / 2]`** after sorting. It is called the **lower median**.

Is `p` really the smallest best spot when `n` is even? Any spot below `x[n / 2 - 1]` has at most `n / 2 - 1` riders at or west of it and at least `n / 2 + 1` east, so stepping east still lowers the total. So no smaller spot can be best. And from `x[n / 2 - 1]` to `x[n / 2]` the total is flat, so `x[n / 2 - 1]` is best. Correct.

Then one pass adds up the walks:

```
sort x
p = x[(n - 1) / 2]
total = 0
for each v in x: total += |v - p|
print total, p
```

Let's walk Example 2. Sorted: `1 4 7 10`, `n = 4`, so `p = x[1] = 4`. Walks: `3 + 0 + 3 + 6 = 12`. Print `12 4`. Check the other middle rider: at 7 the walks are `6 + 3 + 0 + 3 = 12`, the same total, but 7 is larger, so 4 is right.

Example 3: sorted `-6 -6 8`, `p = x[1] = -6`. Walks: `0 + 0 + 14 = 14`. Print `14 -6`.

To see the flat stretch with your own eyes, here is the total for Example 2 at every spot from 1 to 10:

```
p:      1   2   3   4   5   6   7   8   9  10
total: 18  16  14  12  12  12  12  14  16  18
```

It falls by 2 per step up to 4, stays at 12 from 4 to 7, and rises by 2 per step after 7. The first spot of the flat stretch is 4, the lower middle rider.

There is a second way to see why the median wins, and it uses the pairing idea from earlier in this chapter: pair the westmost rider with the eastmost one, the second westmost with the second eastmost, and so on. For one pair at positions `a ≤ b`, any spot between them makes the 2 riders walk exactly `b - a` in total, and any spot outside makes them walk more. So the total can never be less than the sum of `b - a` over all pairs. A spot that lies inside **every** pair reaches that bound. The pairs are nested, the innermost pair is the 2 middle riders (or the single middle rider when `n` is odd, who walks 0), so every spot between the 2 middle riders is inside all pairs. That gives the same answer, and it even gives the total directly: `x[n - 1] - x[0] + x[n - 2] - x[1] + ...`.

**Why is it correct?** The total is smallest exactly at the spots where stepping in either direction does not help: at least half of the riders are at or west of the spot, and at least half are at or east of it. The sorted middle rider meets that condition, and the lower middle one is the smallest spot that does.

Now the tempting wrong turns.

The first wrong turn is the **average**. "Meet in the middle" sounds like "meet at the average position", and the average is easy to compute without sorting. On Example 1 the average is 6.6, rounded down to 6, and the total at 6 is 19. **But this gives the wrong answer!** The best is 18 at 5. The average minimises the sum of **squared** distances: there, a far rider pulls hard, because a distance of 9 costs 81. With plain distances, a far rider costs only what it walks, and the spot should follow the **count** of riders on each side, not their sizes. The lesson: match the formula to the cost.

The second wrong turn is **the upper median** `x[n / 2]`. For odd `n` it is the same as `x[(n - 1) / 2]`. For even `n` it is the upper middle rider. The total it gives is still the smallest, which makes the bug hard to notice. But the statement asks for the smallest spot, so Example 2 prints `12 7` instead of `12 4`. When a problem has a tie rule, check which of the equal answers your formula picks.

The third wrong turn is **skipping the sort**. `x[(n - 1) / 2]` of the input as it came is just some rider. On `10 1 9 2 5` it picks 9, while the real middle rider is 5.

The fourth is **overflow**. The positions fit in an `int`, but the total does not: 4 riders at ±10^9 already walk 4 · 10^9. In Java an `int` total wraps around silently.

**C++: sort, take the lower median, sum in `long long`.**

```cpp
vector<long long> x(n);
for (auto& v : x) cin >> v;
sort(x.begin(), x.end());
long long p = x[(n - 1) / 2];
long long total = 0;
for (long long v : x) total += llabs(v - p);
cout << total << " " << p << "\n";
```

`llabs` is the `long long` version of `abs`. With `long long` values, `abs` from `<cstdlib>` would also be overloaded correctly in C++, but `llabs` makes the type obvious.

**Java: the same with `long[]`.**

```java
long[] x = new long[n];
for (int i = 0; i < n; i++) x[i] = in.nextLong();
Arrays.sort(x);
long p = x[(n - 1) / 2];
long total = 0;
for (long v : x) total += Math.abs(v - p);
System.out.println(total + " " + p);
```

`v - p` can be as large as `2 · 10^9`, which does not fit in an `int` either, so the values themselves are kept in a `long[]`.

## Writing The Solution

If the median argument is clear, the code is short. Sanity checks first:

- Do we sort before picking the middle?
- Is the index `(n - 1) / 2`, the lower middle, not `n / 2`?
- Is the total 64-bit, and is `v - p` computed in 64 bits?
- With `n = 1`, does it print `0` and the only position?
- Is the output the total first, then the spot?

[[code-tabs]]

All 5 programs sort, take the lower median and add the distances in 1 pass. C++, Java and C use 64-bit integers. JavaScript sorts a `Float64Array` (a plain array's `sort()` would compare the numbers as text, so `10` would come before `9`), and totals up to `4 · 10^14` are exact in a JavaScript number.

## Testing / Reflection

Let's run the code on Example 1 and watch the walks add up.

[[visual:huddle-median-dry-run]]

After sorting, the middle rider at index 2 stands at 5. The walks are 3, 2, 0, 4 and 9, and the total ends at 18.

**Time complexity:** O(n log n) for the sort, plus O(n) for the sum. For `n = 2 · 10^5` that is about `3.6 · 10^6` comparisons, against `4 · 10^10` steps for the brute force.

**Space complexity:** O(n) for the positions.

Could we skip the full sort? Yes: we only need the element at index `(n - 1) / 2`, and `nth_element` in C++ (quickselect) finds it in O(n) on average. The sum does not need sorted order. That is a nice follow-up, and quickselect has its own chapter later in the course.

Interesting observations:

- **The sum of distances is minimised by the median.** Each step east changes the total by "riders west" minus "riders east".
- **Only counts matter, not distances.** Moving a far rider even farther changes the total but never the best spot.
- **For an even count the minimum is a flat stretch** between the 2 middle values, so a tie rule picks one end.
- **The mean is the answer to a different question**: the sum of squared distances.

How we tested it:

- The brute force, which tries every rider's position, checked every small test.
- Tests with even `n` and a wide gap between the 2 middle riders catch the upper median.
- Tests with a few far riders on one side catch the average.
- Unsorted tests whose input middle is not the real middle catch a missing sort.
- Tests with riders at ±10^9 make totals far above `2^31 - 1`, which catches an `int` total.
- Tests with `n = 2 · 10^5`, repeats and negative positions check speed and the sign handling.

Common mistakes:

- Using the average instead of the median.
- Using `x[n / 2]` and printing the larger tie spot.
- Taking the middle of the unsorted input.
- Keeping the total in an `int`.
- Sorting a JavaScript array without a numeric compare.
- Forgetting that the spot can be negative, for example by reading positions with a parser that only accepts digits.

Related problems in this chapter: `widest-gap-between-posts` (neighbours in sorted order), `equal-weight-cart-pairs` (the two ends of the sorted order), and `gaps-in-ticket-series` (walking a sorted list).

Interview follow-ups:

- **What if each position has a number of people, a weight?** Then the answer is the **weighted median**: the first position where the running count of people reaches half of all people.
- **What if the riders live on a grid and walk in city blocks?** The x and y distances add up separately, so take the median of the x values and the median of the y values independently.
- **What if the meeting spot must be one of a few fixed stalls?** Sort the stalls too; the total is smallest at the stall nearest to the median (one of the 2 stalls around it).
- **Can you find the median in O(n)?** Yes, with quickselect (`nth_element`), on average.

**Revision card:** sort; `p = x[(n - 1) / 2]` (lower median, smallest best spot); total = sum of `|x[i] - p|` in 64-bit; O(n log n), or O(n) with quickselect.

**For the smallest total distance, follow the count of people on each side, not their distances: sort and meet at the middle.**
