## Problem

**Given 2 sorted lists of bus times, `a[1..n]` for route A and `b[1..m]` for route B, print the smallest gap `|a[i] - b[j]|` between a bus of A and a bus of B.**

```
Input:
4 4
30 95 180 260
60 150 170 300

Output:
10
```

The A bus at 180 and the B bus at 170 are only 10 seconds apart. No other pair is closer: the next best pairs are 30 and 60, and 150 and 180, both 30 apart.

## Understand The Problem

Let's not jump to code. The statement is short, but every word in it changes the solution, so let's read it slowly and mark the key parts.

- **2 lists, 1 from each.** A pair is always 1 bus of route A and 1 bus of route B. 2 buses of the same route never form a pair, even if they arrive at the same second.
- **Both lists are already sorted.** This is a gift. We will use it.
- **We print a gap, not the buses.** Only the number `|a[i] - b[j]|` matters, so when several pairs tie there is nothing to choose.
- **The gap is an absolute value.** It does not matter which bus comes first. A at 180 and B at 170 is a gap of 10, the same as A at 170 and B at 180 would be.
- **The answer can be 0.** When a bus of A and a bus of B reach the chowk at the same second.

> **Note:** In an interview, ask "are the inputs sorted, and may I rely on it?" A sorted input is the strongest hint a problem can give. Here the statement says yes, so sorting is free and already done.

The shape of the solution, before we know it:

```
read n, m, a[1..n], b[1..m] -> find the smallest |a[i] - b[j]| -> print 1 number
```

### Questions about the input

- How many buses per route? **From 1 to 10^5.** Each list has at least 1 bus, so there is always a pair.
- How large are the times? **From 0 to 10^9.** The difference of 2 times is at most `10^9`, which fits in an `int`. We still read them into 64-bit variables in C++ and Java, which costs nothing and keeps `a[i] - b[j]` safe.
- Are the times sorted? **Yes, from earliest to latest.** Repeats are allowed: `a[i] ≤ a[i + 1]`, not `<`.
- Can the 2 lists have different lengths? **Yes.** `n = 5` and `m = 1` is fine. Any solution that pairs bus `i` of A with bus `i` of B is already in trouble.

### Questions about the output

- What is printed? **1 integer, the smallest gap.**
- What range? **From 0 to 10^9.** 0 when 2 buses meet, `10^9` when one route has a single bus at 0 and the other a single bus at `10^9`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few examples by hand.

**Example 1:** Sample 1, `a = 30 95 180 260`, `b = 60 150 170 300` → `10`.

**Why this example?** The 2 routes are mixed: neither list is all before the other. The best pair (180, 170) has the B bus first, and the B bus at 170 is not the first B bus after 180 but the one just before it. It also has the same length on both sides, which tempts a "same position" solution.

**Example 2:** Sample 2, `a = 100 200`, `b = 50 200 400` → `0`.

**Why this example?** 2 buses meet at second 200. The answer is 0, the smallest it can be, and the lists have different lengths.

**Example 3:** Sample 3, `a = 10 20 30`, `b = 1000` → `970`.

**Why this example?** Route B has 1 bus, later than all of A. The best partner of that B bus is the last A bus. It checks that a solution does not stop too early or compare the wrong ends, and that it works when 1 list has a single bus.

**Example 4:** `a = 10 20 30`, `b = 19 31` → `1`.

**Why this example?** The bus at 20 has 2 neighbours in route B: 19 just before it and 31 after. The closer one is 19, before it. A solution that only looks "forward" from each bus misses it.

Let's start from index 0 and answer Example 1 by hand. The plain way compares each A bus with each B bus:

- `a[0] = 30`: with 60 → 30; 150 → 120; 170 → 140; 300 → 270. Best so far **30**.
- `a[1] = 95`: with 60 → 35; 150 → 55; 170 → 75; 300 → 205. Best still **30**.
- `a[2] = 180`: with 60 → 120; 150 → 30; 170 → **10**; 300 → 120. Best **10**.
- `a[3] = 260`: with 60 → 200; 150 → 110; 170 → 90; 300 → 40. Best stays **10**.

