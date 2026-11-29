## Problem

**Booking requests `[l, r)` arrive 1 by 1; accept a request only if it overlaps no booking accepted so far, and print `ACCEPT` or `REJECT` for each.**

```
Input:
6
10 20
15 25
20 30
5 10
0 6
25 28

Output:
ACCEPT
REJECT
ACCEPT
ACCEPT
REJECT
REJECT
```

[10, 20) is the first booking, so it is accepted. [15, 25) shares the time from 15 to 20 with it, so it is rejected. [20, 30) starts exactly when [10, 20) ends, which is allowed. [5, 10) ends exactly when [10, 20) starts, also allowed. [0, 6) shares 5 to 6 with [5, 10). [25, 28) lies inside [20, 30).

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **`[l, r)` means from `l` up to but not including `r`.** The booking uses every moment `t` with `l ≤ t < r`. So [10, 20) and [20, 30) share no moment: the 1st one is over at 20, and the 2nd one begins at 20.
- **2 bookings `[l, r)` and `[a, b)` overlap exactly when `l < b` and `a < r`.** In words: each one starts before the other one ends. If either test fails, one of them is completely before the other.
- **Only accepted bookings count.** A rejected request is forgotten at once. It cannot block anything later.
- **The answer is online.** Request `j` must be judged against the bookings accepted among requests 1 to `j − 1`, in this order. We cannot sort the requests first, because the order decides who gets the time.

The shape of the solution, before we know it:

```
read n -> for each request: does it clash with an accepted booking? -> if not, remember it -> print
```

> **Note:** The accepted bookings never overlap each other. That is not extra luck; it is how they were chosen. This fact is what makes a fast solution possible, because bookings that do not overlap sit on the time line in a clean row, and sorting them by start also sorts them by end.

### Questions about the input

- How many requests? **From 1 to 4 · 10^4.**
- How big are the times? **`0 ≤ l < r ≤ 10^9`.** They fit in a 32-bit `int`. We only compare times; we never add them. So nothing overflows.
- Can a request be empty? **No:** `l < r`, so every request uses at least 1 moment.

### Questions about the output

- How many lines? **Exactly `n`**, 1 per request, in the input order.
- What is printed? `ACCEPT` or `REJECT`, in capitals.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** the 6 requests above → `ACCEPT REJECT ACCEPT ACCEPT REJECT REJECT`.

**Why this example?** It has both kinds of touching: [20, 30) touches the end of [10, 20), and [5, 10) touches its start. Both must be accepted. It also has a request that clashes with a booking that starts **before** it ([15, 25) against [10, 20)), and one that sits **inside** a booking ([25, 28) inside [20, 30)).

**Example 2:** [100, 200), then [50, 300), then [150, 160) → `ACCEPT REJECT REJECT`.

**Why this example?** The 2nd request swallows the whole 1st booking. The 3rd request sits inside it. A solution that only checks the booking that starts after `l` catches the 2nd request but misses the 3rd: no accepted booking starts at or after 150, yet [100, 200) is still running at 150.

**Example 3:** [0, 1), then [999999999, 1000000000), then [1, 999999999) → `ACCEPT ACCEPT ACCEPT`.

**Why this example?** It uses the smallest and the largest times. The 3rd request fills the gap exactly and touches both neighbours. Every request is accepted, so a solution that treats touching as a clash fails on the last line.

What did we do by hand for [15, 25)? We did not compare it with every booking. We looked at the time line, found the spot where 15 falls, and looked left and right. On the left, [10, 20) is still running at 15. That was enough to say REJECT.

Observations:

- Keep the accepted bookings sorted by start. Because they do not overlap, they form a row: each one ends at or before the next one starts.
- Let `N` be the first accepted booking that starts at or after `l`, and let `B` be the booking just before it, the last one that starts before `l`.
- `N` clashes with `[l, r)` exactly when `N.start < r`. (It starts at or after `l`, so it cannot end before `l`.)
- `B` clashes with `[l, r)` exactly when `B.end > l`. (It starts before `l`, so it starts before `r` too.)
- **No other booking can clash.** That is the key fact, and it needs a proof.

Here is the proof. Take any accepted booking `X` after `N` in the row. It starts at or after `N` ends, and `N` ends after `N` starts, so `X.start > N.start`. If `N` does not clash, `N.start ≥ r`, so `X.start > r` and `X` starts after our request is over: no clash. Now take any accepted booking `Y` before `B` in the row. `Y` ends at or before `B` starts, and `B` starts before `l`. So `Y.end < l`: `Y` is over before our request begins, no clash. So only `N` and `B` need checking.

### Brute force

Let's first write something we are sure is correct. Keep every accepted booking in a plain list. For each request, compare it with all of them using the overlap test.

```
booked = empty list
for each request [l, r):
    if some [a, b) in booked has l < b and a < r: print REJECT
    else: append [l, r) to booked; print ACCEPT
```

