## Problem

**Given a sorted list of distinct weights that has been turned at 1 unknown point (or not turned at all), answer `q` questions: for a weight `x`, print the largest weight `≤ x` (the floor) and the smallest weight `≥ x` (the ceil), with `-1` for a side that has no chain.**

```
Input:
7 4
52 61 70 85 12 23 37
37
50
8
90

Output:
37 37
37 52
-1 12
85 -1
```

The stand stopped after the chain of 85, so the list starts at 52, climbs to 85, drops to 12 and climbs again to 37. A chain weighs exactly 37, so both answers are 37. For 50, the heaviest chain under it is 37 and the lightest above it is 52. Nothing is light enough for 8, and nothing is heavy enough for 90.

## Understand The Problem

Let's not jump to code. A turned list looks messy, but it has a very clean shape once we draw it, and the whole solution comes from that shape.

Read the statement again and mark the key parts:

- The weights are **all different**. So "the heaviest chain at most `x`" is 1 chain, never a tie.
- The list is **sorted, then turned once**. Reading from the front, it rises, **drops once**, and rises again. It may also not be turned at all.
- For each `x` we print **2 numbers**: the floor (largest `≤ x`) and the ceil (smallest `≥ x`). **This is important:** we print weights, not positions.
- A side with no chain prints **`-1`**. When a chain weighs exactly `x`, the floor and the ceil are both `x`.

Here is Sample 1 with its indexes (0-based, as in the code):

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | 52 | 61 | 70 | 85 | 12 | 23 | 37 |

Look at it as 2 pieces. Indexes 0 to 3 hold `52 61 70 85`: sorted, and these are the **heavy** chains. Indexes 4 to 6 hold `12 23 37`: sorted, and these are the **light** chains. Every heavy weight is larger than every light weight, because the light run is the start of the sorted order and the heavy run is its end. We will call them the **heavy run** and the **light run**.

> **Note:** In an interview, ask "can the list be not turned at all?" and "are the values distinct?" before you design anything. A list that is not turned has an empty heavy run, and repeats would break the turn search used below. Both answers change the code.

The shape of the solution, before we know it:

```
read n, q and the list -> find where the list drops, once -> for each x: 1 floor search + 1 ceil search -> print q lines
```

### Questions about the input

- How many chains? **From 1 to 10^5.**
- How many customers? **From 1 to 10^5.**
- How big is a weight? **From 1 to 10^9.** It fits in an `int`, but we keep `long long` / `long` as a habit; the comparisons are the same.
- Are the weights distinct? **Yes.**
- Can the list be not turned? **Yes.** Then it is simply sorted.
- Can `x` be smaller than every weight, or larger than every weight? **Yes.** That is where the `-1` comes from.

### Questions about the output

- How many lines? **1 per customer, `q` lines, 2 numbers each.**
- Can both numbers be `-1`? **No.** There is at least 1 chain, and it is either `≤ x` or `≥ x`.
- If `x` is on the list, what do we print? **`x x`.**

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few customers by hand.

**Example 1:** Sample 1, `52 61 70 85 12 23 37` with `x = 37, 50, 8, 90` → `37 37`, `37 52`, `-1 12`, `85 -1`.

**Why this example?** It has all 4 kinds of answer in 1 test: `x` on the list, `x` in the gap between the 2 runs, `x` below everything and `x` above everything. The gap case is the interesting one: the floor comes from the light run and the ceil from the heavy run.

**Example 2:** `5 10 15 20` (not turned) with `x = 15, 1, 12, 25` → `15 15`, `-1 5`, `10 15`, `20 -1`.

**Why this example?** It is the case people forget. There is no drop, so there is no heavy run at all. A solution that always splits the list into 2 non-empty runs breaks here.

**Example 3:** `90 15 30 45` (turned by 1) with `x = 60, 90, 15` → `45 90`, `90 90`, `15 15`.

**Why this example?** The heavy run is only 1 chain, `90`, at index 0. The asked weights sit exactly on both ends of the drop: 90 is the first element, 15 is the lightest. Any slip at the edge of a run shows up here.

**Example 4:** `30 50 70 90 10` (the lightest chain comes last) with `x = 10, 20` → `10 10`, `10 30`.

**Why this example?** Now the light run is only 1 chain, at the very end. For `x = 20` the floor is that last chain, 10, and the ceil is the first chain of the list, 30.

Let's start from index 0 and answer Example 1 by hand, the slow way. For `x = 50`, walk the list and keep the best on each side:

- `a[0] = 52`: `52 > 50`, a ceil candidate. Best ceil so far 52.
- `a[1] = 61`: above 50, but not lighter than 52.
- `a[2] = 70`, `a[3] = 85`: above 50, not better.
- `a[4] = 12`: `12 ≤ 50`, a floor candidate. Best floor so far 12.
- `a[5] = 23`: `23 ≤ 50` and heavier than 12. Best floor 23.
- `a[6] = 37`: `37 ≤ 50` and heavier than 23. Best floor 37.

So `37 52`. Notice where the answers came from: the floor was the **last** element of the light run, and the ceil was the **first** element of the heavy run. The turn put them far apart in the list, even though they are neighbours in sorted order.

Observations:

- **The list is 2 sorted runs.** Before the drop is the heavy run, after the drop the light run, and every heavy weight is larger than every light weight.
- **Inside 1 sorted run, the floor is "last true" and the ceil is "first true".** The test `a[i] ≤ x` is true, true, ..., false, false along a sorted run, so the floor is the last true. The test `a[i] ≥ x` is false, ..., true, true, so the ceil is the first true. These are exactly the 2 templates of this chapter.
- **The drop can be found by a binary search too.** Compare each element with the last element `a[n - 1]`: the heavy run is all `> a[n - 1]`, the light run is all `≤ a[n - 1]`. So `a[i] ≤ a[n - 1]` is false, ..., false, true, ..., true: first true again.
- **1 comparison picks the run.** If the heavy run is not empty and `a[0] ≤ x`, the floor is in the heavy run (its smallest weight already fits). Otherwise the floor, if any, is in the light run. For the ceil: if `x ≤ a[n - 1]`, the light run has a weight `≥ x` and it is lighter than any heavy weight, so the ceil is there. Otherwise only the heavy run can have it.

**A wrong turn first.** The list "is sorted, just turned", so the hand reaches for the plain templates over the whole list: last true on `a[i] ≤ x` for the floor, first true on `a[i] ≥ x` for the ceil, `lo = 0, hi = n - 1`. On Example 1 with `x = 37`: the floor search looks at `mid = 3`, `a[3] = 85 > 37`, so it moves left, `hi = 2`. Then `mid = 1`, `61 > 37`, left again; then `mid = 0`, `52 > 37`, and the search ends with nothing: floor `-1`. **But this gives the wrong answer!** 37 is on the list, at index 6. The test `a[i] ≤ 37` along this list reads false, false, false, false, true, true, true: false first and then true, the opposite of what last true needs, so the search runs in the wrong direction. **Lesson: a binary search needs a test that is monotone over the range it searches. On a turned list, a test about `x` is monotone only inside each run, so split the list into its runs first.**

**A second wrong turn.** Someone splits the list correctly, finds the drop as "the first index whose weight is smaller than `a[0]`", and uses 0 when there is no such index. Then for the floor they write "if `a[0] ≤ x`, search the heavy run `a[0..piv - 1]`". On Example 2 (`5 10 15 20`, not turned) `piv = 0`, so the heavy run is `a[0..-1]`, empty. For `x = 15`, `a[0] = 5 ≤ 15`, the code searches the empty heavy run and prints floor `-1`. **But this gives the wrong answer!** The floor is 15. **Lesson: when a split can leave a piece empty, every rule that sends the search into that piece must check that it is not empty. "Not turned" is a real input, not a corner you can skip.**

### Brute force

The plain way is the hand run above: look at every chain for every customer.

```
for each x:
    fl = -1, ce = -1
    for each weight w in the list:
        if w <= x and w > fl: fl = w
        if w >= x and (ce == -1 or w < ce): ce = w
    print fl, ce
```

It is clearly correct: it sees every chain and keeps the best one on each side. It does not even care that the list is turned.

How slow is it? Each customer costs `n` looks. With `n = 10^5` and `q = 10^5` that is `10^10` looks. Our largest tests have `8.5 · 10^4` chains and `5 · 10^4` customers, about `4 · 10^9` looks, and the C++ version takes about 4 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Every customer walks the same list again, and ignores that the list is almost sorted. Sorted data is exactly what binary search uses.

### Optimal

Do the work in 2 phases.

**Phase 1, once: find the turn.** Let `piv` be the index of the lightest chain. The test `a[i] ≤ a[n - 1]` is false on the heavy run and true on the light run, and it is true at `i = n - 1` for sure. So `piv` is the first true, with the default `n - 1`:

```
lo = 0, hi = n - 1, ans = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if a[mid] <= a[n - 1]: ans = mid, hi = mid - 1
    else: lo = mid + 1
piv = ans
```

Why compare with `a[n - 1]` and not with `a[0]`? Because `a[n - 1]` is always in the light run, so the test is true there and the first true always exists. When the list is not turned, every element is `≤ a[n - 1]`, the first true is index 0, and `piv = 0` comes out with no special case. With `a[0]` the not-turned list has no true at all, and the default has to be chosen with care; that is exactly where the second wrong turn came from.

Now the heavy run is `a[0..piv - 1]` (empty when `piv = 0`) and the light run is `a[piv..n - 1]` (never empty).

**Phase 2, per customer: pick a run, then search it.**

Floor (largest `≤ x`):

- If `piv > 0` and `a[0] ≤ x`: the smallest heavy weight fits, so the floor is in the heavy run and is larger than anything in the light run. Search `lo = 0, hi = piv - 1`.
- Otherwise: no heavy weight fits (or there is none), so search the light run, `lo = piv, hi = n - 1`. It may find nothing; then the floor is `-1`.

Inside the run, use last true on `a[mid] ≤ x`: on true, `f = mid; lo = mid + 1`, else `hi = mid - 1`, with `f = -1` at the start.

Ceil (smallest `≥ x`):

- If `x ≤ a[n - 1]`: the heaviest light weight is enough, so the light run has a ceil, and any light weight is lighter than any heavy weight. Search `lo = piv, hi = n - 1`.
- Otherwise: no light weight is enough. Search the heavy run, `lo = 0, hi = piv - 1`. It is empty when the list is not turned, and then the search finds nothing and the ceil is `-1`, which is right: `x` is above every weight.

Inside the run, use first true on `a[mid] ≥ x`: on true, `c = mid; hi = mid - 1`, else `lo = mid + 1`, with `c = -1` at the start.

Let's walk Example 1. Phase 1: `a[n - 1] = 37`.

- `lo = 0, hi = 6`, `mid = 3`, `a[3] = 85 ≤ 37`? No, `lo = 4`.
- `mid = 5`, `a[5] = 23 ≤ 37`? Yes, `ans = 5`, `hi = 4`.
- `mid = 4`, `a[4] = 12 ≤ 37`? Yes, `ans = 4`, `hi = 3`. The loop ends: `piv = 4`.

Heavy run: indexes 0 to 3 (`52 61 70 85`). Light run: indexes 4 to 6 (`12 23 37`).

- `x = 37`. Floor: `a[0] = 52 ≤ 37`? No, so the light run. Last true on `a[mid] ≤ 37` over 4..6: `mid = 5` (23, yes, `f = 5`, `lo = 6`), `mid = 6` (37, yes, `f = 6`, `lo = 7`). Floor 37. Ceil: `37 ≤ a[6] = 37`, so the light run. First true on `a[mid] ≥ 37`: `mid = 5` (23, no, `lo = 6`), `mid = 6` (37, yes, `c = 6`). Ceil 37. Line `37 37`.
- `x = 50`. Floor: `52 ≤ 50`? No, light run; every light weight is `≤ 50`, last true ends at index 6: 37. Ceil: `50 ≤ 37`? No, heavy run 0..3; first true on `a[mid] ≥ 50`: `mid = 1` (61, yes, `c = 1`, `hi = 0`), `mid = 0` (52, yes, `c = 0`). Ceil 52. Line `37 52`.
- `x = 8`. Floor: light run, `12 ≤ 8` is false everywhere, `f` stays `-1`. Ceil: `8 ≤ 37`, light run, first true is index 4: 12. Line `-1 12`.
- `x = 90`. Floor: `52 ≤ 90`, heavy run 0..3; all of them are `≤ 90`, last true is index 3: 85. Ceil: `90 ≤ 37`? No, heavy run; nothing is `≥ 90`, `c` stays `-1`. Line `85 -1`.

All 4 lines match the hand run. And Example 2, `5 10 15 20`: phase 1 gives `piv = 0`, so the heavy run is empty and `piv > 0` is false; every floor search goes to the light run, which is the whole list. For `x = 25`, the ceil test `25 ≤ a[3] = 20` is false, so the ceil searches the empty heavy run `0..-1`: the loop does not run, and the ceil is `-1`. Correct.

> **Note:** The 2 run choices are not symmetric. The floor asks about the heavy run's smallest weight, `a[0]`; the ceil asks about the light run's largest weight, `a[n - 1]`. Each question is "does the better run have a weight on my side of `x`?" Writing it down this way, with the run's end that is closest to `x`, avoids most mix-ups.