That is 16 comparisons for 4 + 4 buses. Look at the row of 95: the gaps go 35, 55, 75, 205. Once B passed 95, the gaps only grew. And for 180 the gaps fell, 120, 30, 10, then jumped to 120 once B passed 180. That pattern is the whole idea.

Observations:

- **For a fixed A bus, the gap first falls, then rises, as `j` moves right.** The best B partner of `a[i]` is either the last B bus at or before `a[i]`, or the first B bus at or after it. All other B buses are worse.
- **As `i` moves right, those 2 neighbours only move right.** A later A bus has its neighbours later in B too.
- **So a single pointer into B can follow the A buses**, never going back. And by symmetry, a pointer into A can follow the B buses.
- **The answer is never bigger than any gap we have already seen.** So we can keep a running `best` and only ever lower it.

### Brute force

The hand run above is the brute force:

```
best = infinity
for i = 0 .. n - 1:
    for j = 0 .. m - 1:
        best = min(best, |a[i] - b[j]|)
print best
```

It is clearly correct: it looks at every pair, so it cannot miss the closest one. It does not even need the lists to be sorted.

How slow is it? `n · m` comparisons. With `n = m = 10^5` that is `10^10`. Our C++ version of it takes about 7 seconds on the large tests, against a 1 second limit. Fine as a checker for small tests, nothing more.

Where is the waste? It ignores the sorting. In the row of 95 it kept comparing with 170 and 300 after the gaps had started to grow, and it compared 260 with 60, 150 and 170 although 300 was clearly the only candidate. Most of the 16 comparisons could never have won.

### Optimal

Put 1 pointer on each list, `i` on `a` and `j` on `b`, both at the start. At each step:

1. Compare `a[i]` and `b[j]` and update `best`.
2. **Move the pointer of the earlier bus**: if `a[i] < b[j]`, move `i`; otherwise move `j`.
3. Stop when either pointer falls off the end of its list.

```
i = 0, j = 0, best = |a[0] - b[0]|
while i < n and j < m:
    best = min(best, |a[i] - b[j]|)
    if a[i] < b[j]: i += 1
    else: j += 1
print best
```

**Why is it safe to move the earlier bus?** Say `a[i] < b[j]`. Every later B bus `b[j']`, `j' > j`, has `b[j'] ≥ b[j] > a[i]`, so `|a[i] - b[j']| = b[j'] - a[i] ≥ b[j] - a[i]`: it is at least as far from `a[i]` as `b[j]` is. So `a[i]` has nothing more to gain from B: its best remaining partner is `b[j]`, and we just compared them. The earlier B buses, `j' < j`, need a little more care, because `a[i]` never met some of them. The invariant below covers them.

**The invariant.** Before each step, every pair `(i', j')` with `i' < i` or `j' < j` is either already compared, or no better than some pair already compared. When we move `i` because `a[i] < b[j]`, the pairs we give up are `(i, j')` for all `j' ≥ j`, and we just showed each of them is no better than `(i, j)`, which we compared this very step. When we move `j` because `b[j] ≤ a[i]`, the pairs we give up are `(i', j)` for `i' ≥ i`, and by the same argument with the roles swapped each is no better than `(i, j)`. So the invariant holds after every step.

**Why may we stop when 1 list ends?** Say `i` reached `n`. That happened when we moved `i` past `a[n - 1]`, because `a[n - 1] < b[j]` for the current `j`. Every B bus not yet compared is `b[j']` with `j' ≥ j`, and each has `b[j'] ≥ b[j] > a[n - 1] ≥` every A time. So for any A bus `a[i']`, `|a[i'] - b[j']| = b[j'] - a[i'] ≥ b[j] - a[n - 1]`, which is a gap we already compared. Nothing left can win. The same holds when `j` reaches `m` first. **Stopping early is not a bug here; it is exactly right.** It is worth checking, because "stops when one list runs out" is a classic merge bug: in a merge, the rest of the other list must still be copied. Here the rest cannot improve the answer, so there is nothing to copy.

