## Problem

**Sort `n` students by total marks, highest first; students with equal marks keep their marksheet order. Print the names in that order, then the number of students whose position changed.**

```text
Input          Output
5              tarun
meena 72       meena
ravi 65        sana
sana 72        ravi
tarun 90       uday
uday 65        3
```

Tarun (90) comes first. Meena and Sana (72) keep their order, and so do Ravi and Uday (65). Tarun, Meena and Ravi changed position; 3 moved.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "what happens to students with equal marks?". The answer, "they keep the input order", is a whole requirement on its own: it decides which sorting algorithms are allowed.

Let's break the statement into its **key parts**:

- We sort by **total marks, highest first**: a descending order.
- **Ties keep the marksheet order.** This is called a **stable** sort. It is not a detail: the expected output depends on it.
- We print the **names**, one per line, in the new order.
- Then **one more line**: how many students now stand at a **different position** than in the marksheet.
- We must sort with **our own merge sort**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void mergeSortByMarks(vector<int>& order, const vector<int>& marks, int lo, int hi) {
    // sort order[lo..hi] (input positions) so that marks[order[...]] go from high to low
    // equal marks keep their input order
}

int countMoved(const vector<int>& order) {
    // how many p have order[p] != p
}
```

We don't know every line yet. But notice one decision already made: we do not sort the names or the marks themselves. We sort a list `order` of **input positions**. This choice will make the second part of the output, the moved count, almost free.

### Questions about the input

- How many students? **Up to `5 · 10^4`.**
- What are the marks? **Integers from `0` to `500`.**
- Can two students have the same marks? **Yes, many of them.** With 50000 students and only 501 possible totals, ties are everywhere.
- Are the names different? **Yes, all of them.** So the output tells us exactly who stands where.
- Is the input in any order? **Yes: roll-number order.** That order is what "keep the marksheet order" means.

### Questions about the method

- Can we use the library sort? **The statement says no**, and in C++ it would even be wrong: `std::sort` is not stable. `std::stable_sort` is stable, and so is Python's `sorted`, but here we write the stable sort ourselves.
- Is merge sort stable? **Yes, if the merge takes from the left run on a tie.** We will prove it.
- Do we need the sorted marks in the output? **No**, only the names and one count.

### Questions about stability

- What exactly must stay the same? **The relative order of every two students with equal marks.** Students with different marks may move freely.
- Does stability change the marks column of the result? **No.** A stable and an unstable sort give the same marks from top to bottom. They differ only in **which** student stands at each place among the tied ones, so the names column differs.
- Is "stable" a property of the input or of the algorithm? **Of the algorithm.** The same algorithm is stable on every input, or it is not stable at all, even if some inputs happen to come out right.

### Questions about the output

- How many lines? **`n + 1`**: `n` names, then the count.
- What is the smallest count? **0**, when the marksheet is already sorted from high to low.
- What is the largest count? **`n`**, when every student moves. One student alone can never be the only one to move: if anybody moves, somebody else must take their place, so the count is never exactly 1.

> **Note:** The last point is a free sanity check. If your program ever prints 1 as the moved count, something is wrong, whatever the input is.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
anu 55, babu 55, chinu 55, dolly 55, emmy 55, faiz 55   ->  same order, 0 moved
```

**Why this example?** Everyone is tied. A stable sort must not touch anything. An unstable sort may shuffle them, and then the names are wrong even though the marks are "sorted".

```text
kabir 0, laila 12, manu 70, neha 80, ojas 99   ->  ojas, neha, manu, laila, kabir; 4 moved
```

**Why this example?** The marksheet is sorted the wrong way, so the list flips. The middle student, Manu, stays at position 3; the other four move. It shows that "moved" is about positions, not about marks.

```text
pa 40, pb 40, pc 40, pd 40, pe 90   ->  pe, pa, pb, pc, pd; 5 moved
```

**Why this example?** One topper at the end pushes everybody one place down. All 5 move, but only one moved **up**. A count that looks only at students who went up prints 1 here, which our note above already flags as impossible.

Let's pick the first sample as our main example: Meena 72, Ravi 65, Sana 72, Tarun 90, Uday 65. It has two ties (72 and 65), the tied students are **not next to each other** in the input, one student jumps from last but one to the top, and two students do not move. It is small, but every rule of the problem shows up in it.

Let's write the input positions starting from index 0, as code would see them:

```text
position:  0       1      2      3       4
name:      meena   ravi   sana   tarun   uday
marks:     72      65     72     90      65
```

