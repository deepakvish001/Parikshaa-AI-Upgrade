## Problem

**A rack has `n` shelves of `m` slots. The codes grow along each shelf, and every shelf starts above the end of the shelf before it. For each asked code `x`, print its shelf and slot (1-based), or `-1` if it is not on the rack.**

```
Input:
3 4 3
104 118 125 139
150 162 177 181
203 219 240 266
177 203 140

Output:
2 3
3 1
-1
```

177 is on shelf 2 in slot 3. 203 is the first code of shelf 3. 140 would sit between 139 and 150, at the break between shelf 1 and shelf 2, but no parcel has that code.

## Understand The Problem

Let's not jump to code. A grid usually means 2 indexes and 2 loops, but this grid has a special shape, and the whole problem is to see it.

- **Each shelf is sorted** from slot 1 to slot `m`.
- **Each shelf starts above the end of the shelf before it.** 150, the first code of shelf 2, is larger than 139, the last code of shelf 1.
- **Together these 2 facts say: reading the rack like a page of a book gives 1 sorted list.** Shelf 1 left to right, then shelf 2 left to right, and so on. The clerk filled the rack in exactly that order.
- **All codes are different,** so a code has at most 1 slot.
- **The answer is a pair, shelf and slot, both 1-based,** or the single number `-1`.

Here is Sample 1 in reading order. "Place" counts from 0, the way our code will:

| place | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| code | 104 | 118 | 125 | 139 | 150 | 162 | 177 | 181 | 203 | 219 | 240 | 266 |
| shelf (from 0) | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 2 |
| slot (from 0) | 0 | 1 | 2 | 3 | 0 | 1 | 2 | 3 | 0 | 1 | 2 | 3 |

The code row is sorted. And the shelf and slot rows follow a pattern: the shelf goes up by 1 every 4 places (every `m` places), and the slot counts 0, 1, 2, 3 and starts again. That is division and remainder by `m`.

> **Note:** In an interview, ask "is only each row sorted, or does each row also start after the previous row ends?" There are 2 common "sorted grids". In this one, the rows join into 1 sorted list. In the other one, rows and columns are sorted separately (each row and each column grows), and the rows overlap. The other kind cannot be read as 1 list, and needs a different search.

**Why the other kind cannot be flattened.** Take the grid with rows `1 4 7`, `2 5 8` and `3 6 9`. Every row grows and every column grows, but reading it row by row gives `1 4 7 2 5 8 3 6 9`, which is not sorted: 7 comes before 2. The search template on that order for `x = 2` checks the middle, 5, keeps the left part `1 4 7 2`, then checks 4 and 1, runs empty, and never finds 2. So the 1-list trick needs the extra promise of this problem, "each row starts above the end of the row before it", and that is why the Note above asks about it first.

The shape of the solution, before we know it:

```
read n, m, q, the rack -> for each x: search the rack fast -> print "shelf slot" or -1
```

### Questions about the input

- How big is the rack? **`n · m ≤ 10^5` slots,** with `n` and `m` at least 1. So the rack can be 1 long shelf (`n = 1`), 1 tall column (`m = 1`), or anything in between.
- How many questions? **From 1 to 2 · 10^5.**
- How big is a code? **From 1 to 10^9.** It fits in a 32-bit `int`; we still read it as 64-bit.
- Are the codes different? **Yes,** and strictly increasing in reading order.
- Can an asked code be missing? **Yes:** below the first code, above the last one, or in a gap, including the gap between 2 shelves.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- What is on a line? **2 numbers, shelf and slot, both counted from 1,** or `-1` alone.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, questions `177 203 140` → `2 3`, `3 1`, `-1`.

**Why this example?** The rack is not square (`n = 3`, `m = 4`), which matters for the index formula. 177 is in the middle of a shelf, 203 is the first slot of a shelf, and 140 falls exactly in the break between 2 shelves.

**Example 2:** `1 5` rack `5 10 15 20 25`, questions `25 5 30` → `1 5`, `1 1`, `-1`.

