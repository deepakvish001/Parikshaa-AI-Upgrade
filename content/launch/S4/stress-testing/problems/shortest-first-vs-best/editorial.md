## Problem

**Given `n` half-open time slots `[l, r)`, print 2 numbers: how many slots the rule "shortest first" books (look at the slots from shortest to longest, ties by smaller `l`, and book each one that overlaps nothing booked so far), and the largest number of slots that can be booked without overlaps. Then print YES if they are equal, else NO.**

```
Input:
4
1 4
3 5
5 8
7 9

Output:
2 2
YES
```

Shortest first books `[3, 5)` and `[7, 9)`, the 2 slots of length 2. Then `[1, 4)` overlaps `[3, 5)` and `[5, 8)` overlaps `[7, 9)`, so both are turned down. No choice can book 3 slots here, so the rule did as well as possible: YES.

This problem is about a habit more than a formula. Shortest first **sounds** right: a short gig leaves the most time for the others. Many people would submit it as the answer to "book as many gigs as possible". It even gives the right count on all 3 samples. The task makes you compute both the rule and the truth, and in the editorial we use the same idea as a stress test: **run a plausible greedy against a brute on random small inputs before you believe it.**

How is this different from the intervals chapter of S5? There the task is to schedule or merge intervals well. Here the task is to **check a rule**: we simulate a specific greedy exactly, compute the true optimum, and compare them on the input.

## Understand The Problem

Let's not jump to code. First, what does a slot mean? `[l, r)` uses the minutes `t` with `l ≤ t < r`. So `[1, 4)` uses minutes 1, 2 and 3, and its length is `4 - 1 = 3`. The end `r` is not used.

**When do 2 slots overlap?** When they share a minute. For `[a, b)` and `[c, d)` that is exactly when `max(a, c) < min(b, d)`: the later start comes before the earlier end. Some cases:

- `[1, 4)` and `[3, 5)`: `max(1, 3) = 3 < min(4, 5) = 4`. They share minute 3: overlap.
- `[3, 5)` and `[5, 8)`: `max = 5`, `min = 5`, and `5 < 5` is false. They **touch** but do not overlap. The band can finish at minute 5 and start the next gig at minute 5.
- `[0, 10)` and `[2, 3)`: `max = 2 < min = 3`. One inside the other: overlap.

**What exactly is shortest first?** Sort the requests by length, and requests of the same length by `l`. Go through them in that order. Book a request if it overlaps none of the requests booked so far, else turn it down. That is all. The rule never goes back and never undoes a booking.

**What is "best"?** The largest number of requests you can book, choosing freely, such that no 2 booked requests overlap.

The shape of the solution, before we know it:

```
read the n slots -> simulate shortest first -> compute the true maximum -> print both and YES or NO
```

### Questions about the input

- How many requests? **From 1 to 4 · 10^4.**
- How big are the times? **`0 ≤ l < r ≤ 10^9`,** so every slot has a length of at least 1.
- Can 2 requests be the same slot? **Yes.** Only 1 copy can be booked, because the copies overlap.
- Are the requests sorted? **No,** they come in any order.

### Questions about the output

- What is printed? **2 numbers on line 1, then YES or NO on line 2.**
- Can `g` be larger than `best`? **No.** The rule books a valid set of slots, and `best` is the largest valid set. So `g ≤ best` always, and NO means `g < best`.
- What sizes? Both counts are at most `n`, so `int` is enough. The times fit in `int` too, but we read them into 64-bit variables anyway, so that a difference or a sum of times can never overflow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few inputs by hand.

**Example 1:** `[0, 5)`, `[4, 6)`, `[5, 10)` → `1 2`, NO.

**Why this example?** It is the smallest input where shortest first loses. `[4, 6)` is the shortest (length 2), so the rule books it first. But it overlaps both long slots: `[0, 5)` shares minute 4, and `[5, 10)` shares minute 5. So the rule books only 1. The best plan books `[0, 5)` and `[5, 10)`, which touch: 2.

**Example 2:** `[1, 3)`, `[3, 5)`, `[5, 7)`, `[7, 9)` → `4 4`, YES.

**Why this example?** A chain of touching slots. All 4 can be booked, because touching is not overlapping. A program that treats the slots as closed, `[l, r]`, books only every second one and prints `2 2`.