The merit list must be: Tarun (position 3), then the two 72s in input order, Meena (0) and Sana (2), then the two 65s in input order, Ravi (1) and Uday (4). So the sorted `order` is

```text
order = [3, 0, 2, 1, 4]
```

Now check each merit position `p`: is `order[p]` equal to `p`?

```text
p = 0: order[0] = 3   different   (tarun moved)
p = 1: order[1] = 0   different   (meena moved)
p = 2: order[2] = 2   same        (sana stayed)
p = 3: order[3] = 1   different   (ravi moved)
p = 4: order[4] = 4   same        (uday stayed)
moved = 3
```

Some observations:

- **Sorting positions gives us both outputs.** The names are `names[order[p]]`, and the moved count compares `order[p]` with `p`.
- **The tie rule is a rule about positions:** among equal marks, the smaller input position comes first.
- **Moving is not the same as moving up.** Meena and Ravi were pushed down by students with higher marks; they count too.

### Brute force

A simple stable sort is **insertion sort**. Walk through the students from left to right. Each new student moves left past every student with **strictly lower** marks, and stops at the first one with higher or equal marks.

```python
order = list(range(n))
for p in range(1, n):
    s = order[p]
    q = p - 1
    while q >= 0 and marks[order[q]] < marks[s]:
        order[q + 1] = order[q]
        q -= 1
    order[q + 1] = s
```

Let's run it by hand on the sample, starting from index 0. The list shows positions, with marks in brackets:

```text
start:        0(72) 1(65) 2(72) 3(90) 4(65)
insert 1(65): 0(72) is not lower, stop           -> 0 1 2 3 4   (0 shifts)
insert 2(72): passes 1(65), stops at 0(72)       -> 0 2 1 3 4   (1 shift)
insert 3(90): passes 1, 2 and 0                  -> 3 0 2 1 4   (3 shifts)
insert 4(65): 1(65) is equal, stop               -> 3 0 2 1 4   (0 shifts)
```

The result is `[3, 0, 2, 1, 4]`, the right answer, after 4 shifts. Look at the second line: Sana (72) stops behind Meena (72) instead of passing her, and in the last line Uday (65) stops behind Ravi (65).

Why is it stable? A student stops in front of an equal student and never passes it, so two equal students never change their order. The strict `<` is exactly what makes this true: with `<=`, a student would jump over equal students that came before it.

How fast is it? Each student may shift past all the students before it. In a random order that is about `n^2 / 4` shifts: for `n = 5 · 10^4`, about `6 · 10^8`. In C++ that is borderline; in Python it takes minutes. If the marksheet is sorted from low to high, it is the worst case, `n^2 / 2` shifts.

What would be better? The complexity boxes say:

- **`O(n log n)`**: a good comparison sort. Merge sort, heap sort and quick sort are all in this box.
- **`O(n)`**: possible here with counting sort, because marks are only `0..500` (an interview follow-up below). But the statement asks for merge sort, and merge sort works for any marks.

Here is a trap: "any fast sort will do". **But that is the wrong answer!** Heap sort and quick sort are fast, but they are **not stable**. They swap items over long distances, and a long swap can jump one student over an equal one.

Let's see it with the smallest example. Take `a 5, b 5, c 9` and sort from high to low with **selection sort**, which swaps the biggest remaining item to the front:

```text
start:            a 5   b 5   c 9
biggest is c 9:   swap position 0 and position 2
after:            c 9   b 5   a 5
```

The marks are sorted, but `b` now stands before `a`, although `a` came first. One long swap broke the tie order. Quick sort's partition step makes the same kind of long swaps, and C++'s `std::sort` is built on quick sort (with heap sort and insertion sort inside), so it is not stable either. On small arrays it often looks stable, which is why the bug hides until a big test with many ties.

Which library sorts are stable? It helps to know, even though we write our own here. In C++, `std::sort` is not stable and `std::stable_sort` is. In Java, `Arrays.sort` on an array of objects (or `Collections.sort`) is stable, but `Arrays.sort` on an `int[]` uses a quick sort; for plain numbers that does not matter, because two equal numbers cannot be told apart, but it matters the moment you sort positions by a key. In Python, `sorted` and `list.sort` are always stable. In JavaScript, `Array.prototype.sort` is stable in all current engines.

**Lesson: "sorted by marks" and "sorted by marks, ties in input order" are different requirements. When ties matter, choose a stable sort, or make the tie rule part of the comparison.**

### Optimal

