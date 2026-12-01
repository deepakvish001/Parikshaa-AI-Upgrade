## Problem

**Given `n` heights `h[1..n]`, find the shortest block of neighbouring places `l..r` such that sorting only that block makes the whole line non-decreasing. Print `l r`, or `0 0` if the line is already non-decreasing.**

```
Input:
10
125 135 140 142 128 150 165 152 158 170

Output:
2 9
```

Sorted, the line would be `125 128 135 140 142 150 152 158 165 170`. Place 1 (125) and place 10 (170) already hold the right heights. Every place from 2 to 9 holds a different height than the sorted line wants. So the group must be places 2 to 9, and rearranging exactly those 8 students fixes the line.

## Understand The Problem

Let's not jump to code. Let's first pin down what "fixes the line" means, and why the answer is unique.

**In order** means non-decreasing: every student is at most as tall as the one behind. Equal heights next to each other are fine. The group is **contiguous**, places `l` to `r`, and the students inside may stand in any order among those places. The best order for them is of course sorted, so "the group can be rearranged" is the same as "the block `h[l..r]` gets sorted".

Now the details that decide the output:

- **Shortest** means the fewest students, `r - l + 1` as small as possible.
- **Already in order means `0 0`,** not `1 1` and not `1 n`. This includes `n = 1`.
- **Heights repeat.** A student whose height already sits in the right place is not part of the group, even if the same height appears inside the group too.
- **Places are 1-based** in the output.
- **The answer always exists,** because sorting the whole line, `1 n`, always works.

The shape of the solution, before we know it:

```
read n, h -> find the first and the last place that must change -> print l r (or 0 0)
```

> **Note:** "Shortest such window" sounds like a search over many windows. Before searching, ask: which places can never be outside the window? If those places are easy to find, there is nothing to search.

### Questions about the input

- How many students? **From 1 to 2 · 10^5.**
- How tall? **From 1 to 300 cm.** Small numbers, so many students share a height.
- Can heights repeat? **Yes,** often.
- Can the line already be in order? **Yes.** Then the answer is `0 0`.
- Can it be fully reversed? **Yes.** Then the group is usually the whole line.

### Questions about the output

- How many numbers? **Always 2:** `l r`, or `0 0`.
- Is the answer unique? **Yes,** we will see why below.
- Can `l = r`? **No.** A group of 1 student cannot change anything, so if the line is out of order the group has at least 2 students.

Short questions, but they fix the `0 0` case, the strict comparisons for equal heights and the 1-based output.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `125 135 140 142 128 150 165 152 158 170` → `2 9`.

**Why this example?** The first place where the line goes down (142 then 128) is place 4, and the last (165 then 152) is place 7 to 8. But the answer is wider than places 4 to 8 on both sides: 135 and 140 in front are taller than 128, and 158 behind is shorter than 165. It shows that "where the line goes down" is only the start of the search.

**Example 2:** `120 120 131 140 140` → `0 0`.

**Why this example?** The line is already in order, with equal heights. The answer is `0 0`, and a solution must not print `1 1` or crash looking for a step down that is not there.

**Example 3:** `110 120 120 130 120 150` → `4 5`.

**Why this example?** Repeated heights at the border of the group. Only 130 and the 120 behind it are out of place. The two 120s at places 2 and 3 stand exactly where a 120 belongs, so they stay out of the group. A solution that grows the group past equal heights prints `2 5`, which is longer than needed.

Let's start from index 0 on Example 1, and compare the line with its sorted copy place by place:

```
place:   1   2   3   4   5   6   7   8   9  10
line:  125 135 140 142 128 150 165 152 158 170
sorted:125 128 135 140 142 150 152 158 165 170
```

- Place 1: 125 and 125, same.
- Place 2: 135 and 128, **different.** The first difference.
- Places 3, 4, 5: different. Place 6: 150 and 150, same. Places 7, 8, 9: different.
- Place 10: 170 and 170, same.

The first difference is at place 2 and the last at place 9. So the answer should be `2 9`, and it is.

Observations:

- **A student outside the group never moves.** So after the fix, every place outside the group must already hold the height the sorted line wants there. In other words, **every place where the line differs from the sorted line must be inside the group.**
- **The group from the first difference to the last difference is enough.** Outside it, the line equals the sorted line. So the heights inside it are exactly the heights the sorted line has there, just in another order. Sorting them gives the sorted line.
- **Together, these 2 facts give the answer:** the span from the first to the last difference is the shortest group, and it is unique. With no difference at all, print `0 0`.
- **Place 6 is inside the group although it is "same".** The group must be contiguous, so a matching place between 2 differences is carried along.

### Brute force

The plain way tries every group, shortest first, and checks it.

```
if h is non-decreasing: print 0 0
for length = 2 to n:
    for l = 1 to n - length + 1:
        b = h with h[l..l + length - 1] sorted
        if b is non-decreasing: print l, l + length - 1 and stop
```

This is clearly correct: it tries groups in order of length, so the first one that works is the shortest.

