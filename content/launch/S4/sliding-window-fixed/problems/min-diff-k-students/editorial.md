## Problem

**Given the heights `h[1..n]` of `n` cadets and a number `k`, pick exactly `k` cadets so that the tallest minus the shortest is as small as possible, and print that smallest spread.**

```
Input:
7 3
1520 1610 1490 1575 1700 1530 1600

Output:
35
```

Sorted, the heights are `1490 1520 1530 1575 1600 1610 1700`. The 3 cadets of heights 1575, 1600 and 1610 give a spread of `1610 - 1575 = 35`, and no 3 cadets do better.

## Understand The Problem

Let's not jump to code. The words "window" and "in a row" do not appear in the statement at all, and that is the first thing to notice: the cadets can be picked from anywhere.

- **The input** is a list of `n` heights in millimetres, in the order they were measured. Some heights can repeat.
- **A row** is any `k` of the `n` cadets. They do not have to be neighbours in the list.
- **The spread** of a row is its tallest height minus its shortest height. It is never negative.
- **The output** is 1 number: the smallest spread over all possible rows of `k`.

Here is Sample 1, in the input order and sorted:

| input order | 1520 | 1610 | 1490 | 1575 | 1700 | 1530 | 1600 |
|---|---|---|---|---|---|---|---|
| sorted | 1490 | 1520 | 1530 | 1575 | 1600 | 1610 | 1700 |

The best row, `1575, 1600, 1610`, is spread out in the input: positions 4, 7 and 2. In the sorted row it is 3 neighbours: positions 4, 5 and 6. That is the whole idea of this problem in 1 picture.

> **Note:** In an interview, ask whether the order of the input matters. "Pick `k` students" and "pick `k` students standing next to each other" sound alike, but the first lets you sort and the second does not. Here the order does not matter, because the row is chosen fresh.

The shape of the solution, before we know it:

```
read n, k and h[1..n] -> sort h -> look at every k heights in a row -> print the smallest (last - first)
```

### Questions about the input

- How many cadets? **From 1 to 1.5 · 10^5.**
- How many in the row? **From 1 to `n`.** With `k = 1` the answer is 0; with `k = n` every cadet is in the row.
- How tall? **From 1000 to 2000 millimetres.** So every spread is between 0 and 1000.
- Can heights repeat? **Yes,** and 2 equal heights in a row give spread 0.
- Is the list sorted? **No,** the heights come in the order they were measured.

### Questions about the output

- How many numbers? **Exactly 1.**
- Can it be 0? **Yes:** `k = 1`, or `k` cadets of the same height.
- How big can it get? At most `2000 - 1000 = 1000`. An `int` is plenty; no overflow here.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, `k = 3` → `35`.

**Why this example?** The best 3 cadets are scattered in the input, so any idea that keeps the input order fails. It is small enough to try every row in the head, and its answer comes from a window in the middle of the sorted list, not at either end.

**Example 2:** `1600 1450 1600 1720 1449`, `k = 2` → `0`.

**Why this example?** 2 cadets have the same height. The answer 0 is the smallest possible, and it only appears because duplicates are allowed. Also, `1450` and `1449` differ by just 1, but the 2 equal heights beat them.

**Example 3:** `1800 1200 1500`, `k = 3` → `600`.

**Why this example?** With `k = n` there is only 1 possible row, everyone. The answer is the full spread of the list. A solution that uses a window of `k + 1` finds no window at all here.

**Example 4:** `1900 1500 1100 1505 1502`, `k = 3` → `5`.

**Why this example?** The 3 close heights, 1500, 1505 and 1502, are not neighbours in the input. Sliding a window over the input order gives 405; the right answer is 5.

Let's start with the plain question: which rows of 3 are there in Example 1? With 7 cadets there are `C(7, 3) = 35` rows. Trying them all by hand is slow, so let's think instead.

**Fix the shortest cadet of the row.** Say the shortest is the cadet of height 1575. Then the other 2 cadets must be at least 1575 tall. Among those, which 2 should we take? The spread is "tallest minus 1575", so we want the tallest to be as short as possible. That means taking the 2 smallest heights that are at least 1575: here 1600 and 1610. Spread 35.