Let's walk Example 1, `a = 30 95 180 260`, `b = 60 150 170 300`:

| step | a[i] | b[j] | gap | best | move |
|---|---|---|---|---|---|
| 1 | 30 | 60 | 30 | 30 | i (30 < 60) |
| 2 | 95 | 60 | 35 | 30 | j (60 ≤ 95) |
| 3 | 95 | 150 | 55 | 30 | i |
| 4 | 180 | 150 | 30 | 30 | j |
| 5 | 180 | 170 | 10 | 10 | j |
| 6 | 180 | 300 | 120 | 10 | i |
| 7 | 260 | 300 | 40 | 10 | i, A ends |

7 comparisons instead of 16, and the answer is 10. After step 7 `i = 4 = n`, so we stop; the B buses left are none here, but even if B had more buses after 300, they would all be later than 260 and so further away.

Example 4, `a = 10 20 30`, `b = 19 31`:

- `(10, 19)`: gap 9, best 9, move `i`.
- `(20, 19)`: gap **1**, best 1, move `j` (19 ≤ 20).
- `(20, 31)`: gap 11, move `i`.
- `(30, 31)`: gap 1, move `i`. A ends.

The pair (20, 19) was compared because 19 waited for the A pointer to pass it. That is what the "look only forward" solution misses.

Example 2, `a = 100 200`, `b = 50 200 400`, shows a meeting and lists of different lengths:

- `(100, 50)`: gap 50, best 50, move `j` (50 ≤ 100).
- `(100, 200)`: gap 100, move `i` (100 < 200).
- `(200, 200)`: gap **0**, best 0, move `j` (equal times take the `else`).
- `(200, 400)`: gap 200, move `i`. A ends.

Once `best` is 0 it can never fall again, so the last step is wasted but harmless.

Example 3, `a = 10 20 30`, `b = 1000`, shows the stopping rule from the other side. `(10, 1000)` gives 990 and moves `i`; `(20, 1000)` gives 980; `(30, 1000)` gives **970** and moves `i` off the end. The single B bus met every A bus, and it met the closest one, 30, last. If B had a second bus at 2000, it would never be compared, and it would not matter: it is at least 1970 away from every A bus.

**A wrong turn first.** The lists look like a timetable for the same day, bus 1, bus 2, bus 3, so it is tempting to compare bus `i` of A with bus `i` of B. On Example 1 that gives `|30 - 60| = 30`, `|95 - 150| = 55`, `|180 - 170| = 10`, `|260 - 300| = 40`, best 10, correct by luck. On Example 3 it compares only 10 with 1000 and prints 990. **But this gives the wrong answer!** The answer is 970. **Lesson: the positions in 2 different lists mean nothing to each other; only the values can be compared.**

**A second wrong turn.** "For each A bus, find the first B bus at or after it" sounds like a clean 2-pointer loop: `j` moves while `b[j] < a[i]`, then compare `a[i]` with `b[j]`. On Example 4 the bus at 20 skips 19 and is compared only with 31, a gap of 11, and the answer comes out 1 only because 30 and 31 also give 1. On Example 1 it compares 180 with 300 only, skipping 150 and 170, and prints 30. **But this gives the wrong answer!** The answer is 10. **Lesson: the closest value to `x` in a sorted list is one of 2 neighbours, the last one `≤ x` or the first one `≥ x`. Check both.** The "move the earlier bus" loop checks both on its own, because it compares `a[i]` with every B bus the pointer passes on the way.

**A third wrong turn.** If moving the earlier bus works, why not the later one? Try it on Example 1: `(30, 60)`, 30 is earlier, but we move `j` to 150; `(30, 150)`, move `j` to 170; `(30, 170)`, move `j` to 300; `(30, 300)`, move `j`, B ends. Best 30. **But this gives the wrong answer!** The bus at 170 left before 180 ever came. **Lesson: throw away only what you have proved useless. The earlier bus is useless once it has met a later bus of the other list; the later bus is not.**

