## Problem

**Reports `[l, r)` of flooded track come in one by one, and flooded track never dries during the day. Track that overlaps or touches joins into one stretch. After each report, print the number of separate flooded stretches and the total flooded length. Up to `2 · 10^4` reports, points up to `10^9`.**

```text
Input       Output
6           1 10
10 20       2 20
30 40       1 30
20 30       2 40
50 60       1 55
5 55        1 55
12 18
```

`[10, 20)` is one stretch of length 10. `[30, 40)` is a second one. `[20, 30)` touches both, so all three join into `[10, 40)`: one stretch, 30 metres. `[50, 60)` is apart again. `[5, 55)` swallows everything and reaches into `[50, 60)`, so the whole flood is `[5, 60)`, 55 metres. Finally `[12, 18)` lies inside, and nothing changes.

## Understand The Problem

Let's not jump to code. The lesson merged a whole list once. Here the list grows one report at a time, and the board must be right after every single report.

> **Note:** In an interview, for any "keep a set of intervals merged while new ones arrive" problem, ask three things first: "do touching intervals join?", "can an interval ever be removed?" and "must I answer after every new interval?". Here: yes, no, and yes. The last answer is what rules out sorting everything once.

Let's break the statement into its **key parts**:

- A report is **half-open**, `[l, r)`: point `l` is under water, point `r` is not.
- Reports **only add** flooded track. Nothing ever dries.
- Flooded track that **overlaps or touches** forms one stretch: `[100, 250)` and `[250, 400)` give `[100, 400)`.
- After **each** report we print two numbers: the **count** of stretches and the **total length**.
- A report inside a flooded stretch **changes nothing**, but we still print a line for it.

Before any logic, let's write the shape of the function we will fill in:

```python
def flood_reports(reports):
    # reports: list of (l, r), in the order they come in; each floods [l, r)
    # return: one (count, total) pair per report, the state of the board after it
    #   count: number of separate flooded stretches (touching ones are one stretch)
    #   total: total flooded length
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many reports? **1 to `2 · 10^4`.**
- What range of points? **0 to `10^9`.** Too wide to mark metre by metre.
- Can a report repeat or sit inside another? **Yes.**
- Are the reports sorted? **No.** They come in the order the gangmen send them, and that order matters, because we answer after each one.

### Questions about the method

- May we merge all the reports so far again after each new report? **It is correct, but slow**: `2 · 10^4` merges of up to `2 · 10^4` reports, each with a sort.
- May we sort all reports at the start? **No.** The answer after report 3 must not know about report 4.
- What do we really need to remember after each report? **Only the current stretches.** Once two reports have joined, we never need to know they were two.

### Questions about the output

- How big can the count be? **At most `n`**, when every report is apart from the others.
- How big can the total be? **At most `10^9`**, the whole track. It fits in a 32-bit `int`, but the references use 64 bits for safety.
- How many lines? **Exactly `n`**, one after every report.

### Questions about the order of work

- Does a new report change the stretches far away from it? **No.** Only stretches that overlap or touch it can change.
- Once a stretch has been swallowed by a bigger one, can it come back? **No.** Water never goes down. So every stretch is created once and swallowed at most once.
- So can the work be "pay only for what changes"? **Yes**, and that is the whole idea.

### Turning the story into numbers

Let's draw the board after each report of the first sample. Each line shows the stretches that exist after that report:

```text
after report     stretches                      count   total
[10, 20)         [10, 20)                       1       10
[30, 40)         [10, 20) [30, 40)              2       20
[20, 30)         [10, 40)                       1       30
[50, 60)         [10, 40) [50, 60)              2       40
[5, 55)          [5, 60)                        1       55
[12, 18)         [5, 60)                        1       55
```

Look at what each report does. It finds the stretches it overlaps or touches, removes them, and puts back one bigger stretch. The third report removes two stretches. The fifth removes two and grows on both sides. The last removes one and puts the same one back. The rest of the board is never touched.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
reports [0, 5) [5, 9)                     ->  1 5, then 1 9
```

