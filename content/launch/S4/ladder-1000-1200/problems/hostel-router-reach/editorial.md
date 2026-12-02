## Problem

**There are `n` rooms at positions `a[1..n]` and `m` routers at positions `b[1..m]` on 1 line, in no particular order. Every router gets the same range `r`. Print the smallest whole `r` such that every room is within `r` of at least 1 router.**

```
Input:
5 2
1 5 11 20 3
14 4

Output:
6
```

The routers stand at 4 and 14. The rooms at 1, 5, 11, 20 and 3 are 3, 1, 3, 6 and 1 metres from their nearest router. The room at 20 is the worst off: its nearest router is 6 metres away. So `r = 6` gives every room signal, and `r = 5` leaves room 20 without it.

## Understand The Problem

This is a ladder problem, so the statement does not say which tool to use. Let's turn the words into a formula first.

A room at `x` has signal when **some** router is at most `r` away. "Some router is close enough" is the same as "the **nearest** router is close enough". So room `x` needs

```
r >= dist(x) = min over all routers j of |x - b[j]|
```

And **every** room needs signal, so `r` must be at least `dist(x)` for every room at the same time. The smallest such `r` is

```
r = max over all rooms i of dist(a[i])
```

That is the whole problem in 1 line: **the largest, over the rooms, of the distance to the nearest router.** The "smallest r" in the statement sounds like a search over `r`, but once we write it as a formula, there is nothing to search: we just compute it.

The details that decide the output:

- **Rooms decide, routers do not.** A router far from every room is simply wasted; it does not raise `r`. Only rooms need signal.
- **The nearest router can be on either side.** A room at 10 with routers at 3 and 20 is served by the router at 3 (7 metres), not by 20 (10 metres).
- **Positions can be negative or repeat.** 2 rooms at 8 can share the router at 8, and then both have distance 0.
- **Neither list is sorted.** Sample 1 gives the routers as `14 4`.

The shape of the solution, before we know it:

```
read rooms and routers -> for each room: distance to the nearest router -> keep the largest -> print it
```

> **Note:** "The smallest `r` such that every item is OK" often turns into "the largest of the individual needs". When each item's need does not depend on the others, the answer is just the maximum of the needs. Check for that before you reach for a search on the answer.

### Questions about the input

- How many rooms and routers? **Each from 1 to 10^5.** So checking every router for every room is up to 10^10 pairs.
- How far apart can positions be? **From `-10^9` to `10^9`,** so a gap can be `2 · 10^9`. That is just below the largest 32-bit `int` (2147483647). It fits, but only just; many people use 64-bit anyway to be safe.
- Can a room sit on a router? **Yes,** and then its distance is 0.
- Are the lists sorted? **No.**

### Questions about the output

- What is printed? **1 integer, the smallest `r`.**
- Can it be 0? **Yes,** when every room sits on a router (Sample 2).
- Is it always a whole number? **Yes.** Every distance between 2 whole positions is a whole number, and `r` is the largest of them.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** rooms `1 5 11 20 3`, routers `14 4` → `6`.

**Why this example?** The routers are listed out of order, and the rooms use both sides: room 5 is served by the router before it (4), room 11 by the router after it (14), and room 20 lies beyond the last router.

**Example 2:** rooms `8 8 2`, routers `2 8` → `0`.

**Why this example?** Rooms sit on routers and 2 rooms share 1 router. The answer 0 is allowed, and a formula that does not start `r` at 0 might print something else.

**Example 3:** rooms `-1000000000 1000000000`, router `1000000000` → `2000000000`.

**Why this example?** It is the widest gap the limits allow, and the only router is after the room on the far left. It checks the case "no router before this room".

Let's start from index 0 on Example 1 and compute each room's nearest router by trying every router:

- Room 1: `|1 - 14| = 13`, `|1 - 4| = 3`. Nearest: 3.
- Room 5: `|5 - 14| = 9`, `|5 - 4| = 1`. Nearest: 1.
- Room 11: `|11 - 14| = 3`, `|11 - 4| = 7`. Nearest: 3.
- Room 20: `|20 - 14| = 6`, `|20 - 4| = 16`. Nearest: 6.
- Room 3: `|3 - 14| = 11`, `|3 - 4| = 1`. Nearest: 1.

The largest nearest distance is 6, from room 20. So `r = 6`.

Observations:

- **Each room's need is independent.** Room 20 needs 6 whatever the other rooms need.
- **Finding the nearest router is the only costly part.** Everything else is a running maximum.
- **If the routers were in order on the line, the nearest one to `x` would be 1 of 2 routers:** the first router at or after `x`, or the last router before `x`. Any router further left than the one just before `x` is even further from `x`; any router further right than the first one after `x` is also further.

That last observation is the key, so let's check it on room 11. Sorted routers: `4 14`. The first router at or after 11 is 14; the one just before is 4. The nearest is one of those 2: 14, at 3 metres. We never need to look at any other router.