**Example 3:** `[0, 100)`, `[10, 20)`, `[30, 40)`, `[50, 60)` → `3 3`, YES.

**Why this example?** 1 long slot over 3 short ones. Shortest first books the 3 short ones and turns down the long one, which is right here. But a "maximum" computed by taking slots in order of their **start** takes `[0, 100)` first and is then blocked: it says 1.

**Example 4:** `[0, 3)`, `[2, 6)` → `1 1`, YES.

**Why this example?** The rule books `[0, 3)`, the shorter one. Then `[2, 6)` starts at 2, **inside** the booked slot. A check that only looks at booked slots starting at or after `l = 2` sees nothing and books it too, which is wrong.

Let's run shortest first by hand on Sample 1, from the start. The lengths are: `[1, 4)` 3, `[3, 5)` 2, `[5, 8)` 3, `[7, 9)` 2. Sorted by (length, `l`): `[3, 5)`, `[7, 9)`, `[1, 4)`, `[5, 8)`.

- `[3, 5)`: nothing is booked. Book it. `g = 1`.
- `[7, 9)`: does it overlap `[3, 5)`? `max(7, 3) = 7 < min(9, 5) = 5`? No. Book it. `g = 2`.
- `[1, 4)`: overlaps `[3, 5)` (minute 3). Turn it down.
- `[5, 8)`: overlaps `[7, 9)` (minute 7). Turn it down.

So `g = 2`. And the best is 2, since `[1, 4)` and `[3, 5)` overlap and `[5, 8)` and `[7, 9)` overlap, so any valid set has at most 1 slot from each pair.

Observations:

- **Shortest first is not always best.** Example 1 shows it: a short slot can sit across 2 long ones and block both.
- **But it is never more than the best.** It books a valid set, so `g ≤ best`.
- **Touching slots are compatible.** Every comparison must be strict in the right place: overlap is `max(l) < min(r)`.
- **Order matters.** A greedy by start fails on Example 3, a greedy by length fails on Example 1. The greedy by **end** time is the one that is always right, as we will prove.

**A wrong turn first.** "Shortest first leaves the most time free, so it must give the most gigs." Let's write that and print `g` as both numbers. On all 3 samples it prints the correct `2 2`, `1 1` and `2 2`. **But this gives the wrong answer!** On Example 1 it prints `1 1` and YES, while the truth is `1 2` and NO. A short slot is not the same as a slot that blocks little: what matters is **where it ends**. **Lesson: a greedy that sounds right is a guess. Before you trust it, test it against a brute on small inputs.**

### Brute force

The brute force does both jobs in the plainest way:

```
shortest first, literally:
    repeat: among the requests that are not booked and overlap nothing booked,
            pick the shortest (ties: smaller l); stop if there is none; book it
best, by trying everything:
    for every subset of the requests: if no 2 of them overlap, best = max(best, its size)
```

The first part is the rule in its own words. The second part tries all `2^n` subsets. Both are clearly correct. But the time complexity is `O(2^n · n^2)`: for `n = 20` that is about `4 · 10^8` steps, and for `n = 4 · 10^4` the number of subsets has more than 12000 digits. It is useless as a solution, and perfect as a referee for tests with `n ≤ 10`.

### Optimal

We need 2 fast pieces.

**Piece 1: the true maximum, by end time.** Sort the slots by `r`. Keep `last`, the end of the last slot taken, starting at 0. For each slot in order: if `l ≥ last`, take it and set `last = r`.

Why is it right? Look at the slot that ends first, call it `F`. Take any best plan, and look at its slot that ends first, call it `X`. `F` ends no later than `X`. Replace `X` by `F` in the plan. Does anything break? Every other slot of the plan starts at or after the end of `X` (they do not overlap `X`, and they end later than `X`, so they start at or after its end), so they also start at or after the end of `F`, which is earlier. So the plan stays valid and has the same size. **So there is a best plan that takes `F`.** Remove `F` and every slot that overlaps it, and repeat the same argument on what is left. That is exactly what the loop does. This is the exchange argument, and it is the reason the greedy by end time is the textbook answer.

Note the strict and non-strict signs. A slot is compatible with the last one when `l ≥ last`, not `l > last`, because touching is allowed.

**Piece 2: shortest first, fast.** The rule says: go through the slots in order of (length, `l`) and book each one that overlaps nothing booked. A plain list of booked slots makes each check O(n), so O(n^2) in all, about `1.6 · 10^9` steps for `4 · 10^4` slots. Too slow.