In the sorted list, "the smallest heights at least as tall as `h[i]`" are simply the next ones after `h[i]`. So with `h[i]` as the shortest, the best row is `h[i], h[i + 1], ..., h[i + k - 1]`: `k` neighbours of the sorted list. Its spread is `h[i + k - 1] - h[i]`.

Now let's do Example 1 from index 0 of the sorted list `1490 1520 1530 1575 1600 1610 1700`:

- `i = 0`: `1490 1520 1530` → `1530 - 1490 = 40`. Best = 40.
- `i = 1`: `1520 1530 1575` → `1575 - 1520 = 55`. Best stays 40.
- `i = 2`: `1530 1575 1600` → `1600 - 1530 = 70`. Best stays 40.
- `i = 3`: `1575 1600 1610` → `1610 - 1575 = 35`. Best = 35.
- `i = 4`: `1600 1610 1700` → `1700 - 1600 = 100`. Best stays 35.

There is no `i = 5`: a row starting at 1610 would need 3 cadets, and only 2 heights remain (1610 and 1700). So the starts go from 0 to `n - k = 4`, which is `n - k + 1 = 5` windows. The answer is 35.

Observations:

- **Only the shortest and the tallest matter.** The cadets in the middle do not change the spread at all.
- **After sorting, a best row can always be `k` neighbours.** If a row skips a height between its shortest and its tallest, swapping that height in for any middle cadet keeps the same ends, so the spread does not grow.
- **In a sorted window the ends are the extremes.** The shortest is the first element and the tallest is the last, so a window's spread costs O(1).
- **There are `n - k + 1` windows,** starting at index 0 through `n - k`.
- **Duplicates need no special care.** Equal heights sit next to each other after sorting, and a window over them has spread 0.

**A wrong turn first.** The chapter is about sliding windows, so the hand slides one over the input as it is. On Example 1 the windows of 3 in input order are `1520 1610 1490` (spread 120), `1610 1490 1575` (120), `1490 1575 1700` (210), `1575 1700 1530` (170) and `1700 1530 1600` (170). The smallest is 120. **But this gives the wrong answer!** The answer is 35. The 3 cadets of the best row stand at positions 4, 7 and 2 of the list, and no window of the input order holds all of them. **Lesson: a window only makes sense on an order where the things you want are neighbours. When the order of the input carries no meaning, sort first, and then slide.**

**A second wrong turn.** After sorting, someone writes the spread as `h[i + k] - h[i]`, because "the window is `k` long, so it goes from `i` to `i + k`". On Example 1 that compares 4 heights at a time: `1575 - 1490 = 85`, `1600 - 1520 = 80`, `1610 - 1530 = 80`, `1700 - 1575 = 125`. The smallest is 80. **But this gives the wrong answer!** A window of `k` items that starts at `i` ends at `i + k - 1`. `h[i + k]` is the first item after the window. **Lesson: a window of `k` starting at `i` covers `[i, i + k - 1]`. Check it with `k = 1`: the window is just `[i, i]`, and its spread must be 0.**

**A third wrong turn.** Someone writes `int best = 0;` and then keeps `best = min(best, diff)`. Every spread is at least 0, so the minimum never moves, and the code prints 0 for every test. **But this gives the wrong answer!** For Example 1 it prints 0 instead of 35. **Lesson: a running minimum must start from a real candidate (the first window) or from a value larger than any answer, never from 0.**

### Brute force

The plainest correct way, still without the "neighbours" idea, is the one we used to find it: try every cadet as the shortest.

```
best = infinity
for each cadet i:
    taller = all heights >= h[i], sorted
    if taller has at least k heights:
        best = min(best, taller[k - 1] - h[i])
print best
```

It is correct: some cadet is the shortest of the best row, and for that cadet the best partners are the `k - 1` smallest heights that are at least as tall. (When there are equal heights, the cadet itself is among `taller`, which is fine.) But it collects and sorts up to `n` heights for every cadet: O(n^2 log n), far too slow for `n = 1.5 · 10^5`.