How slow is it? There are about `n^2 / 2` groups, and each check sorts a block and scans the line, O(n log n). In the worst case, a reversed line, it tries almost every group before it reaches `1 n`. That is about `n^3 log n / 2`, around **10^17** steps for `n = 2 · 10^5`. Hopeless. On 60 students it takes a moment, and it is our `brute.py` for the small tests.

### Better

The observations turn this into 1 sort:

```
s = sorted copy of h
l = first place with h[l] != s[l]
if there is none: print 0 0
r = last place with h[r] != s[r]
print l r
```

This is O(n log n) for the sort plus O(n) for the 2 scans. For `n = 2 · 10^5` that is a few million steps, well within the limit in every language. **This passes.** If you wrote this, you solved the problem.

> **Note:** "Compare with a sorted copy" is one of the most useful moves in this chapter. Whenever a question is about "which elements are out of place", the sorted copy tells you where every element belongs, and the differences are the answer.

### Optimal

Can we skip the sort? Yes, with 1 more idea: find the group from the line itself in O(n).

**Step 1: the first step down.** Walk from the front while each student is at most as tall as the next. Stop at the first `l` with `h[l] > h[l + 1]`. If we reach the end, the line is in order: print `0 0`. Everything in front of `l` (and `l` itself) forms a non-decreasing run.

**Step 2: the last step down.** Walk from the back the same way. Stop at the last `r` with `h[r - 1] > h[r]`. Everything from `r` to the end forms a non-decreasing run.

Places `l` to `r` must certainly change: `h[l]` is taller than a student behind it, and `h[r]` is shorter than a student in front of it. But as Example 1 shows, the group may need to be wider.

**Step 3: the shortest and tallest inside.** Let `lo` be the smallest height in `h[l..r]` and `hi` the largest. Scan **all** of `h[l..r]`, not just its ends.

**Step 4: grow.** In front, a student taller than `lo` is out of place: `lo` must end up in front of him. So while `h[l - 1] > lo`, move `l` 1 place forward. Behind, a student shorter than `hi` is out of place: `hi` must end up behind him. So while `h[r + 1] < hi`, move `r` 1 place back.

Why does this give exactly the span of differences? In front of the first step down, the heights are non-decreasing. A student there with height `≤ lo` is at most as tall as every student from `l` on (everything inside is `≥ lo`, and the back run starts at `h[r] ≥ lo` and only rises), and at least as tall as the students in front of him, so he already stands where the sorted line puts him. A student there with height `> lo` must have `lo` moved in front of him, so he is out of place. Because the run is non-decreasing, the students `> lo` are exactly a suffix of the front run, and the loop finds where that suffix starts. The back side is the mirror image with `hi`. And growing does not change `lo` and `hi`: in front we only add students taller than `lo` and at most `h[l] ≤ hi`, and behind we only add students shorter than `hi` and at least `h[r] ≥ lo`.

Let's walk Example 1:

- From the front: 125 ≤ 135 ≤ 140 ≤ 142, then 142 > 128. So `l` = place 4.
- From the back: 170 ≥ 158 ≥ 152, then 165 > 152. So `r` = place 8.
- Inside places 4 to 8, `142 128 150 165 152`: `lo = 128`, `hi = 165`.
- Grow forward: 140 > 128, so `l` = place 3; 135 > 128, so `l` = place 2; 125 > 128 is false, stop.
- Grow back: 158 < 165, so `r` = place 9; 170 < 165 is false, stop.
- Print `2 9`, the same as the sorted-copy method.

Now the tempting wrong turns.

The first is to stop after steps 1 and 2. "The line goes down first at place 4 and last at place 8, so sort places 4 to 8." It works when the steps down are surrounded by students that fit, and it even passes some tests. **But this gives the wrong answer!** On Example 1 it prints `4 8`. Sorting places 4 to 8 gives `125 135 140 128 142 150 152 165 158 170`, still out of order at 140 then 128. The lesson: a step down shows *where trouble starts*, not *how far it reaches*.

The second wrong turn is the comparison when growing. With `>=` instead of `>`, a student in front whose height equals `lo` gets pulled in. On Example 3, `l` starts at place 4 (130 > 120), `lo = 120`, and `>=` grows over the two 120s at places 3 and 2, printing `2 5`. Those 120s were already in the right place. With duplicates, equal is "in order", so the loops must use strict `>` and `<`.

The third wrong turn is to take `lo` and `hi` from the 2 ends of the first group only, `min(h[l], h[r])` and `max(h[l], h[r])`. It feels natural, because `h[l]` is a peak and `h[r]` a dip. But the shortest student can be in the middle. On `120 150 100 130 125 160`, the first group is places 2 to 5, `150 100 130 125`, its ends give `lo = 125`, and 120 in front is not taller than 125, so the group does not grow. The real `lo` is 100, and 120 > 100, so the answer is `1 5`, not `2 5`.

**C++: the O(n) scan.**