Merge sort is stable if we write the merge carefully. Let's recall the plan from the lesson and change it in two places: we sort **positions**, and we sort from **high to low**.

```text
mergeSortByMarks(order, lo, hi):
    if lo >= hi: return
    mid = (lo + hi) / 2
    mergeSortByMarks(order, lo, mid)
    mergeSortByMarks(order, mid + 1, hi)
    merge: i walks order[lo..mid], j walks order[mid + 1..hi]
        if marks[order[i]] >= marks[order[j]]: take order[i]
        else: take order[j]
    copy the rest, then copy tmp[lo..hi] back to order[lo..hi]
```

The comparison is the heart of it. **`>=` sends the higher marks first, and on a tie it takes from the left run.**

Why does that make the sort stable? Let's prove it with an invariant: **after a call on `lo..hi` returns, `order[lo..hi]` holds the same positions as before, sorted by marks from high to low, and positions with equal marks are in increasing order.**

- **Base case.** A range of one position is trivially like that.
- **Combine.** By trust, both runs have the property. Every position in the left run is smaller than every position in the right run, because at the start `order` was `0, 1, ..., n − 1`, and each call only rearranges inside its own range. Now take two students with equal marks. If both are in the same run, the merge takes them in the order they already have in that run, which is increasing. If one is in the left run and one in the right run, the left one has the smaller position, and on a tie the merge takes the left one first. In all cases equal marks come out in increasing position order.

That is the whole proof. Notice where `>=` was used: only in the case "one in each run", which is exactly the case where a wrong comparison would break the order.

Now let's run it by hand on our sample. `marks = [72, 65, 72, 90, 65]`, and `order` starts as `[0, 1, 2, 3, 4]`. The tree of ranges:

```text
                 0..4
           0..2         3..4
       0..1    2..2   3..3  4..4
    0..0  1..1
```

The merges, from the bottom up:

```text
merge 0..1:  left [0] (72), right [1] (65)
    72 >= 65: take 0;  rest: 1                     -> [0, 1]
merge 0..2:  left [0, 1] (72, 65), right [2] (72)
    72 >= 72: tie, take the left 0
    65 >= 72? no: take 2;  rest: 1                 -> [0, 2, 1]
merge 3..4:  left [3] (90), right [4] (65)
    90 >= 65: take 3;  rest: 4                     -> [3, 4]
merge 0..4:  left [0, 2, 1] (72, 72, 65), right [3, 4] (90, 65)
    72 >= 90? no: take 3
    72 >= 65: take 0
    72 >= 65: take 2
    65 >= 65: tie, take the left 1;  rest: 4       -> [3, 0, 2, 1, 4]
```

The result is `[3, 0, 2, 1, 4]`, exactly the order we wrote by hand. Look at the two ties. In the merge of `0..2`, Meena (0) and Sana (2) both have 72, and the left one, Meena, goes first. In the last merge, Ravi (1) and Uday (4) both have 65, and the left one, Ravi, goes first. Both ties were decided by `>=`.

Here are the stack frames for the left part, so you see the calls going down and the sorted runs coming back up:

```text
sort(0..4)    waits for sort(0..2)
  sort(0..2)    waits for sort(0..1)
    sort(0..1)    waits for sort(0..0)
      sort(0..0)    base case, one position
    sort(0..1)    now waits for sort(1..1)
      sort(1..1)    base case, one position
    sort(0..1)    merges -> [0, 1]
  sort(0..2)    now waits for sort(2..2)
    sort(2..2)    base case, one position
  sort(0..2)    merges -> [0, 2, 1]
sort(0..4)    now waits for sort(3..4) ...
```

After the sort, `countMoved` is one loop: compare `order[p]` with `p` for each `p`. We did that by hand above and got 3.

Let's run the merges once more, on the second sample, where the ties are bigger. The marks by input position are `[300, 450, 300, 300, 450, 120]` for Kiran, Lata, Mohan, Nisha, Om and Priya. The range `0..5` splits into `0..2` and `3..5`.