A second brute force is closer to the optimal one: sort first, then for every window of `k` scan all `k` heights to find the tallest and the shortest.

```
sort h
for i = 0 .. n - k:
    lo = hi = h[i]
    for j = i .. i + k - 1:
        lo = min(lo, h[j]); hi = max(hi, h[j])
    best = min(best, hi - lo)
```

This one is correct too, and it shows the cost of not using the sorted order. It does `(n - k + 1) · k` steps. With `n = 1.5 · 10^5` and `k = 75000` that is about `75000 · 75000 ≈ 5.6 · 10^9` steps. In C++ it runs for more than 4 seconds on our largest tests, against a 1 second limit.

Where is the waste? Inside a sorted window, the scan for the tallest always ends at the last element, and the scan for the shortest always ends at the first. The scan computes something we already know.

### Optimal

**Step 1: sort the heights.** O(n log n).

**Step 2: for every start `i` from 0 to `n - k`, the window `h[i..i + k - 1]` has spread `h[i + k - 1] - h[i]`.** No scan: the ends are the extremes.

**Step 3: keep the smallest spread.** Start `best` from the first window, `h[k - 1] - h[0]`, so it is a real value from the start.

```
sort h
best = h[k - 1] - h[0]
for i = 0 .. n - k:
    best = min(best, h[i + k - 1] - h[i])
print best
```

Let's check the 4 examples:

- Example 1: the spreads are 40, 55, 70, 35, 100 → 35.
- Example 2: sorted `1449 1450 1600 1600 1720`, `k = 2`: spreads 1, 150, 0, 120 → 0.
- Example 3: sorted `1200 1500 1800`, `k = 3`: only `i = 0`, spread `1800 - 1200 = 600`.
- Example 4: sorted `1100 1500 1502 1505 1900`, `k = 3`: spreads 402, 5, 398 → 5.

All 4 match.

**Why is it correct? A proof with indexes.** Number the cadets by their place in the sorted list, 0 to `n - 1`. Take any row of `k` cadets, and let `i` be the smallest sorted index in the row. Then `h[i]` is the row's shortest height. The other `k - 1` cadets of the row have `k - 1` different sorted indexes, all bigger than `i`. `k - 1` different whole numbers bigger than `i` cannot all be below `i + k - 1`: at least 1 of them is `i + k - 1` or more. Since the list is sorted, that cadet is at least `h[i + k - 1]` tall, so the row's tallest is at least `h[i + k - 1]`. So the spread of the row is at least `h[i + k - 1] - h[i]`, the spread of the window that starts at `i`. In words: **every row is at least as wide as some window, and every window is itself a row.** So the smallest window is the smallest row.

Notice what the proof does with equal heights: they get different sorted indexes, so 2 cadets of 1600 mm are 2 different positions, and a window over them has spread 0. Nothing special is needed.

**The swap argument, the same idea in pictures.** Take a row with shortest `a` and tallest `b`. If some height in the sorted list between `a` and `b` is not in the row, put it in place of any cadet who is neither `a` nor `b`. The ends stay, the spread stays. Doing this again and again packs the row into neighbours of the sorted list without ever making it worse.

An easier way to say the same thing: **for a fixed shortest cadet, the best partners are the next `k - 1` heights in sorted order.** Any other choice can only make the tallest taller.

Let's also walk Example 2 slowly, because duplicates are where people get nervous. Sorted: `1449 1450 1600 1600 1720`, `k = 2`, so the windows start at 0, 1, 2 and 3:

- `i = 0`: `1449 1450` → `1450 - 1449 = 1`. Best = 1.
- `i = 1`: `1450 1600` → 150. Best stays 1.
- `i = 2`: `1600 1600` → 0. Best = 0.
- `i = 3`: `1600 1720` → 120. Best stays 0.

The 2 cadets of 1600 mm were at positions 1 and 3 of the input, with 1450 between them. After sorting they are neighbours, and the window finds them.

