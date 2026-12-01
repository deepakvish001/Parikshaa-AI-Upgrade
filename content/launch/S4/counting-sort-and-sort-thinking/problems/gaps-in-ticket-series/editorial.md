## Problem

**Given `n` ticket stubs with numbers up to 10^9 (repeats possible), print every number from the smallest stub to the largest stub that no stub has, in increasing order, or `NONE` if nothing is missing.**

```
Input:
6
14 9 11 9 16 12

Output:
10 13 15
```

The smallest stub is 9 and the largest is 16, so the series is 9, 10, ..., 16. The stubs cover 9, 11, 12, 14 and 16 (9 twice). The numbers 10, 13 and 15 have no stub. They are printed in increasing order.

## Understand The Problem

Let's not jump to code. First let's be exact about what "missing" means here.

The series is **every whole number from `min(t)` to `max(t)`**, both ends included. A number of the series is **missing** if no stub has it. The smallest and the largest stub are never missing, by definition: they are stubs. So only numbers strictly between them can be missing.

Now the details that decide the output:

- **Repeats are allowed.** 2 volunteers may bring the stub of the same ticket. A repeated number is simply present. It never makes a gap, and it must not be printed.
- **The input is not sorted.** The stubs come in the order the volunteers handed them in.
- **The output is in increasing order,** on 1 line.
- **If nothing is missing, print `NONE`.** That happens when the stubs cover the whole series, and always when `n = 1`.
- **At most 10^5 numbers are missing.** The statement promises this, so the output is never huge.

The shape of the solution, before we know it:

```
read n stubs -> find every number between min and max that no stub has -> print them in order, or NONE
```

### Questions about the input

- How many stubs? **From 1 to 2 · 10^5.**
- How big is a number? **From 1 to 10^9.** So we cannot make an array with one box per possible number from 1 to 10^9: that is 10^9 boxes, about 4 GB of `int`.
- Can numbers repeat? **Yes.**
- How far apart can the smallest and the largest stub be? The guarantee answers it. The series has `max - min + 1` numbers. Each is either present, and there are at most `n` different present numbers, or missing, and there are at most 10^5 of those. So **`max - min + 1 ≤ 2 · 10^5 + 10^5 = 3 · 10^5`**. Keep this in mind; it matters later.

### Questions about the output

- Is the answer unique? **Yes.** The set of missing numbers is fixed, and the order is fixed (increasing).
- Can the answer be empty? **Yes,** and then we print the word `NONE`, not an empty line.
- How long can the line get? **Up to 10^5 numbers.**

> **Note:** Before writing a loop, check whether the statement bounds anything you did not expect. Here "at most 10^5 missing" also bounds the span `max - min` to about 3 · 10^5. A guarantee about the output often limits the input in a hidden way.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** stubs `14 9 11 9 16 12` → `10 13 15`.

**Why this example?** It has a repeat (9 twice), 3 separate gaps of 1 number each, and the stubs are shuffled. In the input order, 14 and 9 stand next to each other, and so do 9 and 16. Neither pair tells us anything true about a gap.

**Example 2:** stubs `5 3 4 3` → `NONE`.

**Why this example?** Every number from 3 to 5 is present, so nothing is missing. A program that prints the missing numbers joined by spaces would print an empty line here. The statement asks for `NONE`.

**Example 3:** stubs `999999990 1000000000 999999995` → `999999991 999999992 999999993 999999994 999999996 999999997 999999998 999999999`.

**Why this example?** The numbers are near 10^9, so you see at once that an array indexed by the ticket number is out of the question. It also has 2 gaps of 4 numbers each, so a gap can hold more than 1 number.

Let's solve Example 1 by hand, the way a volunteer at the pandal would. A pile of stubs in random order is hard to check. So the first thing anyone does with a pile of numbered stubs is to **put them in order**:

```
sorted: 9 9 11 12 14 16
index:  0 1  2  3  4  5
```

Now walk from index 0 and look at each pair of neighbours:

- index 0 and 1: 9 and 9. Nothing between them.
- index 1 and 2: 9 and 11. Between them is 10. No stub has it, because every stub is in this sorted line, and 10 would have to stand between 9 and 11. So **10 is missing**.
- index 2 and 3: 11 and 12. Nothing between them.
- index 3 and 4: 12 and 14. **13 is missing**.
- index 4 and 5: 14 and 16. **15 is missing**.

We found `10 13 15`, already in increasing order, because we walked the sorted list from left to right.

Observations:

- **After sorting, a missing number can only be strictly between 2 neighbours.** If `x` is missing and `min < x < max`, then in the sorted list there is a last stub smaller than `x` and a first stub larger than `x`, and those 2 are neighbours.
- **Between neighbours `a` and `b`, all of `a + 1, ..., b - 1` are missing.** Any stub with one of those numbers would stand between `a` and `b` in the sorted list, but nothing does.
- **Repeats need no special case.** For `a = b`, the range `a + 1 .. b - 1` is empty. The same holds for `b = a + 1`.
- **Walking left to right gives increasing order for free.** Each gap comes after the previous one and holds larger numbers.

### Brute force