```text
merge 0..1:  left [0] (300), right [1] (450)
    300 >= 450? no: take 1;  rest: 0               -> [1, 0]
merge 0..2:  left [1, 0] (450, 300), right [2] (300)
    450 >= 300: take 1
    300 >= 300: tie, take the left 0;  rest: 2     -> [1, 0, 2]
merge 3..4:  left [3] (300), right [4] (450)
    300 >= 450? no: take 4;  rest: 3               -> [4, 3]
merge 3..5:  left [4, 3] (450, 300), right [5] (120)
    take 4, take 3;  rest: 5                       -> [4, 3, 5]
merge 0..5:  left [1, 0, 2] (450, 300, 300), right [4, 3, 5] (450, 300, 120)
    450 >= 450: tie, take the left 1   (lata before om)
    300 >= 450? no: take 4
    300 >= 300: tie, take the left 0   (kiran before nisha)
    300 >= 300: tie, take the left 2   (mohan before nisha)
    left run empty;  rest: 3, 5                    -> [1, 4, 0, 2, 3, 5]
```

**Why this example?** The last merge decides three ties in a row, and each time the two tied students come from **different runs**: Lata against Om, Kiran against Nisha, Mohan against Nisha. That is the only situation where the comparison decides a tie, and `>=` decides it for the earlier student every time. The answer `lata, om, kiran, mohan, nisha, priya` is the expected output, and only Priya (position 5) stays where she was: 5 moved.

Let's recap what we have so far:

1. Sort the input **positions**, not the names: names are printed as `names[order[p]]`, and a student moved exactly when `order[p] ≠ p`.
2. Merge sort with the comparison `marks[order[i]] >= marks[order[j]]` sorts from high to low and keeps ties in input order.
3. The proof: inside each run ties are already in order, and between the runs the left one is always earlier, so taking the left one on a tie is always right.

Now a wrong turn worth seeing. The learner writes `>` instead of `>=`:

```python
if marks[order[i]] > marks[order[j]]:
    take order[i]
else:
    take order[j]
```

For different marks nothing changes. But on a tie, `>` is false, so the merge takes from the **right** run. Run it on the merge of `0..2`: left `[0, 1]`, right `[2]`. Meena (72) against Sana (72): `72 > 72` is false, so Sana goes first, and the run becomes `[2, 0, 1]`. The final list prints Sana before Meena. Every name with a tie partner can end up in the wrong place. **Lesson: in a stable merge, the tie goes to the left run. For ascending order that is `<=`, for descending order it is `>=`; in both cases the `=` belongs to the left side.**

A second wrong turn: copying the merge from the lesson as it is, with `<=`. The lesson sorted from small to big, so this program prints the lowest marks first. It is stable, it is fast, and it is wrong for this problem. **Lesson: when you reuse code, check which direction it sorts.**

A third wrong turn is in the count. The learner thinks "moved" means "moved up" and counts only the `p` with `order[p] > p`, the students who came from a later position. In our sample, only Tarun moved up (from 3 to 0), so this code prints 1, while Meena and Ravi, who were pushed down, are lost. **Lesson: read the question literally. "Position changed" includes both directions, so the test is `order[p] != p`, not `>` or `<`.**

How does the merge handle a big block of equal marks? Suppose 16000 students all have 250 and they are spread over both runs. In the left run they form one block, in increasing positions; in the right run another block, also in increasing positions. When the merge reaches them, it compares 250 with 250 again and again, and every time `>=` takes from the left, so the whole left block goes out first, then the right block. The result is one block in increasing positions. Nothing in the merge needs to know that there is a tie block; the single comparison handles it.

Why sort positions instead of whole records? Two reasons. First, comparing and copying one small integer is cheaper than copying a name and a number. Second, the position is exactly the information we need for the moved count; if we sorted `(name, marks)` pairs, we would have to store the old position anyway.

How deep is the recursion? Each call halves the range: about `log2(5 · 10^4) ≈ 16` levels, at most 17 frames. Safe everywhere.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does `order` start as `0, 1, ..., n − 1`? Yes; the proof needs it.
- Is the comparison `marks[order[i]] >= marks[order[j]]`, with `>=`? Yes.
- After one run is empty, do we copy the rest of the other run? Yes, both loops.
- Do we copy `tmp[lo..hi]` back into `order[lo..hi]`, and only that part? Yes.
- Is `tmp` made once, with size `n`, before the sort? Yes.
- Do we print `names[order[p]]`, not `names[p]`? Yes.
- Is the moved test `order[p] != p`? Yes.
- Does the output end with the count on its own line? Yes, line `n + 1`.
- Does a single student work? The sort returns at once, the loop finds `order[0] = 0`, and we print the name and 0. Yes.
- Is the whole output built first and printed once? With 50000 names that is much faster than printing line by line in Python and Java.

[[code-tabs]]

Notice how short the code is. The real thinking was one character, `>=`, and one choice, sorting positions.