**Why this example?** The second report only touches the first. They must join: one stretch `[0, 9)`. A solution that joins only real overlaps prints `2 9` after the second report.

```text
reports [0, 100) [10, 20)                 ->  1 100, then 1 100
```

**Why this example?** The second report lies inside the first. The stretch must stay `[0, 100)`. A solution that sets the joined end to the report's own end `r` (20) instead of the larger of the ends cuts the stretch to `[0, 20)` and prints `1 20`.

```text
reports [0, 1) [2, 3) [4, 5) [6, 7) [0, 7)  ->  ..., 4 4, then 1 7
```

**Why this example?** The last report swallows four stretches at once. A solution that only joins the nearest stretch on each side leaves the middle two behind and prints a count larger than 1.

```text
reports [0, 100) [10, 20) [200, 300) [99, 201)  ->  1 100, 1 100, 2 200, 1 300
```

**Why this example?** It is the second sample. The last report overlaps the end of `[0, 100)` and the start of `[200, 300)` by one metre each, and joins everything into `[0, 300)`.

```text
reports [3, 8) [3, 8)                     ->  1 5, then 1 5
```

**Why this example?** The same report twice. The second copy joins the first and puts back the same stretch. A solution that forgets to subtract the joined length before adding the new one prints `1 10`: the same five metres counted twice.

Let's write down what we notice:

- After every report, the stretches on the board are **disjoint**, **sorted** by start, and no two of them **touch**. Call this the board rule.
- Because of the board rule, the **ends are sorted too**: each stretch ends before the next one starts.
- A new report `[l, r)` joins exactly the stretches with **`start ≤ r` and `end ≥ l`**. The `≤` and `≥` are what make touching stretches join.
- Those stretches are **next to each other** on the board: a run of consecutive stretches. If two stretches join the report, every stretch between them lies inside `[l, r)` and joins too.
- The joined stretch is `[min(l, first start), max(r, last end))`. The **max** matters: a report can end inside a stretch.

Why is the run consecutive? Take two stretches `A` and `C` that both join the report, and a stretch `B` between them. `B` starts after `A` starts and ends before `C` ends. Since `A` joins, `A`'s start is `≤ r`, and `B`'s start is larger but still before `C`'s start, which is `≤ r`. Since `C` joins, `C`'s end is `≥ l`, and `B`'s end is after `A`'s end, which is `≥ l`. So `B` has `start ≤ r` and `end ≥ l`: it joins. No gaps in the run.

So the count changes by `1 − (stretches joined)` and the total changes by `(new length) − (sum of the joined lengths)`. We never need to look at the other stretches.

Does the board rule survive each report? It must, or the next report's binary search and walk would be wrong. Before the report, the stretches are disjoint, sorted and not touching. The report removes one consecutive run and puts back one stretch that covers the run and the report. Could the new stretch touch a stretch that was not in the run? A stretch on the left that was not joined has `end < l`, and it also ends before the first stretch of the run begins (the board rule), so it ends strictly before the new stretch starts. A stretch on the right that was not joined has `start > r`, and it also starts after the last stretch of the run ends, so it starts strictly after the new stretch ends. The gaps stay real gaps, and the board rule holds after the report too. This "the rule holds before, so it holds after" check is how you trust any structure that is updated step by step.

### Brute force

The first correct idea uses the lesson's merge, again and again: after each report, sort all reports so far and merge them.

```python
def flood_reports(reports):
    res = []
    for k in range(len(reports)):
        merged = []
        for l, r in sorted(reports[:k + 1]):
            if merged and l <= merged[-1][1]:          # overlaps or touches: join
                merged[-1][1] = max(merged[-1][1], r)
            else:
                merged.append([l, r])
        res.append((len(merged), sum(r - l for l, r in merged)))
    return res
```

This is our `brute.py`. It is correct, because every merge starts from scratch with the right rule (`<=` for touching, `max` for the end). But report `k` costs a sort of `k` items. Over all reports that is about `n^2 log n / 2`, several billion steps for `2 · 10^4` reports.