**What does the window "slide"?** Nothing has to be added or removed here, because the spread is not a sum: it only looks at the 2 ends. The window is still a fixed-size window of `k` positions, and it still moves 1 step at a time from index 0 to `n - k`. The index arithmetic is exactly the lesson's: window `[i, i + k - 1]`, `n - k + 1` windows. What sorting buys us is that the window's maximum and minimum sit at its ends. On unsorted data, the maximum of a sliding window needs a deque (the "window maximum" technique), but here we never need it.

> **Note:** Sorting changes which cadet is at which index, so after sorting you cannot report "cadets 4, 7 and 2" any more. That is fine here, because the output is only the spread. If an interviewer asks for the cadets' original numbers, sort pairs `(height, number)` instead of plain heights.

**C++.**

```cpp
sort(h.begin(), h.end());
int best = h[k - 1] - h[0];
for (int i = 0; i + k - 1 < n; i++) {
    int diff = h[i + k - 1] - h[i];
    best = min(best, diff);
}
cout << best << '\n';
```

**Java.**

```java
Arrays.sort(h);
int best = h[k - 1] - h[0];
for (int i = 0; i + k - 1 < n; i++) {
    int diff = h[i + k - 1] - h[i];
    best = Math.min(best, diff);
}
System.out.println(best);
```

The loop condition `i + k - 1 < n` says "the last index of the window is still inside the array", which is the same as `i ≤ n - k`. Writing it this way keeps the window end visible in the condition. In Java, `Arrays.sort` on an `int[]` is a fast dual-pivot quicksort; the heights are plain `int`, not `Integer`, so there is no boxing.

**Complexity boxes.** The first brute force is O(n^2 log n), the second O(n · k) after sorting. What could be better? We need to know which heights are close to which, and that is exactly what sorting gives, in O(n log n). After that, O(1) per window and O(n) for all of them. Could we skip the sort? Since every height is between 1000 and 2000, a counting sort over 1001 buckets would sort in O(n + 1001), and the windows could then be walked over the counts. That is a nice trick for this range, but O(n log n) for `n = 1.5 · 10^5` is already far under the limit, so the plain sort is the clear choice.

## Writing The Solution

The program is 3 lines of logic: sort, loop, minimum. Sanity checks first:

- Are the heights sorted before the loop?
- Is the window's last index `i + k - 1` (not `i + k`, not `i + k - 2`)?
- Does the loop run for `i = 0 .. n - k` inclusive, so the last window counts?
- Is `best` started from the first window (or a huge value), not from 0?
- Does `k = n` give 1 window and `k = 1` give spread 0?
- In JavaScript, is the sort numeric?

**The 2 extreme values of `k`, run through the loop.** With `k = 1`, `best` starts at `h[0] - h[0] = 0`, the loop runs `i = 0 .. n - 1`, and every `diff` is `h[i] - h[i] = 0`: the answer is 0, as it must be, because 1 cadet alone has no spread. With `k = n`, `best` starts at `h[n - 1] - h[0]`, the loop runs only for `i = 0` (because `0 + n - 1 < n` but `1 + n - 1 < n` is false), and the answer is the full range of the list. Both cases come out of the general code without an `if`, which is a good sign that the loop bounds are right. A version with `h[i + k]` fails exactly here: for `k = n` the index `0 + n` is outside the array, so its loop never runs and it prints whatever `best` started with.

**The JavaScript trap.** `[1520, 1000, 999].sort()` sorts as strings and gives `[1000, 1520, 999]`. With heights of 4 digits it would happen to work, but the habit is dangerous. Our JavaScript reference puts the heights in an `Int32Array`, whose `sort()` is numeric; with a plain array, write `sort((a, b) => a - b)`.

**About the input size.** The largest tests have 1.5 · 10^5 heights, about 750 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java the small `In` class with a `BufferedReader` and a `StringTokenizer`.