```cpp
int l = 0;
while (l + 1 < n && a[l] <= a[l + 1]) l++;
if (l == n - 1) { cout << "0 0\n"; return 0; }
int r = n - 1;
while (a[r - 1] <= a[r]) r--;
int lo = *min_element(a.begin() + l, a.begin() + r + 1);
int hi = *max_element(a.begin() + l, a.begin() + r + 1);
while (l > 0 && a[l - 1] > lo) l--;
while (r < n - 1 && a[r + 1] < hi) r++;
cout << l + 1 << " " << r + 1 << "\n";
```

The loop for `r` needs no `r > 0` check: we only get there when a step down exists, so it stops at that step at the latest. The answer is printed 1-based.

**Java: the same, with plain loops for `lo` and `hi`.**

```java
int lo = Integer.MAX_VALUE, hi = Integer.MIN_VALUE;
for (int i = l; i <= r; i++) {
    lo = Math.min(lo, a[i]);
    hi = Math.max(hi, a[i]);
}
while (l > 0 && a[l - 1] > lo) l--;
while (r < n - 1 && a[r + 1] < hi) r++;
System.out.println((l + 1) + " " + (r + 1));
```

The scans for `l` and `r` are the same as in C++. Read the input with the `In` reader: 2 · 10^5 numbers through `Scanner` would be slow.

## Writing The Solution

If the example and the 4 steps are clear, this part is short. Sanity checks first:

- Does an already ordered line, including `n = 1`, print `0 0`?
- Are `lo` and `hi` taken over all of `h[l..r]`, not just its ends?
- Do the growing loops use strict `>` and `<`?
- Do the loops stop at the ends of the line, `l > 0` and `r < n - 1`?
- Is the output 1-based?

[[code-tabs]]

All 5 programs run the O(n) scan: the first step down from the front, the last from the back, the shortest and tallest in between, then the growing loops. The sorted-copy method from "Better" is a good way to test them, and it is what our brute force agrees with on every small test.

## Testing / Reflection

Let's run the code on Example 1 and watch the group form.

[[visual:assembly-window-dry-run]]

The front scan passes 3 ordered pairs and stops at 142 then 128. The back scan passes 2 and stops at 165 then 152. Then the group grows 2 places forward and 1 place back.

**Time complexity:** O(n). Each of the 4 loops moves its index in 1 direction only, and the scan for `lo` and `hi` is 1 pass over the group. For `n = 2 · 10^5` that is under 10^6 steps. The sorted-copy method is O(n log n), and the brute force about `n^3 log n`.

**Space complexity:** O(1) extra beyond the input. The sorted-copy method needs O(n) for the copy.

Interesting observations:

- **The answer is the span of the places that differ from the sorted line.** That proves it is unique.
- **A step down marks where trouble starts, not how far it reaches.** The shortest and tallest inside decide the reach.
- **Growing never changes `lo` and `hi`.** So 1 scan of the first group is enough.
- **Equal heights are in order.** Every comparison that decides "out of place" is strict.
- **The sorted copy is a universal checker** for any question about elements out of place.

How we tested it:

- The brute force, which tries every group, checked every small test, and agrees with the sorted-copy method.
- Tests where the group must grow on both sides catch the version without growing.
- Tests with long runs of equal heights next to the group catch `>=` and `<=`.
- Tests where the shortest or tallest student is in the middle of the first group catch taking `lo` and `hi` from the ends only.
- Tests with the group at the very front, at the very back, the whole line, and an ordered line check every end, including `0 0`.

Common mistakes:

- Not growing the group past the steps down.
- Growing with `>=` or `<=` when heights repeat.
- Taking `lo` and `hi` from `h[l]` and `h[r]` only.
- Printing `1 1` or `1 n` for an ordered line instead of `0 0`.
- Printing 0-based places.

Related problems in this chapter: `first-step-down-index` (the first place where the line goes down, step 1 of this solution on its own), `nearly-sorted-roll-sheet` (sorting a line where every element is close to its place) and `register-after-k-insertions` (another question answered by comparing with a sorted part).

Interview follow-ups:

- **What if you must print the length of the group instead?** It is `r - l + 1`, or 0 for an ordered line.
- **What if you may rearrange 2 separate groups?** Then the places that differ may be covered by 2 blocks with a gap between them. A gap place can stay only if everything in front of it is at most its height and everything behind is at least it; prefix maxima and suffix minima check that for every place in O(n).
- **What is the fewest students who must move (not a block)?** That is `n` minus the longest non-decreasing subsequence that can stay, a different and harder problem.
- **What if you could only swap 2 students, not rearrange a group?** Then the line must differ from the sorted line in exactly 2 places (or none), and swapping those 2 must fix it.
- **What if heights arrive one by one and you must keep the answer up to date?** Keep the running maximum from the front: each new height smaller than it extends `r`, and a binary search on the ordered front run finds the new `l`.

**Revision card:** the shortest group is the span from the first to the last place where `h` differs from `sorted(h)`; O(n): first step down, last step down, `lo`/`hi` of everything between, grow with strict `>` / `<`; no step down → `0 0`.

**When a question asks which elements are out of place, first ask where each one belongs: the sorted copy answers it in O(n log n), and the scan that finds the same span in O(n) is only correct because of that picture.**