**Why this example?** A rack of 1 shelf is just a sorted list. The answer's shelf is always 1, and the slot is the position in the list.

**Example 3:** `4 1` rack `7 / 14 / 21 / 28`, questions `21 1` → `3 1`, `-1`.

**Why this example?** A rack of 1 slot per shelf is also a sorted list, read downwards. Now the slot is always 1 and the shelf is the position. Any formula with `n` and `m` swapped shows up here.

Let's start from slot 1 of shelf 1 and answer Example 1 by hand, the way the morning staff would: read the rack in order until we see the code.

- Looking for 177: shelf 1: `104`, `118`, `125`, `139`. Shelf 2: `150`, `162`, `177`. Found on shelf 2, slot 3.
- Looking for 203: shelf 1: 4 codes, shelf 2: 4 codes, shelf 3: `203`. Found on shelf 3, slot 1.
- Looking for 140: we read all 12 codes. Not there: `-1`. (We could stop at 150, the first code above 140, since the codes only grow.)

That is the brute force. Now the observations:

- **Reading order is 1 sorted list of `n · m` codes.** Everything we know about searching a sorted list applies.
- **Place `i` is shelf `i / m` and slot `i % m`** (all from 0). Each shelf has `m` slots, so the shelves before shelf `r` hold `r · m` places, and place `r · m + c` is slot `c` of shelf `r`. Dividing by `m` undoes that.
- **We never need to build the list.** To read place `i`, read `g[i / m][i % m]` directly.
- **So the plain search template over places `0..n · m - 1` answers each question,** in about `log2(10^5) ≈ 17` steps.

**A wrong turn first.** The rack has `n` shelves, so it feels natural to write the shelf as `i / n` and the slot as `i % n`. In Example 1, 177 is at place 6. `6 / 3 = 2` and `6 % 3 = 0`, so the code prints shelf 3, slot 1. **But this gives the wrong answer!** Shelf 3, slot 1 holds 203. 177 is on shelf 2, slot 3: `6 / 4 = 1` and `6 % 4 = 2`, plus 1 each. **Lesson: the divisor is the length of 1 row, the number of slots per shelf, `m`. It is the number of places you skip to move down 1 shelf. On a square grid `n == m` and the mistake hides, so always test a grid with `n ≠ m`.**

**A second wrong turn.** There is a famous walk for sorted grids: start at the top-right corner; if the code there is larger than `x`, step left; if it is smaller, step down; stop when you find `x` or leave the grid. It is correct here too, and each step throws away a whole row or a whole column. On Example 1 it finds 177 in 3 looks: `139 < 177` (down), `181 > 177` (left), `177` (found). So what is wrong? Its cost is `n + m` steps per question, not `log(n · m)`. On a square rack of `316 × 316` that is about 632 steps, which is fine. But on a rack of 1 shelf with 80000 slots, a small missing code walks left through all 80000 slots. With 2 · 10^5 such questions it is about `1.6 · 10^10` steps, and the Java version runs for well over 10 seconds against a 2 second limit. **Lesson: O(n + m) looks small until one side is huge. Before you choose a grid walk, check the cost on the thinnest grid the limits allow.** The staircase walk is the right tool for the other kind of sorted grid (rows and columns sorted separately); for this kind, the 1-list view is strictly better.

### Brute force

The plain way is the hand run: look at every slot of every shelf for each question.

```
for each question x:
    answer = -1
    for r = 0 .. n - 1:
        for c = 0 .. m - 1:
            if g[r][c] == x: answer = (r + 1, c + 1)
    print answer
```

It is clearly correct: it looks at every slot. A version that stops early, at `x` or at the first code above `x`, is still correct, and still slow when `x` is large or missing above everything.

How slow is it? Each question costs up to `n · m = 10^5` steps, and there can be `2 · 10^5` questions: up to `2 · 10^10` steps. In our largest tests (80000 slots and 2 · 10^5 mostly missing codes) it is about `1.6 · 10^10` steps, and the C++ version runs for about 7 seconds against a 1 second limit on a 1-shelf rack, and much longer on a 1-slot rack, where each shelf is a separate small row in memory.