**Complexity boxes.** The brute force is `O(n · m)`. What could be better? We could binary search: for each A bus, find its 2 neighbours in B with a lower bound, `O(n log m)`. That is fast enough too, and a fine answer. But both lists are sorted, so we can do one better: the 2 pointers each only move forward, `i` at most `n` times and `j` at most `m` times, so the loop runs at most `n + m - 1` times: `O(n + m)`. We cannot beat that, because we must at least read the input.

**The binary search way, for comparison.** For each A bus, `lower_bound` in `b` finds the first B bus `≥ a[i]`; the one before it is the last B bus `< a[i]`. Compare `a[i]` with both (when they exist) and keep the best. In C++ that is `lower_bound(b.begin(), b.end(), a[i])`, in Java a hand-written binary search, since `Arrays.binarySearch` returns any matching index and needs care when the value is missing. It is `O(n log m)`, about `1.7 · 10^6` steps here, and it does not even need `a` to be sorted. The 2-pointer walk wins on simplicity once both lists are sorted, and it is the pattern this chapter teaches.

> **Note:** This loop is the merge step of merge sort with one change: instead of writing the smaller value to the output, it compares it with the other one. Whenever you see "2 sorted lists" in a problem, try the merge walk first.

## Writing The Solution

The loop is tiny, so most bugs hide in the details. Sanity checks first:

- Is `best` started from a real pair, `|a[0] - b[0]|`, or from a value larger than any gap (more than `10^9`)?
- Is the comparison done before the pointer moves?
- Is the condition `a[i] < b[j]` moving `i`, the smaller value?
- Do equal times move just 1 pointer? (Either is fine; the gap 0 is already recorded.)
- Does the loop stop when either pointer reaches its end, `i < n && j < m`?
- Is the input read fast? 2 · 10^5 numbers need buffered reading in Java.

**C++.**

```cpp
int i = 0, j = 0;
long long best = llabs(a[0] - b[0]);
while (i < n && j < m) {
    best = min(best, llabs(a[i] - b[j]));
    if (a[i] < b[j]) i++;
    else j++;
}
cout << best << "\n";
```

`llabs` is the absolute value for `long long`. With `int` times, `abs` would do too, because the gap is at most `10^9`. `min` here is the standard one; we never name our own function `min`.

**Java.**

```java
int i = 0, j = 0;
long best = Math.abs(a[0] - b[0]);
while (i < n && j < m) {
    best = Math.min(best, Math.abs(a[i] - b[j]));
    if (a[i] < b[j]) i++;
    else j++;
}
System.out.println(best);
```

`a` and `b` are `long[]`, so `Math.abs` and `Math.min` take their `long` versions. The input has up to 2 · 10^5 numbers, so the `In` class reads them with a `BufferedReader` and a `StringTokenizer`; a `Scanner` would be several times slower on this many numbers.

**Equal times.** When `a[i] == b[j]`, the gap is 0 and `best` becomes 0, which can never be beaten. Which pointer moves next does not matter. Our code moves `j` (the `else` branch). Some people even return early on a 0; that is fine, but not needed.

**About the input size.** The largest tests have `10^5` buses on each route, about 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java the `In` class, and the output is 1 number. The walk itself takes well under a millisecond; reading the input is the slowest part of every version.

**Test it against the brute force.** A stress script that makes random sorted lists of up to 8 buses with times from 0 to 20, and compares the walk with the brute force, finds each of the wrong turns above within a few tries: small times make close pairs and ties common, and short lists of different lengths break the "same index" idea at once. When the walk and the brute force agree on a few thousand such tests, the invariant argument has been checked by machine as well as by hand.

[[code-tabs]]

All 5 programs follow the same loop. The C version uses `llabs` from `stdlib.h` and a plain `if` for the minimum. The JavaScript version reads every number with `Number`; times up to `10^9` are exact in a JavaScript number, so `Math.abs` and `Math.min` give exact answers.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 pointers walk the 2 timetables and `best` fall to 10.