The most direct idea follows the definition word for word: for every number `x` from `min` to `max`, look through all the stubs and check whether one of them is `x`.

```
lo = min(t), hi = max(t)
for x = lo to hi:
    found = false
    for each stub s:
        if s == x: found = true
    if not found: print x
if nothing printed: print NONE
```

It is clearly correct, and it even prints in increasing order, because `x` grows. How slow is it? The outer loop runs `hi - lo + 1` times, which can be about 3 · 10^5 here. The inner loop runs `n` times, up to 2 · 10^5. That is about **6 · 10^10 comparisons**, far too many for 1 second.

There is an easy fix: put the stubs in a **set** (`unordered_set`, `HashSet`, Python `set`), so the check "is `x` a stub?" is O(1). Then the work is O(n + span), and thanks to the guarantee the span is at most 3 · 10^5. That passes. It is our `brute.py`, and it checks every small test.

But notice **why** it passes: only because the statement promises at most 10^5 missing numbers. Without that promise, the stubs could be `1` and `1000000000`, and walking the whole range is 10^9 steps, even if you only wanted to count the missing numbers. The sorting idea does not have this weakness: its main cost, the sort, does not depend on the span at all.

> **Note:** "It passes because of a guarantee" is fine, but know which guarantee you are leaning on. If a follow-up question removes it (for example, "now print only how many are missing"), the walk over the range breaks and the neighbour walk still works.

### Optimal

Sort, then walk the neighbours:

1. Sort the stubs.
2. For `i` from 1 to `n - 1`, let `a = t[i - 1]` and `b = t[i]`. Print every `x` with `a < x < b`.
3. If nothing was printed, print `NONE`.

Let's walk Example 3 with it. Sorted, the stubs are `999999990 999999995 1000000000`.

- `i = 1`: `a = 999999990`, `b = 999999995`. Print 999999991, 999999992, 999999993, 999999994.
- `i = 2`: `a = 999999995`, `b = 1000000000`. Print 999999996, 999999997, 999999998, 999999999.

8 numbers, in order. Now Example 2. Sorted: `3 3 4 5`. The pairs are (3, 3), (3, 4) and (4, 5). Each range `a + 1 .. b - 1` is empty: for (3, 3) it is 4 to 2, for (3, 4) it is 4 to 3, for (4, 5) it is 5 to 4. Nothing is printed, so we print `NONE`.

**Why is it correct?** Every number we print is missing: it lies strictly between 2 neighbours of the sorted list, so no stub can have it. Every missing number is printed: as shown above, it lies between the last stub below it and the first stub above it, and those 2 are neighbours, so the loop reaches them. And the order is increasing, because the gaps are visited from left to right and each gap is printed from small to large.

Now the tempting wrong turns.

The first is to skip the sort. The neighbours in the input look like neighbours, and the loop "print everything between `t[i - 1]` and `t[i]`" is already written. On Example 1 the input order is `14 9 11 9 16 12`. The pair (9, 11) gives 10, which is right by luck. The pair (9, 16) gives 10, 11, 12, 13, 14, 15, which includes 11, 12 and 14, which are stubs. **But this gives the wrong answer!** Gaps only mean something between neighbours **in sorted order**. The lesson: "neighbour" is a sorted-order idea. Sort first, then look at neighbours.

The second wrong turn is an off-by-one in the gap loop: `for x = a + 1; x <= b`. It prints `b`, which is a stub. On Example 1 it prints `10 11 13 14 15 16`. The gap is **strictly** between `a` and `b`: from `a + 1` up to `b - 1`. Check it with `a = 9`, `b = 11`: the only number strictly between is 10, and `a + 1 = b - 1 = 10`.

The third wrong turn is the empty case. If you collect the missing numbers in a list and print them joined by spaces, an empty list prints an empty line. Example 2 must print `NONE`. Always read the statement for what to print when there is nothing to print.

There is also a counting idea from this chapter that works here, and it is worth seeing why. A count array indexed by the ticket number needs 10^9 boxes: too big. But the guarantee bounds the span by 3 · 10^5, so you can **shift**: use box `t[i] - min` instead of box `t[i]`. Mark every stub in a boolean array of size `max - min + 1`, then print every `min + j` whose box is empty. That is O(n + span), with no sort. It is the counting sort idea with an offset. It works only because the span is small; the sort-and-walk works for any span.

> **Note:** A count array needs a **small range of values**, not small values. Values from 999999990 to 1000000000 are huge numbers but a range of 11. Shift by the minimum, and the boxes go from 0 to `max - min`.

**C++: sort, then walk the neighbours.**

```cpp
sort(t.begin(), t.end());
string out;
for (int i = 1; i < n; i++) {
    int a = t[i - 1], b = t[i];
    for (int x = a + 1; x < b; x++) {
        if (!out.empty()) out += ' ';
        out += to_string(x);
    }
}
if (out.empty()) out = "NONE";
cout << out << "\n";
```

The tickets are at most 10^9, and `a + 1` is at most 10^9 + 1, which is below 2^31 - 1, about 2.1 · 10^9. So `int` is safe here.