This is clearly correct; it is the definition. But it is slow when many requests are accepted. If all 4 · 10^4 requests fit, request `j` is compared with `j − 1` bookings, which is about `4 · 10^4 · 4 · 10^4 / 2 = 8 · 10^8` comparisons. In Python that is far too slow: on such a test we stopped it after 15 seconds, against a limit of 3 seconds. We keep it to check the fast solution on small tests.

Now a tempting shortcut. Someone keeps the bookings sorted by start and checks only `N`, the first booking that starts at or after `l`: "if the next booking starts before `r`, reject, else accept". Run Example 1. [10, 20) is accepted. For [15, 25), the first booking starting at or after 15 does not exist, so the code accepts. **But this gives the wrong answer!** [10, 20) is still running at 15. The booking that starts **before** `l` can reach into our request, and only its end tells us that. We must look back as well as ahead.

The other tempting slip is the touching case. If you write the tests as `N.start ≤ r` and `B.end ≥ l`, then [20, 30) is rejected because [10, 20) ends at 20, and 20 ≥ 20. But [10, 20) is over at 20. With half-open intervals the right tests are strict: `<` and `>`.

> **Note:** Half-open intervals `[l, r)` are popular because touching is clean: `[a, b)` and `[b, c)` share nothing, and the length is just `r − l`. The price is that you must write strict comparisons. Read every `<` in your overlap test once more before you submit.

### Optimal

We need a container that keeps the accepted bookings sorted by start, adds a booking in O(log n), and finds `N` and `B` in O(log n). That is a sorted map from start to end: C++ `map<int, int>` and Java `TreeMap<Integer, Integer>`. A start can appear at most once among accepted bookings, because 2 bookings with the same start would overlap. So the start is a good key.

```
booked = sorted map start -> end
for each request [l, r):
    N = first entry with start >= l          (may not exist)
    B = the entry just before N              (may not exist)
    clash = (N exists and N.start < r) or (B exists and B.end > l)
    if clash: print REJECT
    else: booked[l] = r; print ACCEPT
```

Let's check the plan on Example 2 by hand. [100, 200) meets an empty map: ACCEPT, and the map is {100: 200}. For [50, 300), `N` is the booking that starts at 100, and 100 < 300, so REJECT; there is no `B`, because nothing starts before 50. For [150, 160), there is no `N`, because nothing starts at or after 150. But `B` is the booking that starts at 100, its end is 200, and 200 > 150, so REJECT. The 2nd check is the one that saves us here. The output is ACCEPT, REJECT, REJECT, as expected.

**C++: `map<int, int>` with `lower_bound` and `prev`.** `auto it = booked.lower_bound(l);` gives `N`: the first key at least `l`. If `it != booked.end()`, then `it->first` is its start. The booking before it is `prev(it)`, which exists only if `it != booked.begin()`. Both checks must come before we touch the iterator, because `*end()` and `prev(begin())` are undefined behaviour. When we accept, `booked.emplace_hint(it, l, r)` inserts the new booking right at the spot we already found, so the tree does not have to search again. A plain `booked[l] = r` is also fine and still O(log n).

**Java: `TreeMap` with `ceilingEntry` and `lowerEntry`.** `booked.ceilingEntry(l)` is the entry with the smallest key at least `l`, our `N`. `booked.lowerEntry(l)` is the entry with the largest key strictly less than `l`, our `B`. Each returns `null` when there is none, so the code checks for `null` before calling `getKey()` or `getValue()`. An `Entry` gives both the start and the end in 1 search, which is why we use the `Entry` methods and not `ceilingKey` plus a second `get`.

Why `lowerEntry` and not `floorEntry`? `floorEntry(l)` could return a booking that starts exactly at `l`, which is the same booking as `ceilingEntry(l)`. That still gives the right answer here, because such a booking surely clashes, but using `lower` for "strictly before" and `ceiling` for "at or after" splits the time line cleanly into 2 sides, exactly like `prev(it)` and `it` in C++.

> **Note:** In C++ the pair `lower_bound(l)` and `prev(lower_bound(l))` is the same as Java's `ceilingEntry(l)` and `lowerEntry(l)`: "at or after" and "strictly before". When you translate between the 2 languages, translate these as a pair, so that no key falls between the 2 sides or lands on both.

**Python: 2 sorted lists.** Python has no sorted map. The reference keeps `starts` and `ends`, the accepted bookings sorted by start. Since they never overlap, `ends` is sorted too, and position `i` in both lists is the same booking. `bisect_left(starts, l)` is the position of `N`, exactly like `lower_bound`, and position `i − 1` is `B`. An accepted booking is inserted into both lists at position `i`. Moving the later items costs O(n), but it is a fast memory copy; on our largest test, where all 4 · 10^4 requests are accepted, the whole program ran in about 0.2 seconds.

**JavaScript: the same 2 sorted arrays** with a hand-written binary search and `splice`.