**Test it against the brute force.** A stress loop with `n ≤ 8`, heights from a small range (so duplicates are common) and random `k` compares the sorted window with the "every cadet as the shortest" brute force. It finds the missing sort almost at once, and the `k + 1` window too.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `k` and the heights, sort, start `best` from the first window, and take the minimum of `h[i + k - 1] - h[i]` over all windows. The C version sorts with `qsort` and a comparator that returns `(x > y) - (x < y)`, which cannot overflow, unlike `x - y` for large values. The JavaScript version sorts an `Int32Array`.

## Testing / Reflection

Let's run the code on Sample 1. We watch the heights get sorted once, and then the window of 3 slide over the sorted list, each spread read from its 2 ends.

[[visual:march-row-dry-run]]

The spreads are 40, 55, 70, 35 and 100, and the best is 35, from 1575 to 1610.

**Time complexity:** O(n log n) for the sort, plus O(n) for the `n - k + 1` windows. For `n = 1.5 · 10^5` that is about `2.5 · 10^6` steps, against about `5.6 · 10^9` for scanning every window.

**Space complexity:** O(n) for the heights. The sort works in place.

Interesting observations:

- **Sorting turns "any `k`" into "`k` in a row".** That is why a window works here even though the statement never says "consecutive".
- **The spread only reads the ends.** So a sorted window costs O(1) without a running sum or a frequency table.
- **The swap argument is the proof.** Replacing a middle cadet with a skipped height between the ends never increases the spread.
- **The answer is bounded by the height range.** With heights from 1000 to 2000, the spread is between 0 and 1000, which is also why a counting sort is possible.
- **Order-free problems invite a sort.** When the input order carries no meaning, sorting first is often the step that makes the rest simple.

How we tested it:

- The brute force, trying every cadet as the shortest, checked every small test.
- Close heights placed far apart in the input (the "cluster" tests, and Examples 1 and 4) catch a window over the unsorted list.
- Tests where `h[i + k]` and `h[i + k - 2]` give different answers from `h[i + k - 1]` catch the window size off by 1, and `k = n` catches the `k + 1` window completely.
- Every sample has a spread above 0, so starting `best` at 0 fails at once.
- All equal heights, many duplicates, `k = 1` and `k = n` check the edges.
- 1.5 · 10^5 heights with `k` near `n / 2` catch scanning every window for its maximum and minimum.

Common mistakes:

- Sliding the window over the input order without sorting.
- `h[i + k] - h[i]` or `h[i + k - 2] - h[i]`: a window of the wrong size.
- Starting `best` at 0, or at a small number like 1000 that is not above every answer.
- Stopping the loop at `i < n - k`, which skips the last window.
- In JavaScript, sorting numbers with the default string sort.

Related problems in this chapter: `k-hour-rain-average` (a plain fixed window over data in time order, where sorting would be wrong), `window-sum-divisible-count` (a running window sum) and `circular-group-ones-swaps` (a window whose size comes from the data).

Interview follow-ups:

- **What if you must also print which cadets to pick?** Sort pairs `(height, original number)`, keep the best start `i`, and print the numbers of positions `i .. i + k - 1`.
- **What if the cadets must also stand next to each other in the queue?** Then you cannot sort; you need the maximum and minimum of every window of the original order, which a monotonic deque gives in O(n).
- **What if you want the largest spread instead?** That is just the full range of any `k`: take the shortest and the tallest overall, and any `k - 2` others, as long as `k ≥ 2`.
- **What if there are 2 rows of `k`, and no cadet can be in both?** Now the windows must not overlap. Compute the best window ending at or before each index and the best starting after it, then combine them, in O(n log n).
- **What if heights arrive one by one and you must answer after each new cadet?** Keep the heights in a sorted structure (a multiset or a balanced tree) and update only the windows around the new height.

**Revision card:** sort; best row = `k` neighbours of the sorted list; spread `h[i + k - 1] - h[i]` for `i = 0 .. n - k`; start `best` from the first window; O(n log n); traps: no sort, window `k ± 1`, `best = 0`, scanning each window.

**When a problem lets you pick any `k` items and only the extremes matter, sort first: the best choice becomes `k` neighbours, and a fixed window over the sorted list finds it.**
