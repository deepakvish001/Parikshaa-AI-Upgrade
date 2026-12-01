## Problem

**Given 2 sorted lists of roll numbers, sheet A with `n` numbers and sheet B with `m` numbers, where a number can repeat, list every number that is on both sheets as many times as it is on both (the smaller of its 2 counts), in increasing order. Print the count first; print just 0 if nothing is common.**

```
Input:
7 7
12 15 15 21 30 30 30
15 15 15 18 30 30 33

Output:
4 15 15 30 30
```

Roll 15 is written 2 times on sheet A and 3 times on sheet B, so 2 of its laps are confirmed: `min(2, 3) = 2`. Roll 30 is 3 times on A and 2 times on B: `min(3, 2) = 2`. The other numbers, 12, 21, 18 and 33, are on 1 sheet only. That makes 4 confirmed laps, printed as `4 15 15 30 30`.

## Understand The Problem

Let's not jump to code. A plan made with a system leaves less room for mistakes, so let's take the statement apart.

Each sheet is a **sorted list with repeats**. A number on a sheet means "this student finished 1 lap, says this volunteer". A lap is confirmed only when **both** volunteers wrote it. So for each roll number:

- if it is `x` times on A and `y` times on B, it is confirmed **`min(x, y)` times**;
- if it is on only 1 sheet, `min` is 0, and it is not printed.

This is important: we do **not** want each common number once. A student who ran 2 confirmed laps must appear 2 times. That is the difference between a set intersection and what we need, which is sometimes called a multiset intersection.

The output is **1 line**: the count `k`, then the `k` numbers in non-decreasing order. If nothing is common, the line is just `0`.

The shape of the solution, before we know it:

```
read sheet A and sheet B -> walk both, collect the common laps in order -> print the count, then the laps
```

We do not have the method yet, but the input, the output and the meaning of "common" are clear.

> **Note:** In an interview, always ask about repeats when 2 lists are "intersected": "If 15 is twice in both lists, do you want it once or twice?" The 2 answers lead to different code, and the interviewer often leaves it out on purpose.

### Questions about the input

- How long is each sheet? **From 1 to 10^5.** The 2 sheets can have different lengths.
- Are the sheets sorted? **Yes, in non-decreasing order.** This is the key fact; the whole method depends on it.
- Can a number repeat on one sheet? **Yes.** A student can run many laps.
- How big is a roll number? **From 1 to 10^9.** It fits in a 32-bit `int`.
- Can one sheet be entirely below the other? **Yes.** Then nothing is common.

### Questions about the output

- How many numbers can we print? **At most `min(n, m)`, plus the count.** Each confirmed lap uses 1 entry from each sheet.
- What if nothing is common? **Print `0` alone.** Not an empty line.
- Is the order fixed? **Yes, non-decreasing.** So the answer is unique.

Short questions, but each one changes the code: "sorted" gives us the method, "repeats count" rules out a set, and "print 0" is a line that is easy to forget.

Now we have a basic understanding. Let's move towards the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** A = `12 15 15 21 30 30 30`, B = `15 15 15 18 30 30 33` → `4 15 15 30 30`.

**Why this example?** It has numbers on only 1 sheet at both ends and in the middle, a number with more copies on B (15) and a number with more copies on A (30). It is the dry run example below.

**Example 2:** A = `4 9 11`, B = `1 5 10 12` → `0`.

**Why this example?** Nothing is common, even though the numbers of the 2 sheets interleave. It checks the empty answer and the special `0` line.

**Example 3:** A = `6 6 9`, B = `6 6 6 9 9` → `3 6 6 9`.

**Why this example?** Both numbers repeat on both sheets with different counts. A set answer, `2 6 9`, is wrong here, and so is a method that walks the 2 sheets side by side.

**Example 4:** A = `1 5 9`, B = `1 2 3 4 5 9` → `3 1 5 9`.

**Why this example?** The partners sit at different positions: 5 is at index 1 on A but index 4 on B. It catches the idea that the 2 sheets "line up".

Let's start from index 0 on Example 1, the way you would compare 2 sorted sheets on a desk: 1 finger on each sheet.

- A shows 12, B shows 15. 12 is smaller. Everything left on B is 15 or more, so 12 can never be matched. Move the finger on A.
- A shows 15, B shows 15. Equal: 1 confirmed lap of 15. Both fingers move, because this copy on A and this copy on B are now used.
- A shows 15, B shows 15. Equal again: a second lap of 15. Both move.
- A shows 21, B shows 15. Now B is smaller. The third 15 on B has no partner on A, because everything left on A is 21 or more. Move B.
- A shows 21, B shows 18. B is smaller again. Move B.
- A shows 21, B shows 30. A is smaller. Move A.
- A shows 30, B shows 30: a lap. Both move.
- A shows 30, B shows 30: a lap. Both move.
- A shows 30, B shows 33. A is smaller. Move A. Sheet A is finished, so we stop.

The confirmed laps are `15 15 30 30`. 4 of them. That matches.

Observations:

- **The smaller of the 2 current numbers can never be matched later.** The other sheet only grows from here on. So we can throw it away.
- **On equal numbers, using 1 copy from each sheet is always safe.** It pairs 1 lap with 1 lap. Repeats then come out as `min(x, y)` by themselves: the sheet with fewer copies runs out of them first.
- **The laps come out in increasing order for free,** because both sheets are read in increasing order.
- **When 1 sheet ends, we can stop.** Nothing on the other sheet has a partner any more.

### Brute force

The most direct way is how a person might check with 2 unsorted pieces of paper: for each lap on A, look through B for the same number that has not been used yet, and tick it off.

```
used = all false (size m)
for each i in 0..n-1:
    for each j in 0..m-1:
        if not used[j] and b[j] == a[i]:
            used[j] = true
            add a[i] to the answer
            break
print the count, then the answer
```

It is correct. Every lap on A takes at most 1 partner from B, and each lap on B is used at most once, so a number is matched `min(x, y)` times. Since A is sorted, the answer comes out in order.

How slow is it? In the worst case a lap on A finds no partner and reads all of B. If nothing at all is common, that is `n · m` checks: for `n = m = 10^5`, **10^10 checks**. That takes several seconds even in C++, and our tests include exactly that case, 2 sheets with nothing in common. Our `brute.py` uses a different simple idea that is fast enough for small tests: count each number on both sheets with a dictionary, then print each number `min` times.

> **Note:** The brute force here does not use the fact that the sheets are sorted. When a problem says "sorted" and your plan ignores it, the plan is probably too slow. Ask: "What can I throw away after 1 comparison?"

### Optimal

The hand run is the fast method. Put `i` on sheet A and `j` on sheet B, both at 0. At each step compare `a[i]` with `b[j]`:

- **`a[i] < b[j]`:** `a[i]` has no partner left on B, because B from `j` onwards is at least `b[j]`. Move `i`.
- **`a[i] > b[j]`:** by the same reason, `b[j]` has no partner left on A. Move `j`.
- **`a[i] == b[j]`:** 1 confirmed lap. Record it and move both.

Stop as soon as either sheet ends.

```
i = 0, j = 0, common = empty
while i < n and j < m:
    if a[i] < b[j]: i = i + 1
    else if a[i] > b[j]: j = j + 1
    else:
        append a[i] to common
        i = i + 1
        j = j + 1
print len(common), then common
```

This is the merge step of merge sort with a different rule for what to keep: merge keeps everything, and we keep only the equal pairs.

Let's run Example 3 with indices. A = `6 6 9`, B = `6 6 6 9 9`.

- `i = 0, j = 0`: 6 and 6, equal. common = `6`. `i = 1, j = 1`.
- `i = 1, j = 1`: 6 and 6, equal. common = `6 6`. `i = 2, j = 2`.
- `i = 2, j = 2`: 9 and 6. `b[j]` is smaller: `j = 3`.
- `i = 2, j = 3`: 9 and 9, equal. common = `6 6 9`. `i = 3, j = 4`.
- `i = 3` equals `n`: stop.

We print `3 6 6 9`. The third 6 on B was dropped because A had only 2 sixes, and the second 9 on B was never needed. `min(2, 3) = 2` and `min(1, 2) = 1`, as the rule says.

**Why is it correct?** Look at the moment we move `i` because `a[i] < b[j]`. Every number at `b[j]` or later is at least `b[j]`, so bigger than `a[i]`, and every number before `j` on B has already been used or thrown away. So this copy of `a[i]` has no unused partner; dropping it loses nothing. The case `a[i] > b[j]` is the same with the sheets swapped. When they are equal, pairing these 2 copies is never worse than any other pairing, because equal copies of a number are interchangeable. Each step makes 1 correct decision and moves at least 1 pointer, so the loop ends and the answer is exactly the confirmed laps.

**How many steps?** Every step moves `i`, `j` or both. `i` can move at most `n` times and `j` at most `m` times, so the loop runs at most `n + m` times. That is about 2 · 10^5 steps, against 10^10 for the brute force.

Now the tempting wrong turns.

The first is to reach for a **set**: put sheet A in a set, keep the numbers of B that are in it. It is short and fast. On Example 1 it prints `2 15 30`. **But this gives the wrong answer!** The student with roll 15 ran 2 confirmed laps, and the set keeps only 1. The lesson: a set answers "is it there?", not "how many times?". When repeats count, use 2 pointers on sorted data, or a dictionary of counts.

The second wrong turn is to think the 2 sheets **line up position by position**, and move both pointers on every step: compare `a[0]` with `b[0]`, then `a[1]` with `b[1]`, and so on. Example 1 happens to come out right, which makes this bug sneaky. Example 4 does not: `1` and `1` match, then `5` meets `2`, `9` meets `3`, and A is finished. It prints `1 1`, but 5 and 9 were on both sheets. On a mismatch, only the pointer at the smaller number may move.

The third is the output when nothing is common. A program that prints the count only when it is positive, or that prints an empty line, fails Example 2. The format says the line is `0`.