**C++.**

```cpp
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each x:
if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
else { lo = piv; hi = n - 1; }
int f = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) { f = mid; lo = mid + 1; }
    else hi = mid - 1;
}
if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
else { lo = 0; hi = piv - 1; }
int c = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { c = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// print (f >= 0 ? a[f] : -1) and (c >= 0 ? a[c] : -1)
```

`hi = piv - 1` can be `-1`. That is fine: `lo = 0 > hi = -1`, the loop never runs, and `c` stays `-1`. We never read `a[-1]`.

**Java.**

```java
int lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int piv = ans;
// for each x:
if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
else { lo = piv; hi = n - 1; }
int f = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] <= x) { f = mid; lo = mid + 1; }
    else hi = mid - 1;
}
if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
else { lo = 0; hi = piv - 1; }
int c = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] >= x) { c = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// print (f >= 0 ? a[f] : -1) and (c >= 0 ? a[c] : -1)
```

Java has no `lower_bound` on arrays with a custom range and a "last true" flavour, so we write the template ourselves. `Arrays.binarySearch(a, from, to, key)` exists, but it returns "some index or a negative insertion point" and assumes the range is sorted; it would also work inside 1 run with some decoding, but the template is shorter to get right.

**Why is it correct?** Phase 1: the test `a[i] ≤ a[n - 1]` is false on every heavy index (heavy weights are larger than all light weights, including `a[n - 1]`) and true on every light index (`a[n - 1]` is the largest light weight). So it is false-then-true, and first true finds the first light index. Phase 2, floor: if the heavy run has a weight `≤ x`, then its smallest weight `a[0]` is `≤ x`, and any such heavy weight beats every light weight, so the floor is the last heavy weight `≤ x`. If not, only light weights can be `≤ x`, and the floor is the last of those, or none. The ceil argument is the mirror image with `a[n - 1]`. Inside a sorted run the 2 templates find the last true and the first true, which are the floor and the ceil of that run.

**Another way, the same idea in sorted order.** Sorted order is the light run followed by the heavy run, so the floor and the ceil are neighbours in sorted order. You can do 1 first-true search for the ceil, and then the floor is either the same chain (when it weighs `x`) or the chain just before it in sorted order. That saves 1 search, but "the chain just before" needs care at the joint of the runs (before `a[0]` in sorted order comes `a[n - 1]`, and before `a[piv]` comes nothing). 2 separate searches are easier to get right and cost only `2 log n`.

**C++ library note.** Inside 1 sorted run, the C++ library already has these searches: `upper_bound(a.begin() + lo, a.begin() + hi + 1, x)` minus 1 is the floor index, and `lower_bound` over the same range is the ceil index. They also pass here. We write the closed template so that C++, Java and Python share the same code.

**Complexity boxes.** The brute force is O(n · q). What could be better? Sorting a copy once would give O(n log n + q log n), which also passes; but the list is already 2 sorted runs, so we only need the turn, in O(log n). Each customer is then 2 binary searches, O(log n). We cannot avoid reading the input, so O(n + q log n) is as good as it gets here.

## Writing The Solution

If the 2 runs and the 2 run choices are clear, the code is short. Sanity checks first:

- Is the turn found once, before the customers, with the test `a[mid] ≤ a[n - 1]` and the default `n - 1`?
- Does the floor rule check `piv > 0` before it sends the search to the heavy run?
- Are both tests non-strict: `a[mid] ≤ x` for the floor, `a[mid] ≥ x` for the ceil?
- Do `f` and `c` start at `-1`, and are they set only inside the true branch?
- Is `lo` and `hi` reset for every search, so 1 search does not start where the last one stopped?
- Is the input read fast, and are the `q` lines collected in 1 output string?

**About the input size.** The largest tests have about `8.5 · 10^4` weights and `5 · 10^4` customers, close to 900 KB of input and almost as much output. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both collect the answers in 1 string before printing.

**Test it against the brute force.** A stress test is the fastest way to trust this kind of code: random small lists (sorted, distinct, turned by a random amount, sometimes by 0), random `x` around the weights, and a comparison with the brute force on each. Turning by 0 must be in the mix on purpose; with random turns it only shows up 1 time in `n`, and that is how the "not turned" bug hides.

[[code-tabs]]

The C++, Java and Python code match step by step: read the list, find `piv` with first true, then for each customer pick the floor run, run last true, pick the ceil run, run first true, and print 2 numbers. The C version is the same program with `scanf` and `sprintf` into 1 buffer. JavaScript reads all numbers at once; weights up to `10^9` are exact in a plain number.