> **Note:** In C, names are stored in a fixed array `char names[n][12]`: 10 letters, the closing `\0`, and one spare byte. Reading with `%11s` can never write past the end. Because we sort positions, the names never move in memory at all.

## Testing / Reflection

Let's watch the code on the first sample. After every merge you see the sorted run of positions; then the count loop marks every merit position that holds a different student.

[[visual:stable-marks-dry-run]]

### What is the time complexity?

Each level of the recursion tree merges `n` positions in total, and there are about `log2 n` levels. So the time complexity is **`O(n log n)`**: about `5 · 10^4 · 16 = 8 · 10^5` steps. The count is one more pass, `O(n)`. Insertion sort needs up to `n^2 / 2 ≈ 1.25 · 10^9` shifts.

```text
n          insertion sort (worst, n^2 / 2)    merge sort (about n log2 n)
1000       500000                              about 10000
10000      5 * 10^7                            about 1.4 * 10^5
50000      1.25 * 10^9                         about 8 * 10^5
```

### What is the space complexity?

`O(n)`: the `order` list, the shared buffer and the names, plus `O(log n)` stack frames.

### Interesting observations

- Stability only matters when there are ties, and here ties are everywhere: 501 possible totals for up to 50000 students.
- A stable sort lets you sort by several keys in steps. Sort by the second key first, then stable sort by the main key: ties of the main key stay in the order of the second key. A marksheet in roll-number order is already "sorted by roll number", which is why one stable sort by marks gives "marks, then roll number".
- Sorting positions (an "index sort") is a general trick: it keeps the original data untouched and tells you where everything came from.
- The moved count can never be 1. If one student leaves their place, the place is taken by someone else, who also moved.
- Merge sort never makes a long jump. An item only ever moves from its run into the merged run, and inside the merge it can only be overtaken by items with strictly better marks. Heap sort and quick sort move items across the array in one swap, and that is where stability is lost.
- The tie rule can always be made explicit instead: compare `(marks, position)` pairs, higher marks first and then smaller position first. Then there are no ties left at all, and even an unstable sort gives the right answer. Stability is the same idea, built into the algorithm instead of the comparison.
- Unstable sorts often look stable on small inputs. Only big tests with many ties reveal them. That is why our tests include 50000 students with only three different totals.

### Common mistakes

- Using `std::sort` in C++: not stable. `std::stable_sort` would be correct.
- `>` instead of `>=` in the merge: ties swap.
- The lesson's `<=`: ascending instead of descending.
- Counting only students who moved up (or only down).
- Printing `names[p]` instead of `names[order[p]]`.
- Insertion sort: stable and correct, but `O(n^2)`.
- Making a new temp array inside every call: correct, but slow for big `n`.

The best check for this problem is a **stress test** against a library stable sort. Python's `sorted(range(n), key=lambda s: -marks[s])` is stable, so it gives the right `order` for any input. Generate small random marksheets with very few different marks (so there are many ties), run both, and compare. The `>` bug shows up on the first test with a tie across two runs.

### Edge cases our tests check

One student (0 moved), two students who swap (2 moved) or tie (0 moved), everyone with the same marks, a marksheet already sorted (0 moved) and one sorted the wrong way (all but the middle move), a topper at the end (everyone moves, most of them down), ties far apart in the input, 50000 students with only three totals where `std::sort` reorders ties, and inputs where insertion sort runs out of time.

### Interview follow-ups

- "Ties should be broken by name instead of input order?" Then the comparison has two keys: marks first (higher first), then name (alphabetical). With a full tie rule in the comparison, any correct sort works, stable or not.
- "Marks are only `0..500`. Can you do it in `O(n)`?" Yes, with counting sort: count how many students have each mark, compute where each mark's block starts, then place the students in input order. Placing them in input order makes it stable. It is `O(n + 501)`.
- "Print each student's rank, with equal marks sharing a rank?" Walk the sorted list; the rank changes only when the marks change. With "1, 2, 2, 4" style ranks, the rank is the position of the first student with those marks.
- "Can you do it without recursion?" Yes, bottom-up merge sort: merge runs of width 1, 2, 4, ... The same `>=` keeps it stable, because the left run is still the earlier one.
- "How many pairs of students are in a different relative order after sorting?" That is an inversion count on the positions in `order`, which merge sort can count during this same merge.

**Reflection links a new idea to an old one: the merge we wrote for inversions already took from the left run on a tie, and that small choice is exactly what makes merge sort stable; here we only turned the order around with `>=` and sorted positions instead of values, so the answer and the moved count both come out of one sort.**
