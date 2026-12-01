## Problem

**Given the heights `h[1..n]` of a road that strictly rises to one top and then strictly falls (either part may be empty), print the number of the top marker.**

```
Input:
10
610 680 745 790 820 835 812 760 700 655

Output:
6
```

From marker 1 to marker 6 every step goes up: 610, 680, 745, 790, 820, 835. From marker 6 to marker 10 every step goes down: 812, 760, 700, 655. The highest point is marker 6, with 835.

## Understand The Problem

Let's not jump to code. Let's first be clear about the shape we are given, because the shape is the whole problem.

The markers are numbered **from 1 to `n`**. The road goes **strictly up** until some marker `t`, the top, and then **strictly down** until marker `n`. "Strictly" means no flat steps: 2 neighbouring markers never have the same height. We must print `t`.

The details that decide the output:

- **The rising part can be empty.** Then the road starts at the top, and the answer is 1.
- **The falling part can be empty.** Then the road ends at the top, and the answer is `n`.
- **Both can be empty.** With `n = 1` the only marker is the top.
- **The shape is guaranteed.** We never have to check it or handle a road with 2 tops.
- **We print the marker number, not the height.** And the number is 1-based.

The shape of the solution, before we know it:

```
read h[1..n] -> find the marker where the road stops rising -> print its number
```

### Questions about the input

- How many markers? **From 1 to 5 · 10^4.**
- How high? **From 0 to 10^9 millimetres.** Every height fits in a 32-bit `int`.
- Can 2 neighbours be equal? **No.** Every step is strictly up or strictly down.
- Can the road have 2 tops? **No.** It rises once and falls once.

### Questions about the output

- Is there always a top? **Yes.** Even 1 marker is a top.
- Can there be 2 answers? **No.** Only 1 marker is higher than both its neighbours.
- What if the top is at an end? **Then the answer is 1 or `n`.** Those are normal answers, not special ones.

The last answer is the one learners forget. Keep the 2 ends in mind for the whole editorial.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** heights `610 680 745 790 820 835 812 760 700 655` → `6`.

**Why this example?** It is the usual mountain, with a top in the middle and both sides long enough to see the pattern. It is also our dry run below.

**Example 2:** heights `100 200 300 400` → `4`.

**Why this example?** The falling part is empty. The top is the **last** marker, which has no right neighbour. A solution that assumes the top has 2 neighbours fails here.

**Example 3:** heights `950 900 870 640 10` → `1`.

**Why this example?** The rising part is empty. The top is the **first** marker. Together with Example 2, it checks both ends of the search.

Let's start from marker 1 on Example 1 and walk until the road stops rising:

- Marker 1 to 2: 610 to 680, up.
- Marker 2 to 3: 680 to 745, up.
- Marker 3 to 4: 745 to 790, up.
- Marker 4 to 5: 790 to 820, up.
- Marker 5 to 6: 820 to 835, up.
- Marker 6 to 7: 835 to 812, **down. Stop: the top is marker 6.**

That walk is one brute force. Now let's write, under each marker, whether the road goes **down** right after it. For the last marker there is no next marker; we simply call it "down" too, because the road cannot go any higher there.

```
marker i:     1    2    3    4    5    6    7    8    9   10
height h[i]: 610  680  745  790  820  835  812  760  700  655
down after?:  no   no   no   no   no  yes  yes  yes  yes  yes
```

The answers form **2 blocks**: first only "no", then only "yes". The first "yes" is the top.

Is that true for every road of this shape? Yes. Before the top the road rises, so every marker before `t` has `h[i] < h[i + 1]`: "no". At the top and after it the road falls, so `h[i] > h[i + 1]` for `t ≤ i < n`: "yes". And marker `n` is "yes" by our rule. So the question "where is the top?" becomes **"where is the first 'yes'?"**

Observations:

- **1 look at a marker and its right neighbour tells you which side the top is on.** Going up: the top is further right. Going down: the top is here or to the left.
- **The test "down after `i`" is false, false, ..., true, true.** A list of answers that switches from false to true exactly once is what binary search is made for.
- **We never need the heights to be sorted.** They are not: they go up and then down. What is sorted is the list of yes/no answers.
- **The ends need no special case** if we call marker `n` "down". Example 2 then has the answers no, no, no, yes, and the first "yes" is 4.