The 2 candidates can shrink to 1 at the ends of the list. Room 1 is before every router, so there is no "router just before" it; its only candidate is 4. Room 20 is after every router, so there is no "router at or after" it; its only candidate is 14. These 2 rooms are exactly where careless code reads outside the array, so keep them in mind when you write the guards.

### Brute force

The plain way checks every pair:

```
r = 0
for each room x:
    best = infinity
    for each router y:
        best = min(best, |x - y|)
    r = max(r, best)
print r
```

This is clearly correct, and it is our `brute.py`. But it does `n · m` distance checks. With `n = m = 10^5` that is **10^10** checks. Even at 10^9 simple steps per second in C++, that is about 10 seconds against a limit of 1 second.

### Optimal

Sort the routers once. Then for each room `x`, find the first router at or after `x` with a binary search, and compare 2 candidates:

```
sort b
r = 0
for each room x:
    j = first index with b[j] >= x      (j = m if there is none)
    d = infinity
    if j < m: d = b[j] - x              // the router just after (or on) x
    if j > 0: d = min(d, x - b[j - 1])  // the router just before x
    r = max(r, d)
print r
```

Both differences are already non-negative: `b[j] >= x` and `b[j - 1] < x`. So there is no need for an absolute value.

The search is the S4 closed template. We keep an answer variable `j`, start it at `m` ("no router at or after `x`"), and narrow the range `lo..hi` while `lo <= hi`:

```
lo = 0, hi = m - 1, j = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if b[mid] >= x: j = mid, hi = mid - 1   // a candidate; look for an earlier one
    else: lo = mid + 1                       // too small; look right
```

When the loop ends, `j` is the first index with `b[j] >= x`, or `m` if every router is before `x`.

Let's walk Example 1 with sorted routers `b = [4, 14]`:

- Room 1: the search gives `j = 0` (4 is the first router at or after 1). No router before it. `d = 4 - 1 = 3`. `r = 3`.
- Room 5: `j = 1` (14). `d = min(14 - 5, 5 - 4) = min(9, 1) = 1`. `r = 3`.
- Room 11: `j = 1`. `d = min(14 - 11, 11 - 4) = min(3, 7) = 3`. `r = 3`.
- Room 20: no router at or after 20, so `j = 2 = m`. Only the router before: `d = 20 - 14 = 6`. `r = 6`.
- Room 3: `j = 0`. `d = 4 - 3 = 1`. `r = 6`.

We print 6, the same as by hand.

**Why is it correct?** For a room at `x`, every router at index `< j - 1` is at most `b[j - 1]`, so it is at least as far as `b[j - 1]`. Every router at index `> j` is at least `b[j]`, so it is at least as far as `b[j]`. So the nearest router is `b[j - 1]` or `b[j]`, whichever exists and is closer. The loop takes the largest of these nearest distances, which is the formula for `r`.

Now the tempting wrong turns.

The first is to look at only 1 side. The search hands us `b[j]`, the first router at or after the room, and it feels finished: "that is the router next to the room". **But this gives the wrong answer!** On Example 1, room 5 would get router 14 at 9 metres instead of router 4 at 1 metre. Room 1 would be fine, but room 20 has no `b[j]` at all. Even if you patch that case, a room just after a router is measured against the next router, which can be much further. The lesson: "first at or after" is half of "nearest"; the other half is the one just before.

The second is to forget the sort. The search only works on a sorted list; on `14 4` it finds 14 as the "first router at or after 1", because the check `b[mid] >= x` assumes that everything to the right of a "yes" is also a "yes". On an unsorted list that assumption is false, and the search returns a router that is neither the nearest nor even the first one in order. The lesson: a binary search needs its list in order, every time. Sort first, and sort the right list (the one you search in).

The third is to swap the roles: for every **router**, find the nearest **room**, and take the largest. It is the same code with the lists exchanged, so it looks symmetric. It is not. A router far from every room makes that number huge, but such a router changes nothing for the rooms. In a test with rooms at 0 and 1 and routers at 0, 1 and `10^9`, the correct answer is 0, and the swapped version prints `999999999`. Read again who needs what: the rooms need signal, so the rooms are the ones we loop over.

> **Note:** At the edges of a sorted list, the search can return `j = 0` (nothing before) or `j = m` (nothing after). Every access `b[j]` and `b[j - 1]` must be guarded by `j < m` and `j > 0`. Test 1 room before all routers and 1 room after all routers before you submit.

**C++: sort, then 1 closed search per room.**

```cpp
sort(b.begin(), b.end());
long long r = 0;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    int lo = 0, hi = m - 1, j = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (b[mid] >= x) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    long long d = LLONG_MAX;
    if (j < m) d = b[j] - x;
    if (j > 0) d = min(d, x - b[j - 1]);
    r = max(r, d);
}
cout << r << "\n";
```

`mid = lo + (hi - lo) / 2` never overflows, even on a big range; here the range is at most 10^5, but the habit is what we train.

**Java: the same, with the routers sorted as objects.**