> **Note:** In every two-pointer walk over 2 sorted lists, ask for each comparison: "Which of the 2 current items can never be useful again?" Move only that pointer. Moving both on a mismatch is the most common bug in this family.

**C++: 1 pointer per sheet, move the smaller.**

```cpp
int i = 0, j = 0;
vector<int> common;
while (i < n && j < m) {
    if (a[i] < b[j]) {
        i++;
    } else if (a[i] > b[j]) {
        j++;
    } else {
        common.push_back(a[i]);
        i++;
        j++;
    }
}
cout << common.size();
for (int x : common) cout << ' ' << x;
cout << '\n';
```

If `common` is empty, this prints just `0`, as the format asks.

**Java: the same loop with an array for the answer.**

```java
int i = 0, j = 0, k = 0;
int[] common = new int[Math.min(n, m)];
while (i < n && j < m) {
    if (a[i] < b[j]) {
        i++;
    } else if (a[i] > b[j]) {
        j++;
    } else {
        common[k++] = a[i];
        i++;
        j++;
    }
}
```

The answer can never have more than `min(n, m)` numbers, so a fixed array of that size is enough. Print `k` and the first `k` entries through a `StringBuilder`.

## Writing The Solution

If the hand run is clear, the code is short. Sanity checks first:

- Does the loop stop as soon as **either** sheet ends?
- On `a[i] < b[j]`, does only `i` move? On `a[i] > b[j]`, only `j`?
- On equal numbers, are both moved, so each copy is used once?
- Is the count printed first, and is `0` printed alone when nothing matches?
- Are the numbers read in the order given, without sorting again? (They are already sorted.)

[[code-tabs]]

All 5 programs read the 2 sheets, walk them with 1 pointer each, and print the count followed by the confirmed laps. C++ and Java build the line in a buffer, and JavaScript joins an array with spaces.

## Testing / Reflection

Let's run the code on Example 1 and watch which pointer moves at each step.

[[visual:laps-dry-run]]

12 is dropped first. The 2 fifteens on A each find a fifteen on B, and the third fifteen on B is then dropped, together with 18. 21 is dropped when it meets 30. The 2 thirties pair up, the last 30 on A is smaller than 33, and sheet A runs out.

**Time complexity:** O(n + m). Each step moves at least 1 pointer, and there are `n + m` positions to move through. For `n = m = 10^5` that is at most 2 · 10^5 steps, against 10^10 for the scan-everything brute force.

**Space complexity:** O(1) besides the input and the answer. The answer itself can hold up to `min(n, m)` numbers.

Interesting observations:

- **Sorted input lets us discard after 1 comparison.** The smaller value cannot meet a partner later.
- **Moving both on a match gives `min(x, y)` with no counting.** The sheet with fewer copies simply runs out first.
- **This is merge sort's merge with a filter.** Same pointers, same moves, different rule for what to keep.
- **The loop can stop when either sheet ends.** Nothing left has a partner.

How we tested it:

- The brute force, counting with a dictionary, checked every small test.
- Samples and tests with repeated numbers, like `6 6 9` against `6 6 6 9 9`, catch the set version.
- Tests whose partners sit at different positions, like `1 5 9` against `1 2 3 4 5 9`, catch moving both pointers on a mismatch.
- Tests where 1 sheet lies entirely below the other, or the only match is at the very end, check the stop condition.
- 2 sheets of 10^5 numbers with nothing in common make the scanning brute force do 10^10 checks.
- A test where sheet B is a copy of sheet A prints the largest answer, 10^5 numbers.

Common mistakes:

- Using a set and printing each common number once.
- Moving both pointers when the numbers differ.
- Scanning all of B for every number of A.
- Printing an empty line instead of `0`.
- Forgetting that the loop must stop when either sheet ends, and reading past the end.

Related problems in this chapter: `is-subsequence-word` (2 pointers over 2 sequences, where only 1 pointer moves on a mismatch), `smallest-gap-two-lists` (the same walk, but tracking the closest pair instead of equal ones), and `three-shops-closest-prices` (3 sorted lists at once).

Interview follow-ups:

- **What if the sheets were not sorted?** Either sort both first, O(n log n + m log m), then walk; or count one sheet in a hash map and decrease the counts while reading the other, O(n + m) on average.
- **What if each common number should be printed once?** On a match, record it, then move both pointers past every copy of that number.
- **What if sheet A is tiny and sheet B is huge?** For each number of A, binary search in B: O(n log m), which beats O(n + m) when `n` is much smaller than `m`.
- **What about 3 sheets?** Keep 3 pointers; if all 3 numbers are equal, record and move all; otherwise move every pointer that is at a value smaller than the largest of the 3.
- **What if the sheets arrive as 2 streams you cannot store?** The 2-pointer walk reads each stream once from left to right, so it works with O(1) extra memory.

**Revision card:** `i` on A, `j` on B; smaller moves; equal records 1 and both move; stop when either ends; print the count, or `0` alone. O(n + m) time, repeats come out as `min(x, y)` without counting.

**With 2 sorted lists, each comparison tells you which item can never match again: drop that one, and the whole intersection takes a single pass.**