The booked slots never overlap each other. So if we sort them by start, they are also sorted by end. Now take a new slot `[l, r)`. Which booked slots could overlap it? Only those that start before `r` (a slot that starts at `r` or later cannot share a minute with `[l, r)`). Among those, the one with the **largest start** also has the largest end. If even that one ends at or before `l`, all the others do too, and the new slot is free. If it ends after `l`, it overlaps.

So 1 lookup is enough: **the booked slot with the largest start below `r`**. Keep the booked slots in an ordered map from start to end:

- C++: `auto it = taken.lower_bound(r);` gives the first booked start `≥ r`. If `it` is not `begin()`, then `prev(it)` is the booked slot with the largest start below `r`. The slot is free if there is none, or if `prev(it)->second ≤ l`.
- Java: `taken.lowerEntry(r)` gives exactly the entry with the largest key below `r`, or `null`.

2 booked slots never share a start (they would overlap), so the start works as a key. Each lookup and each insert is O(log n).

Why is the scan in sorted order the same as the rule? The rule looks at the requests in a fixed order and only ever adds bookings. A request turned down stays turned down, because the set of booked slots only grows. So 1 pass in (length, `l`) order does exactly what the rule says.

Let's run Piece 1 on Example 1: sorted by `r` it is `[0, 5)`, `[4, 6)`, `[5, 10)`. `[0, 5)`: `0 ≥ 0`, take it, `last = 5`. `[4, 6)`: `4 ≥ 5`? No. `[5, 10)`: `5 ≥ 5`, take it. `best = 2`. And Piece 2 books only `[4, 6)`, so the output is `1 2` and NO.

### How a stress test finds it

The tempting programs here are each 1 small change away from the right one, and each passes all 3 samples:

- **(A) Trust the rule.** Print `g` as the maximum too, always YES.
- **(B) Closed ends.** Treat touching slots as overlapping: `>=` where `>` belongs, `upper_bound` where `lower_bound` belongs.
- **(C) Greedy by start for the maximum.** Sort by `l` instead of `r`.
- **(D) Check only the next booked start.** Look up the first booked slot that starts at or after `l`, and forget the one that started before `l` and is still running.

A contest judge shows only WA. A stress test shows **the input**. It has 3 parts: the brute (the 2 plain parts above), the fast solution you doubt, and a generator of small random inputs with a seed. Then a loop compares them. Here is the whole program in C++, with version (A) as `fast`:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef pair<long long, long long> Slot;

bool overlap(Slot a, Slot b) { return max(a.first, b.first) < min(a.second, b.second); }

// brute: Raju's rule done literally, and the maximum by trying every set of slots
pair<int, int> brute(const vector<Slot> &s) {
    int n = s.size();
    vector<Slot> chosen;
    vector<bool> used(n, false);
    while (true) {
        int pick = -1;
        for (int i = 0; i < n; i++) {
            bool free = !used[i];
            for (Slot c : chosen) if (overlap(s[i], c)) free = false;
            if (!free) continue;
            if (pick == -1 || make_pair(s[i].second - s[i].first, s[i].first) < make_pair(s[pick].second - s[pick].first, s[pick].first)) pick = i;
        }
        if (pick == -1) break;
        used[pick] = true;
        chosen.push_back(s[pick]);
    }
    int best = 0;
    for (int mask = 0; mask < (1 << n); mask++) {
        bool ok = true;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < i; j++)
                if ((mask >> i & 1) && (mask >> j & 1) && overlap(s[i], s[j])) ok = false;
        if (ok) best = max(best, __builtin_popcount(mask));
    }
    return {(int)chosen.size(), best};
}

// fast: the solution under test (here: shortest first is trusted as the maximum)
int shortestFirst(vector<Slot> s) {
    sort(s.begin(), s.end(), [](Slot a, Slot b) {
        return make_pair(a.second - a.first, a.first) < make_pair(b.second - b.first, b.first);
    });
    map<long long, long long> taken;   // start -> end
    int g = 0;
    for (auto [l, r] : s) {
        auto it = taken.lower_bound(r);
        if (it != taken.begin() && prev(it)->second > l) continue;
        taken[l] = r;
        g++;
    }
    return g;
}