> **Note:** Binary search does not need a sorted list of values. It needs a yes/no question about an index whose answers go "no, no, ..., yes, yes" (or the other way round). Find that question, and the search is the same template every time.

### Brute force

The plain way looks at every height and keeps the highest.

```
best = 1
for i = 2 to n:
    if h[i] > h[best]: best = i
print best
```

It is clearly correct: the top is the highest marker, and this finds the highest marker. It does not even use the shape. It takes `n - 1` comparisons, O(n). With `n = 5 · 10^4` that is 5 · 10^4 comparisons, which is quick.

So why do more? Think about what each look costs. Here the heights are already in the input, and reading them is O(n) anyway. But imagine that every height had to be **measured**: a trip up the road with the survey instrument. Then the brute force needs up to 5 · 10^4 trips, and the search below needs about `log2(5 · 10^4) ≈ 16`. The shape of the road is information, and the scan throws it away. Interviewers ask this exact question to see whether you notice that.

### Optimal

We search for the **first marker `i` with `h[i] > h[i + 1]`**, with the chapter's closed template and an answer variable.

Which markers can we test? The test reads `h[i + 1]`, so only markers 1 to `n - 1` have a next marker. Marker `n` is "down" by our rule, and we never test it: we simply start the answer there. If no marker from 1 to `n - 1` goes down, the road rises all the way, and the top is marker `n`.

The **loop invariant**:

- The markers in `[lo, hi]` are not decided yet. Every marker left of `lo` goes up, and every marker right of `hi` (up to `n`) is "down".
- `ans` is the leftmost "down" marker seen so far, and it starts at `n`.

We start with `lo = 1`, `hi = n - 1` and `ans = n`. Each round looks at the middle marker `mid = lo + (hi - lo) / 2`:

- If `h[mid] > h[mid + 1]`, the road goes down after `mid`. So `mid` is at the top or past it, and the top is `mid` or to its left. We save `ans = mid` and look further left with `hi = mid - 1`.
- Otherwise `h[mid] < h[mid + 1]`: the road still rises after `mid`. So `mid` is not the top, and nothing to its left is either. We set `lo = mid + 1`.

The loop runs while `lo ≤ hi`. When it stops, `ans` is the first "down" marker, which is the top. We print it.

There is 1 more thing to check before we trust the code: **is `h[mid + 1]` always a real marker?** Inside the loop `mid ≤ hi ≤ n - 1`, so `mid + 1 ≤ n`. The search never peeks past the last marker. That is exactly why `hi` starts at `n - 1` and not at `n`.

Let's walk Example 1. Heights `610 680 745 790 820 835 812 760 700 655`.

- `lo = 1`, `hi = 9`, `ans = 10`. `mid = 1 + 8 / 2 = 5`. `h[5] = 820`, `h[6] = 835`: going up. `lo = 6`.
- `lo = 6`, `hi = 9`. `mid = 6 + 3 / 2 = 7`. `h[7] = 812`, `h[8] = 760`: going down. `ans = 7`, `hi = 6`.
- `lo = 6`, `hi = 6`. `mid = 6`. `h[6] = 835`, `h[7] = 812`: going down. `ans = 6`, `hi = 5`.
- `lo = 6 > hi = 5`. The loop stops. We print 6.

3 looks, each at 2 heights. Now Example 2, `100 200 300 400`:

- `lo = 1`, `hi = 3`, `ans = 4`. `mid = 2`. 200 to 300, up. `lo = 3`.
- `lo = 3`, `hi = 3`, `mid = 3`. 300 to 400, up. `lo = 4`.
- `lo = 4 > hi = 3`. `ans` was never changed, so we print 4, and we never read a marker 5.

And Example 3, `950 900 870 640 10`:

- `lo = 1`, `hi = 4`, `ans = 5`. `mid = 2`. 900 to 870, down. `ans = 2`, `hi = 1`.
- `lo = 1`, `hi = 1`, `mid = 1`. 950 to 900, down. `ans = 1`, `hi = 0`.
- `lo = 1 > hi = 0`. We print 1.