Where is the waste? The rack is sorted in reading order, and the scan ignores that completely. It treats the rack like a bag of codes.

### Optimal

Search the places `0..n · m - 1` with the course's search template, exactly as on a sorted array. The value at place `i` is `g[i / m][i % m]`.

```
lo = 0, hi = n * m - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    code = g[mid / m][mid % m]
    if code == x: print (mid / m + 1, mid % m + 1), stop
    if code < x: lo = mid + 1
    else: hi = mid - 1
print -1 if the loop ran out
```

The loop keeps the lesson's invariant: "if `x` is on the rack, its place is between `lo` and `hi`". Every move drops `mid` and only places whose code is on the wrong side of `x`. When the range runs empty (`lo = hi + 1`), `x` is not on the rack and we print `-1`. Since `mid` is always between `lo` and `hi`, the search never reads outside the rack.

Let's walk Example 1 with `x = 177`. `n · m = 12`, so `hi = 11`.

| lo | hi | mid | mid / 4 | mid % 4 | code | compared with 177 |
|---|---|---|---|---|---|---|
| 0 | 11 | 5 | 1 | 1 | 162 | smaller, lo = 6 |
| 6 | 11 | 8 | 2 | 0 | 203 | larger, hi = 7 |
| 6 | 7 | 6 | 1 | 2 | 177 | equal: found |

Place 6 is shelf `6 / 4 = 1`, slot `6 % 4 = 2`, and it holds 177. Printed: `2 3`.

`x = 203`: places 5 (162, smaller, `lo = 6`) and 8 (203, equal). Place 8 is shelf 2, slot 0: printed `3 1`. Notice that the first probe was on shelf 1 and the second on shelf 2, and the search did not notice any border. To the search, the border between shelves does not exist; that is the point of the 1-list view.

`x = 140`: places 5 (162, larger, `hi = 4`), 2 (125, smaller, `lo = 3`), 3 (139, smaller, `lo = 4`) and 4 (150, larger, `hi = 3`). Now `lo = 4 > hi = 3`: `-1`. As the lesson's bonus says, `lo = 4` is where 140 would go, the first slot of shelf 2, and it is not there.

Example 3, the 4 × 1 rack, `x = 21`: `n · m = 4`, and `m = 1`, so place `i` is shelf `i / 1 = i`, slot `i % 1 = 0`. The search reads place 1 (14, smaller) and then place 2 (21): shelf 3, slot 1. The formula handles a column rack with no special case, and so does it handle a 1-shelf rack, where `i / m = 0` for every place.

**How many steps?** Each step drops at least half of the range, which starts at `n · m ≤ 10^5` places, so there are at most 17 steps per question. The 2-step version, shelf first and slot second, takes about `log2(n) + log2(m)` steps, which is the same number: halving `n · m` places and halving `n` shelves and then `m` slots throw away the same amount. You may also see this search written with a half-open range, `hi = n · m` and `while (lo < hi)`; it works, but this course keeps 1 template, the closed one, everywhere.

> **Note:** The 2 formulas `i = r · m + c` (cell to place) and `r = i / m`, `c = i % m` (place to cell) are worth knowing by heart. They are how every language stores a 2D array in memory, row after row, and they come back in many grid problems: flattening a grid for a union-find, numbering cells for a BFS, or storing a grid in 1 array to save memory.

**C++.**

```cpp
int total = n * m;
// for each question x:
int lo = 0, hi = total - 1, fr = -1, fc = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = mid / m, c = mid % m;
    if (g[r][c] == x) { fr = r; fc = c; break; }
    if (g[r][c] < x) lo = mid + 1;
    else hi = mid - 1;
}
// fr >= 0: print fr + 1 and fc + 1; else print -1
```

`n * m` is at most `10^5`, so it fits in an `int`. If the limits allowed `n, m ≤ 10^5` each without the product limit, `n * m` could be `10^10` and would need `long long` (and the rack would not fit in memory anyway).