What is wasted? After report 100, the board has the same stretches as after report 99, except near the new report. The brute force throws the whole board away and builds it again from all 100 reports. It also sorts reports that were merged long ago, even though their merged form is already known.

A middle step is to keep the **merged** board in a sorted list and, for each report, insert it at its place and run the merge pass over the whole list. That avoids the sort, but each report still walks the whole board: `O(n)` per report, `O(n^2)` in all. Better, still wasteful: the walk looks at hundreds of stretches that the report does not touch.

### Optimal

Keep the board in an **ordered structure keyed by start**: `std::map<int, int>` in C++, `TreeMap<Integer, Integer>` in Java, or two sorted lists `starts` and `ends` in Python, C and JavaScript. For each report:

```text
find hi = the number of stretches with start <= r              # binary search
lo = hi
while lo > 0 and ends[lo - 1] >= l: lo -= 1                    # walk left over the joined run
if lo < hi:
    l = min(l, starts[lo])
    r = max(r, ends[hi - 1])                                   # the run's last end is its largest
    total -= sum of lengths of stretches lo .. hi - 1
    remove stretches lo .. hi - 1
insert [l, r) at position lo
total += r - l
answer (number of stretches, total)
```

Why can the walk stop at the first stretch with `end < l`? Because the ends are sorted (the board rule). Every stretch further left ends even earlier, so none of them reach `l`.

Why is it fast? Each step of the walk removes one stretch. Every stretch is created once (by one report) and removed at most once, so over the whole day there are at most `n` removals, whatever the reports look like. That is the same amortized counting as in the lesson's merge pass: the total work is the number of things created plus the number of things destroyed. With a balanced tree (`map`, `TreeMap`), each find, insert and remove costs `O(log n)`, so the whole day costs `O(n log n)`.

Let's count it on the first sample. Six reports create six stretches. The removals are: none, none, two (report 3), none, two (report 5), one (report 6). That is five removals in all, fewer than six. However the reports are arranged, the removals can never pass the number of stretches ever created, which is `n`. A single report may remove many, but then the reports before it must have created them, one each.

With plain sorted lists, the binary search is `O(log n)`, but inserting into the middle of a list moves the elements after it, up to `O(n)` per report. For `2 · 10^4` reports that is at most about `2 · 10^8` element moves, done by one fast block copy (`memmove`); in practice it takes a fraction of a second. We use lists in Python, C and JavaScript because they have no built-in balanced tree, and we say so honestly in the complexity section.

Let's run it by hand on the first sample, from index 0:

```text
report     hi (starts <= r)   walk left (ends >= l)       joined           board after        count  total
[10, 20)   0                  none                        -                [10,20)            1      10
[30, 40)   1                  [10,20): 20 >= 30? no       -                [10,20) [30,40)    2      20
[20, 30)   2                  [30,40): 40 >= 20 yes       [10,20) [30,40)  [10,40)            1      30
                              [10,20): 20 >= 20 yes
[50, 60)   1                  [10,40): 40 >= 50? no       -                [10,40) [50,60)    2      40
[5, 55)    2                  [50,60): 60 >= 5 yes        [10,40) [50,60)  [5,60)             1      55
                              [10,40): 40 >= 5 yes
[12, 18)   1                  [5,60): 60 >= 12 yes        [5,60)           [5,60)             1      55
```

Look at report `[20, 30)`. `hi` counts stretches with `start ≤ 30`: `[10, 20)` and `[30, 40)`, so `hi = 2`; the start 30 counts because the stretch **touches** the report's end. Then the walk checks ends: `40 ≥ 20` and `20 ≥ 20`; the second check passes because `[10, 20)` **touches** the report's start. Both touching rules live in these two comparisons.

Look at report `[12, 18)` too. The joined run is `[5, 60)`, so `l = min(12, 5) = 5` and `r = max(18, 60) = 60`. The `max` keeps the stretch whole. The total goes down by 55 and up by 55: no change.

Now the second sample:

```text
report      joined                  board after          count  total
[0, 100)    -                       [0,100)              1      100
[10, 20)    [0,100)                 [0,100)              1      100
[200, 300)  -                       [0,100) [200,300)    2      200
[99, 201)   [0,100) [200,300)       [0,300)              1      300
```

A **wrong turn** worth seeing: "a new report can only meet its neighbours, so check the stretch just before it and the stretch just after it". That is true for a short report, and false for a long one: `[0, 7)` over `[0, 1) [2, 3) [4, 5) [6, 7)` meets four stretches. Checking two neighbours leaves the middle ones on the board, counted twice in the total. The lesson: when a new item can swallow a whole run of old ones, loop until the run ends; never assume a fixed number.

A second, quieter wrong turn sits in the binary search. If `hi` is found with a **lower** bound (`start < r`), a stretch that starts exactly at `r` is not in the run, so the report `[20, 30)` would join `[10, 20)` but not `[30, 40)`. The board would then hold `[10, 30)` and `[30, 40)`, two stretches that touch, and the board rule is broken for every later report. One wrong comparison does not only spoil one line of output; it plants a broken board that spoils the lines after it. That is why the stress test compares every line, not just the last one.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Does `hi` count stretches with **`start ≤ r`** (an upper bound), so a stretch starting exactly at `r` joins? Yes.
- Does the walk use **`end ≥ l`**, so a stretch ending exactly at `l` joins? Yes.
- Is the new end **`max(r, last joined end)`**, not `r`? Yes.
- Is the total updated by **subtracting** every joined length and **adding** the new length, so nothing is counted twice? Yes.
- Is a line printed even when the report changes nothing? Yes, one line per report.

In C++ we walk with `prev(it)` from `upper_bound(r)` and erase as we go; `erase` returns the iterator after the erased one, which is exactly the next place to look from. In Java, `floorEntry(r)` gives the stretch with the largest start `≤ r`; we remove it while its end is `≥ l` and ask again. In Python we use `bisect_right` and slice deletion `del starts[lo:hi]`. In C we use `memmove` to close the gap and open a slot. In JavaScript, `splice(lo, hi − lo, l)` removes the run and inserts the new stretch in one call.

Why two lists in Python, `starts` and `ends`, instead of one list of pairs? Because `bisect_right` needs a list of single numbers to search. With one list of pairs, searching for `(r, something)` works too, but the second part of the pair then decides ties in a way that is easy to get wrong. Two parallel lists keep the search simple: `starts` is searched, and `ends` is read at the same index.

[[code-tabs]]

> **Note:** In C++ never erase a map element and then use the same iterator again. `it = blocks.erase(p)` takes the safe iterator that `erase` returns. Writing `blocks.erase(p); p--;` reads freed memory, a bug that may pass small tests and crash on big ones.

The `main` part reads `n`, then `n` reports, and prints one line `count total` per report, collected and written once at the end.

## Testing / Reflection

Let's watch the first sample: the board after each report.

[[visual:flood-board-dry-run]]

### What is the time complexity?

With a balanced tree, each report costs one search, `O(log n)`, plus `O(log n)` for each stretch it removes and for the one it inserts. Every stretch is removed at most once, so the whole day costs **`O(n log n)`**. With sorted lists, the searches are the same, but each insert or delete can move up to `n` elements, so the worst case is `O(n^2)` element moves, which are cheap block copies.

```text
method                              n = 2 * 10^4
sort + merge again after each       about 3 * 10^9 steps
merged list + full pass each time   about 2 * 10^8 steps
ordered map, walk only the run      about 3 * 10^5 steps
```

### What is the space complexity?

`O(n)` for the board: there are never more stretches than reports.

### How to check an answer by hand

After any report, the board can be checked with the lesson's merge: sort the reports so far, merge with `<=`, and compare. Two quick checks need even less work. The count can go up by **at most one** per report, because one report adds at most one new stretch. And the total can **never go down**, because water never dries. If your output ever shows the count jumping by 2 or the total falling, the bug is in the join, not in the printing.