**Why is it correct?** The test "down after `i`" is false for every marker before the top and true for the top and every marker after it. When `mid` is true, every marker to its right is true too, so `hi = mid - 1` drops nothing that could be the first true one, and `mid` itself is saved in `ans`. When `mid` is false, every marker to its left is false too, so `lo = mid + 1` drops only false markers. Each round removes at least 1 marker, so the loop ends. At the end, `ans` is the last `mid` that moved `hi`, which is the first true marker among 1 to `n - 1`; if `hi` never moved, there is none, and `ans = n` is the top.

Now the tempting wrong turns.

The first is **`hi = n`**, the habit of "search every marker". It feels right, because the top can be marker `n`. On Example 1 it even prints 6. **But this breaks the program!** On Example 2 the search goes right every time, reaches `mid = 4`, and reads `h[5]`, which does not exist. In Java that is an `ArrayIndexOutOfBoundsException`; in C++ it reads whatever lies past the array. The lesson: when the test looks at `mid + 1`, the range of `mid` must stop 1 early, and the last marker is covered by the starting value of `ans`.

The second wrong turn is **`ans = -1`**, copied from the "find x" template, where -1 means "not found". Here there is always a top, and "no marker goes down" has a meaning: the road rises all the way. On Example 2 the loop never changes `ans`, and the program prints -1. The same thinking leads to searching only the inner markers, 2 to `n - 1`, because "a top is higher than both its neighbours". The statement says either side may be empty, so the top can be at an end. The lesson: the default value of `ans` is the answer when the test is never true, so work out what that case means.

The third wrong turn is **`hi = mid`** on the "down" side, to keep `mid` in the range instead of in `ans`. That is the update of the half-open form, and it does not belong in a `lo ≤ hi` loop. Look at Example 1 again: after `mid = 7`, the range is `[6, 7]`; `mid = 6` goes down and `hi = mid = 6`; now `lo = hi = 6`, `mid = 6` goes down again, and `hi = 6` again. Nothing changes, and **the loop runs forever**. On the judge that is a time limit, even on the first sample. The lesson: in the closed form, both sides must move past `mid`.

> **Note:** A quick test for any binary search: try a range of exactly 1 element and of exactly 2 elements, once with each answer. If any branch leaves `lo` and `hi` unchanged, the loop can run forever. In the closed form the safe updates are `hi = mid - 1` and `lo = mid + 1`, with `ans = mid` saving the candidate.

There is also a fourth idea that is not wrong but is clumsy: at each `mid`, check **both** neighbours, `h[mid - 1] < h[mid] > h[mid + 1]`, and stop when it holds. It works, but now `mid - 1` and `mid + 1` can both fall off the ends, and you need 2 extra special cases. Looking only to the right, with `ans` starting at `n`, needs none.

> **Note:** You may also meet the half-open form: `lo = 1`, `hi = n`, `while (lo < hi)`, `hi = mid` on "down", `lo = mid + 1` on "up", and print `lo`. There `mid < hi` keeps `h[mid + 1]` safe. It finds the same top; just do not mix its `hi = mid` into the closed loop.

**C++: the first marker where the road goes down.**

```cpp
int lo = 1, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
cout << ans << "\n";
```

The vector `h` has `n + 1` boxes, with `h[0]` unused, so `h[mid + 1]` with `mid + 1 ≤ n` is always inside it. With `n = 1`, `hi = 0`, the loop never runs, and `ans = 1` is printed.

**Java: the same search.**

```java
int lo = 1, hi = n - 1, ans = n;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
System.out.println(ans);
```

The `else` branch covers `h[mid] < h[mid + 1]`. It would also cover equal heights, but the statement promises they never happen, so the code does not need a third case.

## Writing The Solution

The search is short, so the risk is entirely in the details. Sanity checks first:

- Does `hi` start at `n - 1`, so `h[mid + 1]` is always a real marker?
- Does `ans` start at `n`, so a top at the last marker is printed?
- Does `lo` start at 1, so a top at the first marker is found?
- On "down", is it `ans = mid` and then `hi = mid - 1`?
- On "up", is it `lo = mid + 1`, so the range always shrinks?
- Do we print the marker number `ans`, not the height `h[ans]`?

[[code-tabs]]

All 5 programs keep the heights in a 1-based array and run the same search on the test `h[mid] > h[mid + 1]`. C++, Java and C use 64-bit storage, which is more than the heights need but costs nothing. JavaScript numbers are exact for every height here. Java reads the input with the `In` reader, because `Scanner` is slow on 5 · 10^4 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the range `[lo, hi]` close in on marker 6.