pair<int, int> fast(const vector<Slot> &s) {
    int g = shortestFirst(s);
    return {g, g};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 6;
        vector<Slot> s(n);
        for (auto &x : s) {
            x.first = rng() % 20;
            x.second = x.first + 1 + rng() % 8;
        }
        pair<int, int> want = brute(s), got = fast(s);
        if (want != got) {
            printf("seed %d\n%d\n", seed, n);
            for (auto x : s) printf("%lld %lld\n", x.first, x.second);
            printf("brute %d %d, fast %d %d\n", want.first, want.second, got.first, got.second);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

And the same program in Java, with `java.util.Random` and the seed:

```java
import java.util.*;

public class Main {
    static boolean overlap(long[] a, long[] b) { return Math.max(a[0], b[0]) < Math.min(a[1], b[1]); }

    // brute: Raju's rule done literally, and the maximum by trying every set of slots
    static int[] brute(long[][] s) {
        int n = s.length;
        List<long[]> chosen = new ArrayList<>();
        boolean[] used = new boolean[n];
        while (true) {
            int pick = -1;
            for (int i = 0; i < n; i++) {
                boolean free = !used[i];
                for (long[] c : chosen) if (overlap(s[i], c)) free = false;
                if (!free) continue;
                long li = s[i][1] - s[i][0];
                if (pick == -1 || li < s[pick][1] - s[pick][0] || (li == s[pick][1] - s[pick][0] && s[i][0] < s[pick][0])) pick = i;
            }
            if (pick == -1) break;
            used[pick] = true;
            chosen.add(s[pick]);
        }
        int best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {
            boolean ok = true;
            for (int i = 0; i < n; i++)
                for (int j = 0; j < i; j++)
                    if ((mask >> i & 1) == 1 && (mask >> j & 1) == 1 && overlap(s[i], s[j])) ok = false;
            if (ok) best = Math.max(best, Integer.bitCount(mask));
        }
        return new int[] {chosen.size(), best};
    }

    // fast: the solution under test (here: shortest first is trusted as the maximum)
    static int shortestFirst(long[][] s0) {
        long[][] s = s0.clone();
        Arrays.sort(s, (a, b) -> a[1] - a[0] != b[1] - b[0] ? Long.compare(a[1] - a[0], b[1] - b[0]) : Long.compare(a[0], b[0]));
        TreeMap<Long, Long> taken = new TreeMap<>();   // start -> end
        int g = 0;
        for (long[] x : s) {
            Map.Entry<Long, Long> before = taken.lowerEntry(x[1]);
            if (before != null && before.getValue() > x[0]) continue;
            taken.put(x[0], x[1]);
            g++;
        }
        return g;
    }

    static int[] fast(long[][] s) {
        int g = shortestFirst(s);
        return new int[] {g, g};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(6);
            long[][] s = new long[n][];
            for (int i = 0; i < n; i++) {
                long l = rng.nextInt(20);
                s[i] = new long[] {l, l + 1 + rng.nextInt(8)};
            }
            int[] want = brute(s), got = fast(s);
            if (want[0] != got[0] || want[1] != got[1]) {
                System.out.printf("seed %d%n%d%n", seed, n);
                for (long[] x : s) System.out.printf("%d %d%n", x[0], x[1]);
                System.out.printf("brute %d %d, fast %d %d%n", want[0], want[1], got[0], got[1]);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

The generator is tiny on purpose: at most 6 slots, starts below 20, lengths from 1 to 8. With so few minutes, random slots often overlap, touch, nest and repeat, which are exactly the cases where the tempting versions differ. And 6 slots means at most 64 subsets, so the brute is instant.

**What the loop finds for (A).** The C++ loop stops at seed 66:

```
seed 66
5
12 20
3 6
13 21
6 12
11 14
brute 2 3, fast 2 2
```

The Java loop stops at seed 81, with 6 slots and the same kind of failure: brute `2 3`, fast `2 2`. **Shrink the C++ one.** Remove slots 1 at a time and keep a removal only if the 2 programs still disagree. Removing `[13, 21)` keeps the failure. Removing `[3, 6)` keeps it too: now the rule books only `[11, 14)`, and the best is `[6, 12)` and `[12, 20)`. Nothing more can go. Move the times down: `[0, 6)`, `[5, 8)`, `[6, 14)`, and round them: `[0, 5)`, `[4, 6)`, `[5, 10)`. That is Example 1: the short slot across 2 long ones. Now the bug is not a bug in the code but in the idea: the fix is to compute the maximum with the greedy by end time.

**How rare is the failure?** Let the loop run all 100000 seeds and count instead of stopping: version (A) fails on 1262 of them, about 1 test in 80. A few hand-made tests can easily miss a shape that rare, but a loop that runs thousands of tests per second cannot. The other way round, a loop that runs 100000 tests and finds nothing is good evidence, not a proof: the generator may never make the shape that breaks the code. Here is a sharp example. If every slot has the same length, shortest first sorts by `l` only, and for slots of 1 length the order by start is the order by end, so the rule is then exactly the greedy by end time and always optimal. A generator that made only slots of length 3 would run forever and never find (A). **Vary every dimension of the input in the generator: sizes, lengths, positions, repeats.**

**What the loop finds for (B).** With the closed-end version as `fast`, the C++ loop stops at seed 3: the slots `8 10`, `7 8`, `0 1`, `5 11`, `19 22`, brute `4 4`, fast `3 3`. In Java it stops at seed 3 too, with `0 1`, `1 2`, `2 9`: brute `3 3`, fast `2 2`. Shrink: the slots `7 8` and `8 10` touch at minute 8, and the closed version cannot book both. The smallest failing test is `[0, 5)` and `[5, 9)`: brute `2 2`, fast `1 1`. The fix: overlap is `max(l) < min(r)`, so a slot is free when the booked end is `≤ l`, and the greedy by end takes a slot when `l ≥ last`.

**What the loop finds for (C).** The C++ loop stops at seed 3 again, on the same 5 slots: brute `4 4`, fast `4 3`. In Java, seed 14. Shrink: `[5, 11)` starts first and blocks `[7, 8)` and `[8, 10)`. The smallest failing test is `[0, 10)`, `[1, 2)`, `[3, 4)`: brute `2 2`, fast `2 1`. The fix: sort by end, not by start.

**What the loop finds for (D).** The C++ loop stops at seed 8: `8 10`, `9 15`, `6 7`, `15 16`, brute `3 3`, fast `4 3`. The rule books `[8, 10)`, and later `[9, 15)` is checked only against booked slots starting at 9 or later; it finds `[15, 16)`, which does not start before 15, the end of `[9, 15)`, so it books `[9, 15)` on top of `[8, 10)`. In Java, seed 2, where the fast count is 4 against a true 2. The smallest failing test is `[0, 2)`, `[1, 3)`: brute `1 1`, fast `2 1`. The fix: look at the booked slot with the largest start **below `r`**, which is the one that can reach into `[l, r)` from the left.

> **Note:** Notice that (D) made `g` too **big**, larger than `best`. That cannot happen for a correct program, since the rule books a valid set. A cheap check inside your own code, `assert(g <= best)`, would have caught (D) on the first random test. Asserting facts you know is a second kind of stress test.

## Writing The Solution

Sanity checks before the code:

- Is the order for shortest first (length, then `l`), with length `r - l`?
- Does the free check use the booked slot with the largest start **below `r`**, and is the test `end ≤ l` for free?
- Is the maximum sorted by `r`, with `l ≥ last` and `last` starting at 0?
- Are the 2 sorts done on copies, or in the right order, so that 1 sort does not spoil the other?
- Is the output exactly `g best` on line 1 and `YES` or `NO` on line 2?

**C++.**

```cpp
// shortest first
sort(order.begin(), order.end(), byLengthThenStart);
map<long long, long long> taken;   // start -> end of every taken slot
int g = 0;
for (auto [l, r] : order) {
    auto it = taken.lower_bound(r);
    if (it != taken.begin() && prev(it)->second > l) continue;   // overlaps
    taken[l] = r;
    g++;
}
// the true maximum
sort(slots.begin(), slots.end(), byEnd);
int best = 0;
long long last = 0;
for (auto [l, r] : slots)
    if (l >= last) { best++; last = r; }
```

**Java.**

```java
// shortest first
Arrays.sort(order, byLengthThenStart);
TreeMap<Long, Long> taken = new TreeMap<>();   // start -> end of every taken slot
int g = 0;
for (long[] s : order) {
    Map.Entry<Long, Long> before = taken.lowerEntry(s[1]);
    if (before != null && before.getValue() > s[0]) continue;   // overlaps
    taken.put(s[0], s[1]);
    g++;
}
// the true maximum
Arrays.sort(slots, byEnd);
int best = 0;
long last = 0;
for (long[] s : slots)
    if (s[0] >= last) { best++; last = s[1]; }
```

In Java, `TreeMap<Long, Long>` stores boxed numbers. `before.getValue() > s[0]` unboxes and compares values, which is fine. Comparing 2 boxed `Long` objects with `==` would compare references, and that bug passes small tests (small values are cached) and fails big ones: one more reason to compare with `>` and `<` on unboxed values only.

[[code-tabs]]

The C++ and Java references are the snippets above with input and output around them. The Python reference keeps the booked starts and ends in 2 sorted lists and finds the position with `bisect_left(starts, r)`; inserting into a Python list costs O(n), but with at most `4 · 10^4` slots that is a fast memory move and stays far below the limit. The C and JavaScript versions do the same with a binary search and an array insert.

## Testing / Reflection

Let's run the code on Sample 1. First shortest first books and turns down, then the greedy by end time counts the truth.

[[visual:shortest-first-dry-run]]

Shortest first books `[3, 5)` and `[7, 9)` and turns down `[1, 4)` and `[5, 8)`. By end time, `[1, 4)` is taken, then `[5, 8)`, which starts after 4. Both counts are 2, so the output is `2 2` and YES.

**Time complexity:** 2 sorts of `n` slots, O(n log n), plus `n` map lookups and at most `n` inserts, O(n log n). In all O(n log n), about `10^6` steps for `n = 4 · 10^4`. The brute force tries `2^n` subsets.

**Space complexity:** O(n) for the copies and the map.

Interesting observations:

- **A greedy needs a proof or a counterexample.** Shortest first has a 3-slot counterexample; the greedy by end time has an exchange-argument proof. Small random tests find the counterexample in seconds.
- **The 2 results have an order.** `g ≤ best` always. A program that prints `g > best` is wrong, no brute needed.
- **Non-overlapping slots sorted by start are sorted by end.** That is why 1 neighbour is enough for the overlap check.
- **Touching is the classic off-by-one of intervals.** `[l, r)` makes the rule simple: free when `end ≤ l`.
- **The samples were chosen kindly.** On all 3 the rule is optimal, so they cannot tell the guess from the truth.

How we tested it:

- The brute, the literal rule plus all subsets, checked every small test with up to 14 slots.
- Blocks of "long, short across, long" make shortest first lose about 1 in 3 and catch version (A) at full size, including a test where `g` is 13333 and `best` 26666.
- Chains of touching slots catch closed ends.
- 1 long slot over many short ones catches the greedy by start.
- Short slots with a longer one starting inside each catch the check of only the next start.
- `4 · 10^4` slots catch any search over subsets.

Common mistakes:

- Printing the shortest-first count as the maximum.
- Treating `[l, r)` as `[l, r]`, so touching slots clash.
- Sorting by start, or by length, for the maximum.
- Checking only the booked slot after `l`, and not the one before it.
- Sorting the same array twice and losing the order needed by the other piece.

Interview follow-ups:

- **Which slots does the best plan book?** Keep them in the end-time loop. Any best plan works; the greedy gives the one with the earliest ends.
- **What if every gig pays a different fee and Raju wants the most money?** The greedy by end time fails then. Sort by end and use DP: `best[i] = max(best[i - 1], fee[i] + best[j])`, where `j` is the last slot ending at or before `l[i]`, found by binary search.
- **What if the band can split into 2 groups?** Then 2 gigs may overlap. Sort by end and give each slot to the group whose last end is the latest one still at or before `l`.
- **Is there a rule better than shortest first that is still simple?** "Fewest overlaps first" sounds smart and also has counterexamples. Only the end time comes with a proof. The stress test is how you find out, for any rule.

**Revision card:** maximum = sort by `r`, take when `l ≥ last`; shortest first = sort by (`r - l`, `l`), ordered map start to end, free when the booked slot with the largest start below `r` ends `≤ l`; `g ≤ best`; counterexample `[0, 5)`, `[4, 6)`, `[5, 10)`.

**A greedy that sounds right is a guess until it survives a brute on a few thousand random small inputs; when it fails, shrink the input and read the reason in it.**