**Java.**

```java
int total = n * m;
// for each question x:
int lo = 0, hi = total - 1, fr = -1, fc = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int r = mid / m, c = mid % m;
    if (g[r][c] == x) { fr = r; fc = c; break; }
    if (g[r][c] < x) lo = mid + 1;
    else hi = mid - 1;
}
// fr >= 0: print fr + 1 and fc + 1; else print -1
```

The same program. In Java, `long[][] g = new long[n][m]` makes `n` separate row arrays; reading `g[r][c]` goes through the row first. For a binary search that reads only about 17 cells per question, this costs nothing.

**A 2-step version, also fine.** You can also search the shelf first: the shelf of `x` is the last shelf whose first code is at most `x`. Then search that shelf's slots for `x`. Both steps are binary searches, so it is also O(log n + log m) = O(log(n · m)). The trap is the first step: "the first shelf whose first code is at least `x`" is a different shelf, off by 1 unless `x` happens to start a shelf. On Example 1, for 177 that rule picks shelf 3 (first code 203) and searches the wrong shelf. The 1-list search has no such step to get wrong.

**Why is it correct?** Reading order is strictly increasing, so the codes at places `0, 1, ..., n · m - 1` form a sorted list, and the search template on a sorted list finds `x` whenever it is there: by the invariant its place never leaves `[lo, hi]`, so the range can only run empty when `x` is missing. The maps `i → (i / m, i % m)` and `(r, c) → r · m + c` are inverses for `0 ≤ c < m`, so the place found is exactly 1 cell, and printing it plus 1 gives the 1-based shelf and slot.

**Complexity boxes.** The scan is O(n · m) per question. The staircase is O(n + m). O(log(n · m)) is a binary search over all slots, and it is the best a comparison search can do on a sorted list of `n · m` codes. A hash map from code to cell would give O(1) per question on average, after O(n · m) to build it; it is a fine answer too, but it ignores the order and costs memory.

## Writing The Solution

If the 1-list picture and the 2 formulas are clear, the code is short. Sanity checks first:

- Is the divisor `m`, the slots per shelf, in both `mid / m` and `mid % m`?
- Does the search run over places `0..n · m - 1`, with `hi = n · m - 1` and `while (lo <= hi)`?
- Does it stop on a match and print `-1` only when the range runs empty?
- Are shelf and slot printed plus 1, with a space between them?
- Do a 1-shelf rack and a 1-slot rack both work? (`m = 1` makes every slot 0; `n = 1` makes every shelf 0.)
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The rack comes as `n` lines of `m` numbers, but a token reader does not care about the lines: C++ `cin >>`, Java's `In` class and the Python `split()` all read the numbers in order, which is exactly reading order. The largest tests have up to 2 · 10^5 questions, so the output is built in 1 string.

**Test it against the brute force.** A stress loop with random racks of shape `1 × k`, `k × 1` and small rectangles with `n ≠ m`, and questions on the rack, between codes and at shelf breaks, compares the search with the scan. Square racks alone would never catch `i / n`; make sure the loop uses rectangles.

**Why keep the 2D array at all?** In Python you could keep the flat list of codes and call `bisect_left` on it, and in C the rack is stored flat anyway. That is a perfectly good program for this exact input. We keep `g[r][c]` in C++, Java and Python on purpose: in real code the grid usually arrives as a 2D structure that you do not want to copy, and the skill this problem trains is reading a 2D array through 1 index. The same `i / m`, `i % m` step lets you binary search a grid that is too big to copy, or one whose cells are computed on demand.

[[code-tabs]]

The C++ and Java code match step by step: read the rack into a 2D array, then for each question run the search template over places and turn the matching place into a shelf and slot. The C version stores the rack in 1 array of `n · m` codes, shelf after shelf, which is exactly the place order, so cell `(r, c)` is `g[r * m + c]`. JavaScript uses an array of row arrays and `Math.floor(i / m)` for the shelf, since `/` on numbers does not round.