## Testing / Reflection

Let's run the code on Sample 1. We watch the turn search land on the lightest chain, and then each customer's floor and ceil searches choose a run and stop.

[[visual:turning-stand-dry-run]]

The turn is at index 4. For 37 both searches stop at index 6. For 50 the floor stops at index 6 (light run) and the ceil at index 0 (heavy run). For 8 the floor finds nothing and the ceil stops at index 4. For 90 the floor stops at index 3 and the ceil finds nothing.

**Time complexity:** O(log n) for the turn, once, and O(log n) for each customer, 2 searches of at most about 17 steps for `n = 10^5`. With reading the input it is O(n + q log n), about `3.4 · 10^6` search steps for `q = 10^5`, against `10^10` looks for the brute force.

**Space complexity:** O(n) to store the list. Nothing else grows with the input.

Interesting observations:

- **A turned sorted list is 2 sorted lists side by side.** Once you find the joint, every sorted-list tool works again, inside each piece.
- **Compare with the last element to find the turn.** `a[n - 1]` is always in the light run, so the first true always exists, and the not-turned list needs no special case.
- **The floor and the ceil can come from different runs.** When `x` falls in the gap, the floor is the end of the light run and the ceil the start of the heavy run, far apart in the list.
- **Which end of a run to compare with matters.** The floor checks the heavy run's smallest weight, the ceil checks the light run's largest weight.
- **An empty range is a fine input to the template.** `lo = 0, hi = -1` runs 0 times and leaves the answer at `-1`.

How we tested it:

- The brute force, looking at every chain, checked every small test.
- Lists that are not turned, turned by 1 (the heaviest chain first) and turned by `n - 1` (the lightest chain last) check the runs of size 0 and 1.
- Weights in the gap between the runs check that the floor and the ceil come from different runs.
- Asked weights equal to `a[1]`, to the heaviest and to the lightest chain catch `<` in place of `≤`.
- Weights below the lightest and above the heaviest chain check the `-1` on each side.
- A plain search over the whole turned list fails on almost every turned test.
- `8.5 · 10^4` chains with `5 · 10^4` customers catch the scan per customer.

Common mistakes:

- Running the plain templates over the whole turned list.
- Finding the turn with `a[mid] < a[0]` and then forgetting that the heavy run is empty when the list is not turned.
- Strict tests (`<`, `>`), which skip a chain that weighs exactly `x`.
- Comparing `x` with the wrong end of a run when choosing where to search.
- Printing indexes instead of weights, or 1 number instead of 2.

Related problems in this chapter: `rotation-count-of-roster` (the same turn search, printed as the turn amount), `rotated-repeats-exist` (a turned list with repeats, where the turn search can no longer use binary search in the worst case) and `last-affordable-day` (last true on a sorted list, without the turn).

Interview follow-ups:

- **What if the weights can repeat?** The test `a[i] ≤ a[n - 1]` stops being false-then-true when the repeats wrap round the joint (for example `5 5 1 5 5`). Find the turn with a linear pass once, in O(n), and then the 2 runs are sorted again and the per-question searches stay O(log n).
- **What if the customer wants the closest weight?** Compare `x - floor` and `ceil - x` and take the smaller, with a rule for ties.
- **What if a customer asks for the k-th chain heavier than `x`?** Map sorted place `s` to index `(s + piv) % n`; then "the ceil's sorted place plus `k - 1`" gives it, if it is less than `n`.
- **What if chains are added and removed during the day?** A turned array no longer helps. Keep the weights in a balanced search tree (`std::set` with `lower_bound`, Java `TreeSet` with `floor` and `ceiling`).
- **What if you must not find the turn first?** You can do 1 combined search that decides at each `mid` which half is sorted, but it is longer and easier to get wrong; finding the turn once is the cleaner habit.

**Revision card:** turn `piv` = first true on `a[i] ≤ a[n - 1]`; heavy run `a[0..piv - 1]`, light run `a[piv..n - 1]`; floor = last true on `a[i] ≤ x` in the heavy run if `piv > 0` and `a[0] ≤ x`, else in the light run; ceil = first true on `a[i] ≥ x` in the light run if `x ≤ a[n - 1]`, else in the heavy run; `-1` when nothing is found; O(log n) per question.

**When a sorted list has been turned, do not fight the turn in every search: find it once, and you are back to 2 sorted lists.**
