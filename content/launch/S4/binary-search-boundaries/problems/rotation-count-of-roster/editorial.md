## Problem

**A list of `n` different numbers was in increasing order, and then its last element was moved to the front `k` times, with `0 ≤ k < n`. Given the list as it is now, find `k`.**

```
Input:
2
7
34 40 47 12 15 21 30
3
5 8 13

Output:
3
0
```

The first chart was `12 15 21 30 34 40 47`. Night 1 moved 47 to the top, night 2 moved 40, night 3 moved 34. So it turned 3 times. The second chart is still in increasing order: it turned 0 times.

## Understand The Problem

Let's not jump to code. Let's first see what a turn does to the chart, on paper.

Take the chart `3 8 11 15` and turn it, one night at a time:

```
k = 0:  3  8 11 15
k = 1: 15  3  8 11
k = 2: 11 15  3  8
k = 3:  8 11 15  3
```

Look at where the smallest number, 3, is: index 0, then 1, then 2, then 3. **Every turn pushes the smallest number 1 place down.** So after `k` turns it sits at index `k`. The whole problem is: **find the index of the smallest number.**

And `k = 4` would bring the chart back to `3 8 11 15`, the same as `k = 0`. That is why the statement says `k < n`: otherwise the answer would not be unique.

The details that decide the output:

- **Indexes here are 0-based in the answer.** A chart that never turned prints 0, so `k` is exactly the 0-based index of the smallest number. No `+ 1`.
- **The turn is to the right:** the last line goes to the top. If you mix it up with a left turn, you print `n - k` instead.
- **A chart can be not turned at all.** Then it is plain increasing, and the answer is 0.
- **A chart can have 1 line.** Then `k` must be 0.
- **There are `T` charts,** and the answer for each goes on its own line.

The shape of the solution, before we know it:

```
read T charts -> for each chart: index of the smallest number -> print it
```

> **Note:** When a problem describes an operation repeated `k` times, write a tiny case after 0, 1, 2 and 3 steps before you think about code. The pattern (here, "the smallest number moves 1 place per turn") is usually visible in 4 lines of paper.

### Questions about the input

- How many charts? **From 1 to 10^4.**
- How long is a chart? **From 1 line.** The total over all charts is at most 10^5.
- Are the numbers different? **Yes,** within a chart. That makes the smallest number unique.
- How big is a number? **From 1 to 10^6.** An `int` is enough.
- Is every chart really a turned increasing list? **Yes,** the statement promises it.

### Questions about the output

- What is printed? **1 number per chart, `k`.**
- What is the smallest possible answer? **0,** for a chart that never turned.
- What is the largest? **`n - 1`,** when the smallest number is on the last line.

Short questions, but each one changes the code: no `+ 1`, no `n - k`, and the cases `k = 0` and `k = n - 1` must both work.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `34 40 47 12 15 21 30` → 3, and `5 8 13` → 0.

**Why this example?** The first chart is turned in the middle, so it has a real "front part" and a real "turned part". The second chart is not turned at all, the case that breaks the most common shortcut. Both are small enough to do in your head.

**Example 2:** `42` → 0, and `9 2 4 7` → 1.

**Why this example?** A chart of 1 line is the smallest input. `9 2 4 7` turned once: only 1 number moved to the top.

**Example 3:** `11 14 17 20 25 3` → 5.

**Why this example?** The smallest number is on the last line, so `k = n - 1`, the largest allowed answer. A search that never checks the last line misses it.

Let's start from index 0 on the first chart of Example 1 and just walk:

- index 0: 34.
- index 1: 40, bigger.
- index 2: 47, bigger.
- index 3: 12, **smaller than the number before it.** This is the drop.
- index 4: 15, index 5: 21, index 6: 30, rising again.

The smallest number is 12, at index 3. That walk is the brute force: look at every number, keep the index of the smallest.

Now look at the chart as 2 parts:

```
index:   0  1  2 | 3  4  5  6
number: 34 40 47 | 12 15 21 30
        front     turned part
```

Observations:

- **The front part came from the bottom of the old chart,** so every number in it is bigger than every number in the turned part.
- **The last number, 30, belongs to the turned part** (or, if the chart never turned, it is the largest number of all).
- So **every number in the front part is bigger than the last number,** and **every number from the smallest on is at most the last number.**
- That means `a[i] <= a[n - 1]` is **false, false, false, then true, true, true, true**. A monotone predicate. The first true is at index 3, the smallest number.

That is exactly the shape the lesson's first-true template finds.

### Brute force

The plain way looks at every number.

```
best = 0
for i = 1 to n - 1:
    if a[i] < a[best]: best = i
print best
```

This is clearly correct: the smallest number sits at index `k`, and this loop finds the index of the smallest number.