**Java: the same with `Arrays.sort` on an `int[]`.**

```java
Arrays.sort(t);
StringBuilder out = new StringBuilder();
for (int i = 1; i < n; i++) {
    int a = t[i - 1], b = t[i];
    for (int x = a + 1; x < b; x++) {
        if (out.length() > 0) out.append(' ');
        out.append(x);
    }
}
if (out.length() == 0) out.append("NONE");
System.out.println(out);
```

`Arrays.sort` on an `int[]` is fast. Sorting an `Integer[]` would also be correct but slower, because every number is a separate object.

## Writing The Solution

Sanity checks before the code:

- Do you sort before looking at neighbours?
- Does the gap run from `a + 1` up to `b - 1`, and not include `a` or `b`?
- Do repeats (`a = b`) print nothing, without a special case?
- Do you print `NONE` when nothing was printed, including `n = 1`?
- Is the output built in 1 buffer, since it can have 10^5 numbers?
- Do you sort an `int[]` in Java, not an `Integer[]`?

[[code-tabs]]

All 5 programs sort, walk the neighbours once and print the numbers strictly between each pair. C uses `qsort` with a comparison function that returns `(a > b) - (a < b)`, which avoids the overflow of `a - b`. JavaScript stores the stubs in an `Int32Array`, whose `sort` compares numbers; a plain array's `sort()` would compare them as text and put 10 before 9.

## Testing / Reflection

Let's run the code on Example 1 and watch each pair of sorted neighbours.

[[visual:ticket-gaps-dry-run]]

The sorted stubs are `9 9 11 12 14 16`. 5 pairs are checked. The pair (9, 9) and the pair (11, 12) give nothing; the other 3 pairs give 10, 13 and 15, 1 number each.

**Time complexity:** O(n log n + m), where `m` is the number of missing numbers. Sorting 2 · 10^5 stubs is about 3.6 · 10^6 comparisons, the walk is `n - 1` pairs, and printing is `m ≤ 10^5` numbers. The shifted count array is O(n + span), also fast here, and the list-scan brute force is about 6 · 10^10.

**Space complexity:** O(n) for the stubs, plus the output.

Interesting observations:

- **"Neighbour" only means something after sorting.** Gaps, closest pairs and duplicates all become a single walk once the list is in order.
- **The gap between neighbours `a` and `b` is `a + 1 .. b - 1`.** It is empty for repeats and for consecutive numbers, so 1 loop covers all cases.
- **Sorting makes the output order free.** The gaps come out from left to right.
- **A guarantee on the output can bound the input.** At most 10^5 missing makes the span at most 3 · 10^5, which is what lets the set walk and the shifted count array pass.
- **A count array needs a small range, not small values.** Shift by the minimum.

How we tested it:

- The set walk over the range checked every small test.
- Shuffled inputs catch a program that does not sort.
- Inputs with a single missing number, or only the 2 ends present, catch printing `a` or `b` with the gap.
- Inputs that cover the whole series, with many repeats, must print `NONE`, not an empty line.
- A test with exactly 10^5 missing numbers, and one near 10^9 with 59999 missing, check the output size and the largest values.
- Tests with 2 · 10^5 stubs check the speed of the sort.

Common mistakes:

- Looking for gaps in the input order.
- Printing `b` (or `a`) as part of the gap.
- Printing an empty line instead of `NONE`.
- Making an array of size 10^9 + 1 to mark the stubs.
- Sorting an array of numbers as text in JavaScript.

Related problems in this chapter: `exam-marks-counting-sort` (the count array when the values themselves are small), `widest-gap-between-posts` (the same neighbour walk, but you keep the largest difference instead of printing what is between), and `dense-rank-scoreboard` (sorting while remembering where each value came from).

Interview follow-ups:

- **What if you only need how many numbers are missing, with no limit on it?** Then nothing needs to be printed. The answer is `(max - min + 1) - (number of distinct stubs)`, and you get the distinct count by sorting and counting where `t[i] ≠ t[i - 1]`. It works even for a span of 10^9, and the answer may need 64 bits in general.
- **What if the series is fixed, say 1 to `N`, instead of `min` to `max`?** Add 2 sentinels, `0` and `N + 1`, to the list before the walk. Then the gaps before the first stub and after the last stub come out of the same loop.
- **What if you want the missing ranges, like `10-12`, instead of every number?** Print `a + 1` and `b - 1` for each pair with `b - a ≥ 2`. The output is then at most `n - 1` lines, whatever the span.
- **What if stubs arrive one at a time and you must answer "how many missing so far" after each?** Keep a balanced tree or a set of present numbers and update the count as a new number fills a gap or extends the ends.
- **What if the numbers are too many to fit in memory?** Sort them in pieces on disk (external sorting) and merge, then walk the merged stream: the neighbour walk only needs the previous number.

**Revision card:** sort; for neighbours `a`, `b` print `a + 1 .. b - 1`; repeats give an empty range; nothing printed → `NONE`; O(n log n + missing); a shifted count array also works when the span is small.

**When a question is about what lies between values, sort first: in sorted order, every gap sits between 2 neighbours, and 1 walk finds them all.**