## Testing / Reflection

Let's run the code on Sample 1. For each question we watch the tested place, the shelf and slot it turns into, and the code read there.

[[visual:sorting-rack-dry-run]]

177 reads places 5, 8 and 6 and finds it at place 6: shelf 2, slot 3. 203 reads places 5 and 8 and finds it at place 8: shelf 3, slot 1. 140 reads places 5, 2, 3 and 4, the range runs empty, and it prints `-1`.

**Time complexity:** O(n · m) to read the rack, and O(log(n · m)) per question, so O(n · m + q · log(n · m)) in all. At the limits that is about `10^5 + 2 · 10^5 · 17 ≈ 3.5 · 10^6` simple steps, against up to `2 · 10^10` for the scan and up to `2 · 10^10` for the staircase on a 1-shelf rack.

**Space complexity:** O(n · m) for the rack. No extra list is built.

Interesting observations:

- **A grid can be a list in disguise.** When the rows chain into 1 sorted order, all 1D tools work on the grid through `i / m` and `i % m`.
- **The divisor is the row length.** `m`, not `n`, in both the division and the remainder. Square tests hide the mistake.
- **The search does not see shelf borders.** It crosses from one shelf to the next like any other step.
- **O(n + m) is not always small.** On a 1 × 80000 rack the staircase walk is a scan.
- **The search tells more than "found or not".** On a miss, `lo` ends where the code would go: the first slot with a larger code.

How we tested it:

- The brute force, the scan, checked every small test.
- Racks with `n ≠ m` (3 × 4, 3 × 2, 1 × k, k × 1) catch dividing by `n`.
- Codes in the middle of a shelf catch picking the shelf whose first code is at least `x`.
- Codes at the first and last slot of shelves, and codes in the gap between shelves, check the borders.
- Codes below the first code and above the last check that the range runs empty at both ends.
- A 1 × 80000 rack with 2 · 10^5 small missing codes catches the staircase walk, and both the 1 × 80000 and 80000 × 1 racks catch the scan.

Common mistakes:

- `i / n` and `i % n` instead of `i / m` and `i % m`.
- Searching the shelf with "first code `>= x`" instead of "last first code `<= x`".
- Starting with `hi = n · m` in the closed template, which can read 1 place past the last slot.
- Printing 0-based shelf and slot.
- Using the staircase walk because "it is the grid search", without checking thin racks.

Related problems in this chapter: `roll-number-lookup` (the same search on a plain sorted list), `rotated-shelf-search` (another list read through an index formula, `(s + piv) % n`) and `kth-of-two-sorted-lists` (a binary search that is not over the values of 1 list).

Interview follow-ups:

- **What if only each row and each column is sorted, and rows overlap?** Then reading order is not sorted, and the staircase walk from the top-right corner is the classic answer, in O(n + m).
- **How many codes on the rack are less than `x`?** It is the lower bound: the same template with `ans = n · m` and "first place with code `>= x`" (`ans = mid; hi = mid - 1`), in O(log(n · m)).
- **What is the k-th smallest code?** Place `k - 1`: shelf `(k - 1) / m`, slot `(k - 1) % m`. No search at all.
- **What if the rack is stored column by column instead?** Then place `i` is row `i % n`, column `i / n`, and now the divisor really is `n`, the length of 1 column.
- **What if `n · m` could be `10^10` but the codes follow a formula?** Then you cannot store the rack, but you can still binary search the places, as long as you can compute the code at any place; use 64-bit for `i`, `lo` and `hi`.

**Revision card:** rows that chain = 1 sorted list; the plain search template over places `0..n · m - 1` reading `g[i / m][i % m]`; on a match, answer `(i / m + 1, i % m + 1)`; O(log(n · m)) each; divide by `m`, test with `n ≠ m`.

**When a sorted grid reads as 1 sorted list, stop thinking in rows and columns: search the places, and turn the answer back into a cell with `/ m` and `% m`.**