### Interesting observations

- The board after the last report is exactly what the lesson's merge gives on all reports. The online method just reaches the same board step by step.
- The order of the reports changes the answers along the way, but not the final line.
- The count can fall by a lot in one step (one report swallowing many stretches), but it can only rise by one.
- A report that lands entirely inside a stretch costs one search and one tiny walk, and changes nothing. Days with many such reports are the fastest.
- The worst day for the sorted-list version is reports coming in falling order and all apart: every insert goes to the front and moves the whole list. Our tests include that day.
- If reports could also **remove** track (water going down), the board rule would still hold, but one removal can split one stretch into two. A remove is then "cut the stretch that contains `[l, r)` into a left part and a right part", the lesson's remove step.
- The two comparisons are the only place that knows the track is half-open and that touching joins. If the problem said touching stretches stay apart, both would become strict: `start < r` and `end > l`. If the points were whole metres with both ends included, touching would mean `start ≤ r + 1` and `end ≥ l − 1`.
- The count after a report is never more than the number of reports so far, and the total is never more than the sum of the report lengths so far. Both are easy bounds to test an output against.

### Common mistakes

- Joining only real overlaps (`start < r` and `end > l`), so touching stretches stay apart.
- Setting the joined end to `r` instead of the largest end, so a report inside a stretch cuts it short.
- Joining only the nearest stretch on each side, so a long report leaves stretches inside it.
- Forgetting to subtract the lengths of the joined stretches, so the total counts the same track twice.
- Finding the run with a lower bound on the starts, so a stretch that starts exactly at `r` is left out and two touching stretches stay on the board.
- Erasing from a map and then moving the old iterator in C++.
- Merging all reports again after every report: correct, but `O(n^2 log n)`.

How sure can we be? A **stress test**: thousands of random days with up to 10 reports on points 0 to 20, many of them touching or nested, comparing every line with the brute force that merges from scratch. The touching bug fails within a few days, the `max` bug within a few dozen.

### Edge cases our tests check

One report; two reports that touch; a report inside a stretch; a report that swallows many stretches at once; a report that bridges two stretches by one metre on each side; the same report again; reports at points 0 and `10^9`; `2 · 10^4` reports that are all apart and come in falling order; days where long reports keep swallowing short ones; `2 · 10^4` reports, where merging everything after every report is too slow.

### Interview follow-ups

- "Also print the longest flooded stretch after each report." Keep a multiset of lengths next to the board, removing the lengths of joined stretches and adding the new one; the largest is at its end.
- "Reports can say a part of the track has dried." Split the stretch that contains the dried part, as in the lesson's remove; the board rule still holds, and each operation still touches only a run of stretches.
- "Answer questions like 'is point `p` flooded?' between reports." Find the stretch with the largest start `≤ p` (one `floorEntry` or one binary search) and check whether its end is `> p`.
- "There are `10^6` reports." The tree version is still fine; the list version's moves become too many in the worst case, so switch to a tree (or, in Python, a sorted-list library or a union-find over compressed points if all reports are known in advance).
- "All reports are known in advance; only the final board is needed." Then just sort once and merge once, `O(n log n)`; the online structure is not needed.
- "Two stretches join if the gap between them is at most `g` metres." Change both comparisons: `start ≤ r + g` and `end ≥ l − g`. Everything else stays.
- "Print the stretches themselves after the last report." Walk the map or the lists in order and print each start and end; they come out sorted, with no extra work.
- "Each report also has a time, and the board must show only the flooding of the last hour." Now stretches expire, and one expiry can split a stretch into pieces. Keep every report with its time, and rebuild only the affected part of the board, or use a segment tree over compressed points that counts how many live reports cover each piece.

**Reflection links a new idea to an old one: the lesson merged a whole list once, sorted by start; here the merged list itself is kept, sorted, and each new report only cuts out the run of stretches it touches and puts back one, so the same merge rule (`<=` to join touching, `max` for the end) now runs in pieces, and amortized counting shows the pieces add up to one merge.**