**C: sort the starts first, then a Fenwick tree.** C has no sorted map. The C reference reads all requests first and sorts their start times. A Fenwick tree marks which starts belong to accepted bookings, and an array keeps the end of each. If `t` accepted bookings start before `l`, then `B` is the `t`-th of them and `N` is the `(t + 1)`-th. This works online, even though the starts were sorted in advance, because a start only counts once it is marked.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the clash test strict, `N.start < r` and `B.end > l`, so that touching bookings are accepted?
- Do we check both `N` and `B`, not just 1 of them?
- Do we check `end()` and `begin()` in C++, and `null` in Java, before using an entry?
- Is a rejected request left out of the map?
- Is every answer added to 1 output string that is printed once?

[[code-tabs]]

The C++ and Java code have the same loop: read `l` and `r`, find the 2 neighbours, test them, and insert on success. In C++ the 2 tests are written as 2 separate `if` lines, each with its own guard, so that no iterator is used unless it is valid. The answers go into 1 `string`. In Java, `ceilingEntry` and `lowerEntry` return `Map.Entry` objects or `null`, and the whole test fits in 1 boolean expression because `&&` stops at the first `false`. A `StringBuilder` collects the output.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 sorted lists.

[[visual:booking-dry-run]]

For [10, 20) the lists are empty, so nothing can clash: ACCEPT. For [15, 25), `bisect_left` puts 15 at position 1, after the start 10. There is no booking at position 1, but the booking before it ends at 20, and 20 > 15: REJECT. For [20, 30), position 1 again; the booking before it ends at 20, and 20 > 20 is false: ACCEPT, and the lists become starts 10, 20 and ends 20, 30. For [5, 10), position 0; the booking there starts at 10, and 10 < 10 is false: ACCEPT. For [0, 6), position 0; the booking there starts at 5, and 5 < 6: REJECT. For [25, 28), position 3, after the start 20; the booking before it ends at 30, and 30 > 25: REJECT.

**Time complexity:** O(n log n). Each request does 1 search and at most 1 insert in a balanced tree, each O(log n). (The Python and JavaScript versions pay O(n) per insert for moving list items, as fast memory copies.)

**Space complexity:** O(n) for the accepted bookings.

Interesting observations:

- **Bookings that do not overlap form a sorted row.** Sorting by start also sorts by end, so only the 2 neighbours of a new request can touch it.
- **The map key is the start, the value is the end.** The search runs on starts; the end is the extra fact we need for the booking before.
- **Look both ways.** "At or after `l`" catches bookings that start inside the request; "strictly before `l`" catches bookings that reach into it.

How we tested it:

- The brute force, which compares each request with every accepted booking, checked every small test, with times from 0 to 30 so that every kind of clash happens.
- Tests on a grid of 10 make bookings meet exactly at their ends, which catches non-strict comparisons.
- Tests with long bookings and short requests inside them, and requests that start inside an earlier booking, catch the solution that only checks the next booking.
- A test that cuts the time line into 4 · 10^4 pieces in random order accepts every request, which makes the scan of all bookings as slow as possible.

Common mistakes:

- Checking only the next booking, or only the one before.
- Using `≤` or `≥`, so touching bookings are rejected.
- Adding a rejected request to the map.
- Sorting the requests before judging them, which changes who gets the time.
- Calling `prev(it)` when `it` is `begin()`, or reading `it->first` when `it` is `end()`.

Related problems in this chapter: `merge-bookings-online` (touching or overlapping bookings are joined into 1 instead of rejected) and `timeline-map-events` (a sorted map of times where you walk the events in order).

Interview follow-ups:

- **What if a booking can also be cancelled?** Erase its start from the map. The row stays clean, so the same 2-neighbour test still works.
- **What if touching bookings should count as a clash?** Change the tests to `N.start ≤ r` and `B.end ≥ l`. That is exactly the "wrong" code from this problem, now right for the new rule.
- **What if there are `k` rooms and a request may go to any free room?** Keep 1 map per room and try them in order; for large `k` you need a smarter structure, because each request would cost O(k log n).
- **What if, instead of rejecting, we must print the booking it clashes with?** Print `B` if it clashes, else `N`. At most these 2 can clash, so there is never a third to report.
- **What if all requests are known in advance and we only need the maximum number of non-overlapping bookings?** That is a different problem: sort by end and pick greedily. Here the arrival order decides, so the greedy order does not apply.

**Revision card:** online interval booking with no overlaps: a sorted map start → end (C++ `map`, Java `TreeMap`). For `[l, r)` check only the first booking starting at or after `l` (`lower_bound` / `ceilingEntry`: clash if its start `< r`) and the one before it (`prev` / `lowerEntry`: clash if its end `> l`). Strict comparisons accept touching bookings; never check just 1 side; O(log n) per request.

**When the stored intervals never overlap, a new interval can only clash with its 2 neighbours, so find the spot and look both ways.**