[[visual:smallest-gap-dry-run]]

7 comparisons, `best` goes 30, 30, 30, 30, 10, 10, 10, and the loop ends when route A runs out.

**Time complexity:** each step moves 1 pointer forward by 1, `i` at most `n` times and `j` at most `m` times, so at most `n + m - 1` steps: `O(n + m)`. For `n = m = 10^5` that is under `2 · 10^5` steps, against `10^10` for the brute force.

**Space complexity:** `O(n + m)` to store the 2 lists. The walk itself needs `O(1)` more: 2 pointers and `best`. If the input were streamed, we could even read the 2 lists side by side and keep only the current bus of each.

Interesting observations:

- **The closest value to `x` in a sorted list is a neighbour of `x`.** Either the last value `≤ x` or the first value `≥ x`. Every 2-list "closest" problem builds on this.
- **Move the smaller value.** It has met its best partner from here on; the larger one has not.
- **Stopping when 1 list ends is correct here.** Unlike a merge, the leftovers cannot improve the answer.
- **Sortedness is what makes it linear.** On unsorted lists we would sort first, `O(n log n + m log m)`, and then walk.
- **An invariant makes the proof short.** Saying what is true before every step, "every pair we gave up is no better than a pair already compared", turns a vague "it seems fine" into a check of 2 cases: moving `i` and moving `j`.
- **The same walk answers many questions:** the common values of 2 lists, the merge, the count of pairs with a gap below `d`.

How we tested it:

- The brute force, comparing all pairs, checked every small test.
- Lists of different lengths, and 1 bus on 1 route, catch the "same index" solution.
- Tests where the best partner of an A bus is the B bus just before it catch "look only at the next B bus".
- The samples and random tests catch moving the larger pointer.
- Lists where all of A comes before all of B, and the other way round, check the stopping rule from both sides.
- Times up to `10^9`, and the answer `10^9`, check the range.
- `10^5` buses on each route catch the `O(n · m)` loop.

Common mistakes:

- Comparing `a[i]` only with `b[i]`.
- Checking only the next B bus, not the one before.
- Moving the pointer of the later bus.
- Starting `best` at 0, so it never changes.
- Reading the 2 lists with a slow `Scanner` in Java.

Related problems in this chapter: `common-in-two-sorted` (the same walk, printing the values both lists share), `pair-difference-count` (count pairs with an exact difference inside 1 list) and `three-shops-closest-prices` (the same idea with 3 lists).

Interview follow-ups:

- **What if you must also print which buses?** Keep the `i` and `j` of the best pair when `best` improves. Decide with the interviewer which pair to print on a tie, for example the earliest.
- **What if the lists are not sorted?** Sort both, `O(n log n + m log m)`, then walk. Or sort only the shorter one and binary search it for each value of the longer one.
- **What if there are 3 routes, and you want 3 buses, 1 per route, as close as possible?** Keep 3 pointers, measure `max - min` of the 3 current values, and move the pointer of the smallest value. This is the 3-list version of the same rule.
- **What if the timetable wraps around midnight, so that 23:59 and 00:01 are 2 minutes apart?** Also try the first bus of one route against the last bus of the other with the day length added, since only the 2 ends can wrap.
- **What if you want the number of pairs with a gap of at most `d`?** For each A bus, count the B buses in `[a[i] - d, a[i] + d]` with 2 pointers into `b` that both only move forward: the left one at the first `b[j] ≥ a[i] - d`, the right one just past the last `b[j] ≤ a[i] + d`. Add their distance for each `i`. Still `O(n + m)`, with a 64-bit count.
- **What if there are many queries "how close is route B to time `t`?"** Binary search `t` in `b` and check its 2 neighbours: `O(log m)` per query.

**Revision card:** `i = j = 0`; at each step `best = min(best, |a[i] - b[j]|)`, then move the pointer of the smaller value; stop when either list ends (the leftovers are further away); `O(n + m)`.

**When 2 lists are sorted, walk them together and always move the finger on the smaller value: it has already met the best partner it will ever get.**