How slow is it? It is O(n) per chart, so O(10^5) in total. **That is fast enough here,** because reading the chart already costs O(n). We still write the binary search, for 2 reasons. First, it is the skill this chapter teaches, and the next problems use the turn point as a step inside a bigger search, where O(n) per question is too slow. Second, when the chart is already in memory and many questions come about it, finding the turn in O(log n) is what keeps them fast. The brute force is our `brute.py`, and it checks every test.

### Optimal

We search for the first index where `a[mid] <= last` is true, with `last = a[n - 1]`. We use the **one template** from the lesson.

```
last = a[n - 1]
ans = n - 1                 // the last line is always true
lo = 0, hi = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= last: ans = mid, hi = mid - 1
    else:              lo = mid + 1
print ans
```

When `a[mid] <= last` is true, `mid` is the smallest number or somewhere after it, so the answer is `mid` or to its left: we write it down and move `hi`. When it is false, `mid` is in the front part, so the answer is to its right: we move `lo`.

The default `ans = n - 1` is safe because the last line always satisfies `a[n - 1] <= a[n - 1]`. The loop always finds at least that.

Let's walk the first chart of Example 1, with `last = 30`:

- `lo = 0, hi = 6`, `mid = 3`, 12 `<= 30`: true. `ans = 3`, `hi = 2`.
- `lo = 0, hi = 2`, `mid = 1`, 40 `<= 30`: false. `lo = 2`.
- `lo = 2, hi = 2`, `mid = 2`, 47 `<= 30`: false. `lo = 3`.
- `lo = 3 > hi = 2`: stop. Print 3.

The second chart, `5 8 13`, with `last = 13`:

- `lo = 0, hi = 2`, `mid = 1`, 8 `<= 13`: true. `ans = 1`, `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, 5 `<= 13`: true. `ans = 0`, `hi = -1`.
- Stop. Print 0.

And Example 3, `11 14 17 20 25 3` with `last = 3`: every number except the last is above 3, so every look goes right, and the loop ends with the default `ans = 5`. Correct.

Example 2's second chart, `9 2 4 7`, with `last = 7`:

- `lo = 0, hi = 3`, `mid = 1`, 2 `<= 7`: true. `ans = 1`, `hi = 0`.
- `lo = 0, hi = 0`, `mid = 0`, 9 `<= 7`: false. `lo = 1`.
- Stop. Print 1.

And the chart of 1 line, `42`, has `lo = hi = 0`, `mid = 0`, and 42 `<= 42` is true, so it prints 0 after 1 look. The template needs no special case for `n = 1`.

You can also check any answer by hand: move the top `k` lines back to the bottom, and the chart must be increasing. For the first chart of Example 1, moving 34, 40 and 47 down gives `12 15 21 30 34 40 47`. If your `k` leaves a drop somewhere, it is wrong.

**Why is it correct?** Let the smallest number be at index `k`. For `i < k`, `a[i]` is in the front part, which holds the largest numbers of the old chart, and the last number is in the turned part, so `a[i] > a[n - 1]`. For `i ≥ k`, the numbers rise from the smallest up to `a[n - 1]`, so `a[i] <= a[n - 1]`. So the predicate is false exactly on `0..k - 1` and true exactly on `k..n - 1`, and the first-true loop returns `k`. When `k = 0` the predicate is true everywhere and the loop slides left to 0. When `k = n - 1` only the last index is true and the default catches it.

Now the tempting wrong turns.

The first is to **compare with the first number instead of the last**. It feels natural: "the turned part is the part smaller than `a[0]`". On Example 1's first chart it works: 12, 15, 21 and 30 are below 34, and the first of them is at index 3. **But this gives the wrong answer!** On the second chart, `5 8 13`, no number is below 5, so the search finds nothing. If its "not found" default is `n`, as with library searches, it prints 3 instead of 0. The lesson: **pick the reference number so that the predicate is true somewhere in every case.** The last number is always in the turned part, even when the chart never turned. The first number is in the front part only when the chart turned; when it did not, nothing is below it.

The second wrong turn is a **strict comparison**, `a[mid] < last`, started with `ans = 0`. Every number in the turned part except the last one is strictly smaller than the last one, so most charts still work. But when the smallest number is the last number itself (`k = n - 1`, Example 3), nothing is strictly smaller, the loop never writes `ans`, and it prints 0. Use `<=`, so the last line is always true.

The third wrong turn is the **direction**. If you think of the turn as "the first line goes to the bottom", you count `n - k` turns. On Example 1 that prints `7 - 3 = 4`. Read the operation again: the **last** line goes to the **top**. Check it on `3 8 11 15` → `15 3 8 11`: the smallest number moved from index 0 to index 1 after 1 turn, so `k` is the index.

> **Note:** The rotated-search family has 2 reference points, `a[0]` and `a[n - 1]`, and the choice matters. `a[mid] <= a[n - 1]` works for every `k`, including 0. `a[mid] >= a[0]` describes the front part instead, and the front part is empty when `k = 0`. When in doubt, test your condition on a chart that was not turned.

**C++: the turn of 1 chart.**

```cpp
int last = a[n - 1];
int ans = n - 1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= last) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
out += to_string(ans) + "\n";
```

**Java: the same.**

```java
int last = a[n - 1];
int ans = n - 1;
int lo = 0, hi = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= last) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
out.append(ans).append('\n');
```

The C++ library can do the same search: `partition_point(a.begin(), a.end(), [&](int v) { return v > last; })` returns the first element for which "bigger than the last" stops being true, which is index `k`. It is the same first true, written as a predicate.

## Writing The Solution

If the example and the condition are clear, this part is short. Sanity checks first:

- Is the condition `a[mid] <= a[n - 1]`, with `<=` and the **last** number?
- Does `ans` start at `n - 1`, a line that is always true?
- Does a true move `hi = mid - 1`, and a false move `lo = mid + 1`?
- Is the printed answer the 0-based index itself, with no `+ 1` and no `n -`?
- Does the loop over the `T` charts read `n` again for each chart?
- Is the output collected in 1 buffer, since there can be 10^4 lines?

[[code-tabs]]

All 5 programs read each chart, take its last number as the reference, and run the first-true search for `a[mid] <= last` with the default `n - 1`. C++ uses `ios::sync_with_stdio(false)`, Java reads with the `In` class and builds the output in a `StringBuilder`, and Python reads all tokens at once.

## Testing / Reflection

Let's run the code on Example 1 and watch the search find the drop.

[[visual:duty-turn-dry-run]]

In the first chart the first look, index 3, is already in the turned part, so the search moves left. Indexes 1 and 2 are in the front part, so it moves right twice and stops with 3. In the second chart every look is true, and the search slides left to index 0.

**Time complexity:** O(log n) per chart for the search, plus O(n) to read it. Over all charts that is O(sum of n) for reading and at most about `17` looks per chart for `n = 10^5`.

**Space complexity:** O(n) for the chart being read.

Interesting observations:

- **A turned sorted list is 2 sorted runs,** and every number in the first run is bigger than every number in the second.
- **The turn point is a first true.** `a[i] <= a[n - 1]` splits the 2 runs exactly.
- **Compare with the last element, not the first.** The last element is always in the second run, even when the first run is empty.
- **The number of turns is the index of the minimum.** No arithmetic is needed after the search.
- **Distinct numbers matter.** With repeats, a number equal to the last could sit in both runs, and the predicate is no longer monotone; that case needs a slower O(n) worst case, as in `rotated-repeats-exist`.

How we tested it:

- The brute force, the index of the minimum, checked every test.
- Charts that never turned catch the comparison with `a[0]`.
- Charts with the smallest number on the last line catch the strict `<` with `ans = 0`.
- Charts turned 1 time and many times catch `n - k`.
- 10^4 charts of 10 lines and 1 chart of 10^5 lines check the reading loop and the speed.

Common mistakes:

- Comparing with `a[0]` and forgetting the not-turned chart.
- Using `<` instead of `<=`.
- Printing `n - k`, the left-turn count.
- Printing `k + 1`, as if the answer were a line number.
- Forgetting to read a new `n` for each chart.

Related problems in this chapter: `first-and-last-roll-call` (first true and last true on a plain sorted list), `rotated-floor-ceil` (find the turn once, then search both runs), and `rotated-repeats-exist` (a turned list with repeats, where the turn is harder to find).

Interview follow-ups:

- **What if the list was turned to the left `k` times?** Then the smallest number is at index `(n - k) % n`, so `k = (n - index) % n`.
- **What if the numbers can repeat?** `a[mid] == a[n - 1]` no longer tells you which side you are on. Shrink `hi` by 1 in that case; the worst case becomes O(n).
- **How do you search for a value `x` in the turned list?** Find `k`, then binary search in `a[0..k - 1]` or in `a[k..n - 1]`, depending on how `x` compares with `a[n - 1]`.
- **How do you find the largest number?** It sits just before the smallest one, at index `(k - 1 + n) % n`.
- **What if the chart is too long to read, and you can only ask for the number on line `i`?** The search never needs the whole chart: it asks for about 60 lines even when `n` is 10^18. In Java use `long` for `lo`, `hi` and `mid` then, because the indexes no longer fit in an `int`.
- **Can you undo the turns in place?** Reverse the 2 runs and then the whole list, 3 reversals in O(n).

**Revision card:** turns = index of the minimum; first true of `a[mid] <= a[n - 1]` (`ans = mid`, `hi = mid - 1`), default `n - 1`; works for `k = 0` and `k = n - 1`.

**A turned sorted list still has a clean boundary: choose the reference number that is on the right side in every case, and the first-true template finds the turn.**