```java
List<Long> list = new ArrayList<>(m);
for (int j = 0; j < m; j++) list.add(in.nextLong());
Collections.sort(list);
long[] b = new long[m];
for (int j = 0; j < m; j++) b[j] = list.get(j);
long r = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    int lo = 0, hi = m - 1, j = m;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (b[mid] >= x) { j = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    long d = Long.MAX_VALUE;
    if (j < m) d = b[j] - x;
    if (j > 0) d = Math.min(d, x - b[j - 1]);
    r = Math.max(r, d);
}
System.out.println(r);
```

We sort a `List<Long>` (a merge sort) and copy it into a `long[]`, because `Arrays.sort` on a primitive array is a quicksort that crafted tests can slow down to `n^2`. After the copy, all comparisons happen on primitive `long` values, never on `Long` objects with `==`.

## Writing The Solution

If the "2 candidates" idea is clear, the code is short. Sanity checks first:

- Are the **routers** sorted (the list we search in)?
- Does the search start with `j = m`, so that "no router at or after `x`" is possible?
- Are `b[j]` and `b[j - 1]` used only when `j < m` and `j > 0`?
- Does `r` start at 0 and take the **maximum** of the nearest distances?
- Do we loop over the **rooms**, not over the routers?

[[code-tabs]]

All 5 programs sort the routers and run the same closed search for every room. Python uses `//` for the middle index and a large number `2 * 10**9 + 1` as "no router yet". JavaScript sorts with `(x, y) => x - y` (the default sort compares text) and takes `Math.floor` for the middle. C sorts with `qsort` and a comparator that returns -1, 0 or 1 instead of a subtraction that could overflow.

## Testing / Reflection

Let's run the code on Sample 1 and watch the range grow.

[[visual:router-reach-dry-run]]

The rooms at 1, 5 and 11 need 3, 1 and 3 metres, so `r` is 3 after them. The room at 20 needs 6, because it lies beyond the last router, and `r` jumps to 6. The room at 3 needs only 1, so the answer stays 6.

**Time complexity:** O(m log m) to sort the routers, and O(n log m) for the searches, so O((n + m) log m) in total. With `n = m = 10^5` that is about 3.4 · 10^6 steps, against 10^10 for the brute force.

**Space complexity:** O(n + m) for the 2 lists.

Interesting observations:

- **"The smallest `r` that works for all" became "the largest single need".** No search over `r` was needed.
- **In a sorted list, the nearest value to `x` is a neighbour of `x`'s insertion point.** That turns a scan of `m` routers into 1 search and 2 comparisons.
- **The edges of the list are where bugs live.** `j = 0` and `j = m` each remove 1 candidate.
- **Only the rooms count.** A router no one needs never changes the answer.

How we tested it:

- The brute force, trying every router for every room, checked every small test.
- Tests with all routers at the left end make every room's nearest router the one before it; they catch "only `b[j]`".
- Tests where the routers are listed backwards catch a search on an unsorted list.
- A test with a router far from every room catches the swapped roles.
- Tests with rooms before all routers, after all routers, on routers, and exactly halfway between 2 routers.
- Tests with `n` or `m` equal to 1, and large tests up to `10^5` rooms and routers.

Common mistakes:

- Looking only at the first router at or after the room.
- Searching an unsorted list.
- Reading `b[j]` when `j = m` or `b[j - 1]` when `j = 0`: an out-of-range access, the binary search cousin of the stage's "off-by-one in a window".
- Looping over the routers instead of the rooms.
- Writing `mid = (lo + hi) / 2` out of habit; it is safe here, but on a range near 2 · 10^9 it overflows. The S4 template `lo + (hi - lo) / 2` is always safe.
- In Java, sorting a primitive array with `Arrays.sort` on a judge with anti-quicksort tests (one of the "10 common mistakes of this stage").

The search here is the "first index with `b[j] >= x`" boundary search from the S4 chapter **Binary search boundaries**, used together with a sort. Close cousins in S4 are `nearest-bus-stop`, which answers 1 nearest value per query, and `stall-spacing-for-cows`, which turns a "largest smallest gap" into a search on the answer.

Interview follow-ups:

- **What if the rooms are also sorted?** Then 2 pointers walk both lists together in O(n + m), with no search at all.
- **What if each router can have its own range, and you want the fewest routers to switch on?** That is an interval covering problem: sort by position and choose greedily.
- **What if the corridor is 2-dimensional (a floor plan) and distance is the usual straight-line distance?** The "neighbour of the insertion point" trick no longer works; you need a structure such as a k-d tree, or a search on `r` with a geometric check.
- **What if routers are added and removed while you answer?** Keep the routers in a balanced ordered set (`std::set` / `TreeSet`), and use its `lower_bound` / `ceiling` and the element before it.

**Revision card:** `r = max over rooms of (nearest router distance)`; sort the routers; for `x`, closed search for the first `b[j] >= x`; nearest is `b[j]` or `b[j - 1]`; guard `j = 0` and `j = m`; O((n + m) log m).

**When "the smallest value that works for everyone" splits into one need per item, take the largest need; and in a sorted list, the nearest value always sits right next to the insertion point.**