[[visual:ghat-top-dry-run]]

The first look at marker 5 sees the road still rising, so the left half is dropped. The next 2 looks see the road falling, at markers 7 and 6; each one saves `ans = mid` and pulls `hi` left of it. The range closes with `ans = 6`.

**Time complexity:** O(log n) for the search, about 16 looks for `n = 5 · 10^4`. Reading the input is O(n), so the whole program is O(n), the same order as the scan. What changes is how many heights we **look at**: about 16 pairs instead of all 5 · 10^4 markers.

**Space complexity:** O(n) to hold the heights, and 3 extra variables for the search.

Interesting observations:

- **The values are not sorted, but the answers to a question are.** "Down after `i`?" goes no, no, ..., yes, yes. That is enough for binary search.
- **1 neighbour is enough.** Comparing `mid` with `mid + 1` tells you the side of the top. You never need `mid - 1`.
- **`hi = n - 1` is what makes `h[mid + 1]` safe.** The last marker is never tested; it is the starting value of `ans`.
- **The ends are ordinary answers.** `lo = 1` covers a top at marker 1, and `ans = n` covers a top at marker `n`, without any `if`.
- **"Save `mid` in `ans`, then move past it on both sides"** is the pair that neither loses the answer nor loops forever.

How we tested it:

- The brute force, keeping the highest marker, checked every small test.
- Every test whose search ends on a marker where the road goes down makes `hi = mid` loop forever, starting with the first sample.
- Tests where the road only rises, from `n = 2` up to `n = 5 · 10^4`, make `hi = n` read `h[n + 1]` and make `ans = -1` print -1.
- Tests where the top is marker 1, marker 2, marker `n - 1` or marker `n`, including `n = 1` and `n = 2`, check both ends of the range.
- Tests where every step is 1 millimetre, and tests where the top is only 1 above its neighbours, check that the comparison is strict in both directions.
- Large tests with `n = 5 · 10^4` and heights near 10^9 check the limits.

Common mistakes:

- Forgetting `ans = mid`, so the top is lost when `mid` is the top.
- Writing `hi = mid` inside `while (lo <= hi)` and looping forever.
- Starting `ans` at -1 instead of `n`, or the range at `[2, n - 1]` because "a top has 2 neighbours".
- Starting `hi` at `n`, so `mid` can be `n` and `h[n + 1]` is read.
- Printing `h[ans]`, the height, instead of `ans`, the marker.
- Printing a 0-based index.

Related problems in this chapter: `first-faulty-bulb-batch` (the same "first yes" search on a string of G and B), `roll-matches-seat` (a search on `a[i] - i`, another quantity computed at `mid`), `missing-roll-in-sequence` (a search on whether `a[i]` still equals its expected number) and `rotated-shelf-search` (another list that is not sorted, but has 2 sorted parts).

Interview follow-ups:

- **What if the road has many tops, and you may print any of them?** The same search still works: a marker with the road going down after it always has a top at or to its left, and a marker with the road going up has one to its right. You find one local top in O(log n).
- **What if neighbours can be equal?** Then a flat step tells you nothing about the side of the top, and in the worst case no search beats looking at every marker. Think of a flat road with 1 bump somewhere.
- **What if you must find a given height `x` on the mountain?** Find the top first, then search the rising part for `x` with a normal binary search, and the falling part with the comparisons reversed. 3 searches, O(log n).
- **What about the lowest point of a valley, a road that falls and then rises?** The same search with the test flipped: the first marker where the road goes up.
- **Could ternary search do it?** Yes, ternary search finds the top of a strict mountain too. But each round needs 2 looks and throws away only a third of the range, so it uses more looks than this binary search on the slope.

**Revision card:** test "down after `i`": `h[i] > h[i + 1]`, with marker `n` counted as down; it is false before the top and true from it on; `lo = 1`, `hi = n - 1`, `ans = n`; `ans = mid; hi = mid - 1` on true, `lo = mid + 1` on false; `hi = n - 1` keeps `h[mid + 1]` in range; print `ans`; O(log n) looks.

**Binary search needs only a question whose answers switch once: here the heights go up and down, but "does the road go down after this marker?" only ever switches from no to yes, and that one switch is the top.**
