## Problem

**Two sorted rolls of ticket serials, `A[1..n]` and `B[1..m]`, are given. Each draw gives `a`, `b` and `k`: put the first `a` serials of A and the first `b` serials of B in 1 box, sort the box, and print the serial at place `k`.**

```
Input:
5 4 3
3 8 8 15 21
5 8 12 30
5 4 6
3 2 4
2 4 6

Output:
12
8
30
```

With every ticket sold, the box is `3 5 8 8 8 12 15 21 30`, and place 6 is 12. With 3 tickets sold at gate A and 2 at gate B, the box is `3 5 8 8 8`, and place 4 is 8. With 2 and 4 sold, the box is `3 5 8 8 12 30`, and place 6 is 30: the serials 15 and 21 of gate A were never sold, so they are not in the box.

## Understand The Problem

Let's not jump to code. Read the statement once more and pull out the parts that matter.

- **There are 2 lists, and each is sorted.** Roll A is non-decreasing, roll B is non-decreasing. The box is not sorted for us; we have to imagine it.
- **Only a front part of each roll is used.** A gate that sold `a` tickets sold exactly `A[1..a]`, the first `a`. Since the roll is sorted, these are also the `a` smallest serials of the roll. This is important: the sold part of a sorted roll is again a sorted list, just shorter.
- **Repeats count.** 2 stubs with serial 8 take 2 places. So "place `k`" is about the list with all its copies, not about distinct serials.
- **The answer is a serial number, not a position.** We print the value at place `k`.

Here is Sample 1 as a picture of the box, place by place, with the gate each stub came from:

| place | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| serial | 3 | 5 | 8 | 8 | 8 | 12 | 15 | 21 | 30 |
| gate | A | B | A | A | B | B | A | A | B |

Look at places 1 to 6. They hold 3 stubs from A (`3, 8, 8`) and 3 from B (`5, 8, 12`). And they are not any 3 stubs of A: they are **the first 3** of A. The same for B. Keep this picture in mind; the whole solution grows out of it.

> **Note:** In an interview, ask "do repeats count as separate items?" and "is k counted from 1?" before anything else. With repeats counted, the 4th smallest of `8 8 8` is still 8; with distinct values it would not exist. One wrong guess changes every answer.

The shape of the solution, before we know it:

```
read n, m, q, roll A, roll B -> for each draw (a, b, k): find place k of A[0..a-1] + B[0..b-1] fast -> print q lines
```

Our code uses 0-based arrays, so the sold part of A is `A[0..a-1]` there, and place `k` is index `k - 1` of the imagined box.

### Questions about the input

- How long is a roll? **From 1 to 10^5.**
- How many draws? **From 1 to 10^5.**
- How big is a serial? **From 1 to 10^9.** That fits in a 32-bit `int` (it holds up to 2,147,483,647), so no overflow is possible here. We still store the serials as 64-bit numbers; it costs nothing.
- Are the rolls sorted? **Yes, non-decreasing.** Repeats are allowed inside a roll and across the 2 rolls.
- Can a gate have sold nothing? **Yes,** `a = 0` or `b = 0` is allowed. Not both: `k ≥ 1` and `k ≤ a + b`.
- Can `k` be the last place? **Yes,** `k = a + b` is allowed, and then the answer is the largest sold serial.
- Are the draws in any order? **Yes.** `a` and `b` can go up and down from one draw to the next.

### Questions about the output

- How many lines? **1 per draw, `q` lines.**
- Is there always an answer? **Yes,** because `1 ≤ k ≤ a + b`.
- What if 2 places hold the same serial? Then the answer is that serial. There is nothing to choose.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few draws by hand.

**Example 1:** Sample 1. The 3 draws give `12`, `8` and `30`.

**Why this example?** It has repeats (three 8s), both gates sold something in every draw, and the third draw leaves part of roll A unsold. That third draw is the trap: on the full rolls, place 6 is 12, but with only `3 8` sold at gate A it is 30.

**Example 2:** `A = 10 20 30`, `B = 1 2 3`, draws `(0, 3, 2)`, `(3, 0, 1)`, `(3, 3, 4)` → `2`, `10`, `10`.

**Why this example?** The first 2 draws have 1 gate that sold nothing, so the answer comes from 1 roll alone. In the third draw every serial of B is below every serial of A, so the k smallest take all of B before any of A.

**Example 3:** `A = 7 7 7 7`, `B = 7 7 9`, draws `(4, 3, 5)`, `(4, 3, 7)`, `(1, 1, 2)` → `7`, `9`, `7`.

**Why this example?** Almost everything is the same serial. Any idea that thinks in distinct serials, or that counts "how many stubs are at most 7" in a sloppy way, fails here.

Let's start from place 1 and answer the first draw of Example 1 by hand, the way a person would: look at the front of both sold parts and take the smaller stub each time.

- Fronts are A: `3`, B: `5`. Take 3 from A. Place 1 = 3.
- Fronts are A: `8`, B: `5`. Take 5 from B. Place 2 = 5.
- Fronts are A: `8`, B: `8`. Equal; take A's. Place 3 = 8.
- Fronts are A: `8`, B: `8`. Take A's. Place 4 = 8.
- Fronts are A: `15`, B: `8`. Take 8 from B. Place 5 = 8.
- Fronts are A: `15`, B: `12`. Take 12 from B. Place 6 = 12. Stop: the answer is 12.

This is the **merge** step of merge sort, stopped after `k` stubs. It is correct, and it is our brute force. Now the observations:

- **The k smallest are a front of A plus a front of B.** The merge always takes from the front, so after `k` steps it has taken some first `i` stubs of A and the first `k - i` stubs of B. Here `i = 3`: `3 8 8` and `5 8 12`.
- **So the answer depends on 1 number, `i`.** Once we know how many of the k come from A, the k-th smallest is simply the larger of the 2 last taken stubs: `max(A[i - 1], B[k - i - 1])`. In the hand run, `max(8, 12) = 12`.
- **`i` cannot be anything.** It is at most `a` (A has only `a` sold stubs) and at most `k`. And `k - i` is at most `b`, so `i ≥ k - b`. So `i` lies in `[max(0, k - b), min(a, k)]`.
- **The rolls are sorted, so a guess for `i` can be checked.** That is the door to binary search.

**A wrong turn first.** The lesson of this chapter says "a sorted list, so binary search a value". So let's try: binary search the serial `v`, and for each `v` count how many sold stubs are at most `v` with the library. In Java the hand moves to `Arrays.binarySearch(A, 0, a, v)`, and we take "found at index `idx`" to mean "`idx + 1` stubs are at most `v`". On Example 3, draw 1 (`a = 4`, `b = 3`, `k = 5`), try `v = 7`. In `A = 7 7 7 7`, `Arrays.binarySearch` looks at the middle first, finds a 7 at index 1 and returns 1 (it returns *some* copy of 7, not the last one), so we count 2 stubs instead of 4. In `B = 7 7 9` it also returns index 1, and 2 is right there. The count comes out as 4, below `k = 5`, so the search decides that 7 is too small and moves on to 9. **But this gives the wrong answer!** Place 5 is 7. **Lesson: `Arrays.binarySearch` answers "is it there?", not "how many are at most `v`?". For counts with repeats, you need your own upper bound: the first index with a value greater than `v`.**

With a correct upper bound, the value search does work: `count(v)` is non-decreasing in `v`, and the answer is the smallest `v` with `count(v) ≥ k`. It costs about 30 steps over the values times 2 bound searches per step, so about `30 · 2 · 17 ≈ 1000` steps per draw. That is fine. But there is a neater search that works on the split itself and costs only about 17 steps. Let's find it.

**A second wrong turn.** Someone sees "k-th smallest of two sorted lists" and remembers the textbook version where the whole lists are used. So they search the split over `[max(0, k - m), min(n, k)]` with the whole rolls. On draw 3 of Example 1 (`a = 2`, `b = 4`, `k = 6`), that search may take 3 stubs from A: `3 8 8`, plus `5 8 12` from B, and prints 12. **But this gives the wrong answer!** Gate A sold only 2 tickets; its third stub, 8, was never in the box, so the 6 sold stubs are `3 8 5 8 12 30` and place 6 is 30. **Lesson: when a question uses a front part of a list, every bound in the search must use the length of that part (`a` and `b`), never the length of the whole list.**

### Brute force

The plain way is the hand run: merge the 2 sold parts from the front and stop at place `k`.

```
for each draw (a, b, k):
    i = 0, j = 0
    repeat k times:
        if j == b, or (i < a and A[i] <= B[j]): last = A[i], i += 1
        else: last = B[j], j += 1
    print last
```

It is clearly correct: it builds the box from the smallest stub up, exactly as the committee would lay it out, and reads place `k`. The test `j == b` means "B's sold part is used up, take from A"; the test `i < a` keeps us from taking an unsold stub of A. An even simpler brute force copies both sold parts into a list, sorts it and reads index `k - 1`. That is our checker for small tests.

How slow is it? A draw costs up to `k` steps, and `k` can be `a + b = 2 · 10^5`. With `q = 10^5` draws that is up to `2 · 10^10` steps. In our largest test, 24000 draws reach `k` close to `2 · 10^5`, about `4.8 · 10^9` steps, and the C++ version runs for almost 6 seconds against a 1 second limit.

Where is the waste? To reach place `k`, the merge walks through all `k - 1` places before it. But we only need to know where the split is, and the split is 1 number between `max(0, k - b)` and `min(a, k)`.

Why not merge the 2 whole rolls once, before the draws? Because every draw uses different front parts. Place `k` of the full merge is not place `k` of the box when some tickets are unsold; draw 3 of Example 1 shows it (12 against 30).

### Optimal

Let `i` be how many of the `k` smallest stubs come from A, and `j = k - i` how many come from B. We need a test that tells us, for a guess `i`, whether the true split is at `i`, to its left or to its right.

Take the first `i` sold stubs of A, `A[0..i-1]`, and the first `j` of B, `B[0..j-1]`. These `k` stubs are exactly the `k` smallest when nothing outside is smaller than something inside. Only 2 pairs can break this:

1. **B's last taken stub `B[j - 1]` is larger than A's next stub `A[i]`.** Then `A[i]` should be in and `B[j - 1]` out: we took **too few** from A. The true `i` is larger.
2. **A's last taken stub `A[i - 1]` is larger than B's next stub `B[j]`.** Then we took **too many** from A. The true `i` is smaller.

Now the key fact. Let `top = min(a, k)`, the largest possible `i`. Define, for `i` from `max(0, k - b)` to `top`:

```
ok(i) = (i == top) or (B[k - i - 1] <= A[i])
```

As `i` grows, `A[i]` can only grow (A is sorted) and `B[k - i - 1]` can only shrink (we look further left in B). So once `B[k - i - 1] <= A[i]` holds, it keeps holding for every larger `i`. **`ok` is false, false, ..., false, true, true, ..., true.** It is monotone, so binary search finds the first true `i`. That `i` is the split:

- `ok(i)` is true, so case 1 does not happen at `i`.
- If `i > max(0, k - b)`, `ok(i - 1)` is false, so `B[k - i] > A[i - 1]`. That is exactly "case 2 does not happen": `A[i - 1] < B[j]`.

So the first `i` and the first `k - i` are the `k` smallest, and place `k` holds the larger of the 2 last taken stubs. A side that gives 0 stubs has no last stub, and we skip it.

Why is `ok(top)` safe to call true without looking? At `i = top`, either `i = a` (A has no next sold stub, so case 1 cannot happen) or `i = k` (we take nothing from B, so there is no `B[j - 1]`). So the search only needs to test `i` from `max(0, k - b)` to `top - 1`, and there both `A[mid]` and `B[k - mid - 1]` exist: `mid < a`, and `k - mid - 1 ≤ b - 1` because `mid ≥ k - b`. So the search never reads outside the sold parts. That is why the bounds must use `a` and `b`, and why `top` is the default answer.

This is the course template in its "first true" form: `lo = max(0, k - b)`, `hi = top - 1`, `ans = top`. While `lo <= hi`, test `mid = lo + (hi - lo) / 2`. On true, remember it with `ans = mid` and keep looking left with `hi = mid - 1`; on false, `lo = mid + 1`. The invariant: every `i` below `lo` is false, and `ans` is the smallest true `i` seen so far (or `top`). Each round drops `mid`, so the loop ends with `lo = hi + 1`, and `ans` is the first true `i`.

> **Note:** You may meet a shorter form elsewhere, `while (lo < hi)` with `hi = mid` on true, which ends with `lo == hi` on the answer. It is correct too, but this course keeps 1 template, the closed one with `ans`, so that every search in the chapter has the same shape.

Let's walk draw 1 of Example 1: `a = 5`, `b = 4`, `k = 6`. `lo = max(0, 6 - 4) = 2`, `top = min(5, 6) = 5`, so `hi = 4` and `ans = 5`.

| step | lo | hi | ans | mid | j = k - mid | B[j - 1] | A[mid] | B[j - 1] <= A[mid]? |
|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 4 | 5 | 3 | 3 | 12 | 15 | yes, ans = 3, hi = 2 |
| 2 | 2 | 2 | 3 | 2 | 4 | 30 | 8 | no, lo = 3 |

The loop ends with `lo = 3 > hi = 2`, so `i = ans = 3` and `j = 3`. The last taken stubs are `A[2] = 8` and `B[2] = 12`, so place 6 is `max(8, 12) = 12`. It matches the merge.

Draw 2: `a = 3`, `b = 2`, `k = 4`. `lo = 2`, `hi = 2`, `ans = 3`. One test: `mid = 2`, `j = 2`, `B[1] = 8 <= A[2] = 8`, yes, `ans = 2`, `hi = 1`. So `i = 2`, `j = 2`, and the answer is `max(A[1], B[1]) = max(8, 8) = 8`. With the tie, the search took the 8s of A first; it does not matter which copy of 8 is "inside", because they are equal.

Draw 3: `a = 2`, `b = 4`, `k = 6`. `lo = max(0, 6 - 4) = 2`, `top = min(2, 6) = 2`, so `hi = 1` and `ans = 2`. The loop does not run: there is only 1 possible split, all of A and all of B. The answer is `max(A[1], B[3]) = max(8, 30) = 30`.

And Example 2, draw 3: `A = 10 20 30`, `B = 1 2 3`, `a = b = 3`, `k = 4`. `lo = 1`, `hi = 2`, `ans = 3`. `mid = 1`, `j = 3`: `B[2] = 3 <= A[1] = 20`, yes, `ans = 1`, `hi = 0`. The loop ends, so `i = 1`, `j = 3`: 1 stub from A and all 3 from B. The answer is `max(A[0], B[2]) = max(10, 3) = 10`.

Example 2, draw 1: `a = 0`, `b = 3`, `k = 2`. `lo = max(0, -1) = 0`, `top = min(0, 2) = 0`, so `hi = -1`, the loop does not run, and `i = ans = 0`, `j = 2`. The A side gives 0 stubs and is skipped; the answer is `B[1] = 2`.

> **Note:** Start `win` from the B side or the A side only when that side gives at least 1 stub. Our code sets `win = A[i - 1]` when `i > 0`, then takes `B[j - 1]` when `j > 0` and it is larger. Since every serial is at least 1, starting `win` at 0 is safe; with negative values you would start from a real stub instead.

**C++.**

```cpp
int lo = max(0, k - b), hi = min(a, k) - 1, ans = min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[j - 1] <= A[mid]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int i = ans, j = k - i;
long long win = 0;
if (i > 0) win = A[i - 1];
if (j > 0 && B[j - 1] > win) win = B[j - 1];
```

`max(0, k - b)` compares 2 `int` values, so `std::max` is happy. The serials are stored as `long long`; they fit in `int`, but a wider type keeps the comparison and the printing simple if the limits grow.

**Java.**

```java
int lo = Math.max(0, k - b), hi = Math.min(a, k) - 1, ans = Math.min(a, k);
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    int j = k - mid;
    if (B[j - 1] <= A[mid]) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
int i = ans, j = k - i;
long win = 0;
if (i > 0) win = A[i - 1];
if (j > 0 && B[j - 1] > win) win = B[j - 1];
```

No library search is needed, and none of `Arrays.binarySearch`'s problems with repeats can reach us: we compare 2 array cells directly.

**Why is it correct, in 1 paragraph?** The `k` smallest stubs of the box are always a front of A's sold part plus a front of B's sold part, so they are described by `i`. For a guess `i`, "B's last taken stub is at most A's next stub" is false for every `i` below the true split and true from the true split on, because A only grows and B only shrinks as `i` moves right. The binary search finds the first true `i`; the previous `i` being false gives the other half of the condition. With both halves, nothing outside the `k` is smaller than anything inside, so the largest stub inside is place `k`.

**Complexity boxes.** The merge is O(k) per draw. What could be better? O(1) per draw would need a table for every `(a, b, k)`, far too many. O(log) per draw is what a binary search gives, and the split is 1 number in a range of size at most `min(a, k) + 1`, so about 17 tests at most. The value search with a correct upper bound is also O(log), but with 2 nested searches; the split search is the cleanest.

## Writing The Solution

If the split picture and the monotone test are clear, the code is short. Sanity checks first:

- Are `lo` and `hi` built from `a` and `b`, not from `n` and `m`?
- Is the test `B[j - 1] <= A[mid]` with `j = k - mid`, and does `hi` start at `min(a, k) - 1` with `ans = min(a, k)`?
- Is it `ans = mid; hi = mid - 1` on true and `lo = mid + 1` on false, with `while (lo <= hi)` and `mid = lo + (hi - lo) / 2`?
- Does the answer skip a side with 0 stubs (`i == 0` or `j == 0`)?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the input size.** The largest tests have 2 · 10^5 serials and up to 10^5 draws, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the output in 1 string before printing.

**Test it against the brute force.** A short stress loop helps a lot here: make random rolls of length up to 10 with serials from 1 to 5 (so there are many repeats), random draws with `a`, `b` and `k` in range, and compare the binary search with "copy, sort, read place `k`". It finds a `<` written as `<=` in the wrong place, a forgotten `ans = mid`, and `n` used for `a`, all within a few hundred tries. Serials from 1 to 5 matter: with all-distinct serials, some repeat bugs never show.

[[code-tabs]]

The C++ and Java code match step by step: read the 2 rolls, then for each draw set `lo` and `hi`, run the search, and read the answer from the 2 last taken stubs. The C version is the same with `scanf` and 1 output buffer. JavaScript keeps the serials as plain numbers, which hold every whole number up to about 9 · 10^15 exactly, and serials stop at 10^9. In JavaScript, `(hi - lo) >> 1` is a fast way to halve a small non-negative integer; it is safe here because `hi - lo` is far below 2^31.

## Testing / Reflection

Let's run the code on Sample 1. We watch each tested split: how many stubs from A, how many from B, and the 2 stubs compared. Then the answer of each draw.

[[visual:two-gates-dry-run]]

Draw 1 tests `i = 3` and `i = 2` and settles on 3 stubs from each gate: 12. Draw 2 tests `i = 2` once: 8. Draw 3 has only 1 possible split, so it tests nothing and reads 30.

**Time complexity:** O(n + m) to read the rolls, and O(log(min(a, k))) per draw, at most about 17 tests. So O(n + m + q · log n) in all, about `2 · 10^5 + 10^5 · 17 ≈ 2 · 10^6` simple steps at the limits, against up to `2 · 10^10` for the merge.

**Space complexity:** O(n + m) for the 2 rolls. Each draw uses a few variables.

Interesting observations:

- **The k smallest of 2 sorted lists are 2 fronts.** That turns a question about values into a question about 1 index.
- **Binary search does not need a sorted array to search in.** It needs a yes/no test that is false, then true. Here the test compares 2 cells, 1 from each roll, and its answer flips once as `i` moves right.
- **The bounds do half the work.** `lo = max(0, k - b)` and `hi = min(a, k) - 1` make every tested index valid, so there is no special case inside the loop.
- **Repeats are harmless here.** With equal serials the search may take a copy from A or from B; both give the same value at place `k`.
- **A front part of a sorted list is a sorted list.** That is what makes the draws with unsold tickets as easy as the full rolls, as long as the bounds use `a` and `b`.

How we tested it:

- The brute force, copying and sorting the box, checked every small test.
- Rolls where every A serial is below every B serial, and the other way round, put the split at an end of its range.
- Rolls of 1 repeated serial, and long runs of the same serial on both rolls, catch counting with `Arrays.binarySearch`.
- Draws with `a` and `b` far below `n` and `m`, where the unsold tail starts with small serials of the other roll, catch using the whole rolls.
- Draws with `a = 0` or `b = 0`, and `k = 1` or `k = a + b`, check the empty side and both ends.
- Rolls of 10^5 serials with 24000 draws near `k = 2 · 10^5` catch the merge per draw.

Common mistakes:

- Using `n` and `m` in `lo` and `hi`, so unsold stubs get into the box.
- Forgetting `ans = mid` on true, or starting `ans` at something other than `min(a, k)`, so a draw where every tested `i` is false gets a wrong split.
- Reading `A[i - 1]` when `i == 0`, or `B[j - 1]` when `j == 0`.
- Counting with `Arrays.binarySearch` on repeated serials.
- Merging the whole rolls once and reading place `k` for every draw.

Related problems in this chapter: `best-bid-under-budget` (a floor search on 1 sorted list with the same template), `rotated-shelf-search` (a binary search where the test is not "is the value bigger?" but "which sorted half am I in?") and `flattened-grid-search` (1 sorted list stored as rows).

Interview follow-ups:

- **What is the median of the 2 whole rolls?** It is place `(n + m + 1) / 2` (and for an even total also the next place), so the same search answers it in O(log(min(n, m))).
- **Can you search over the shorter roll only?** Yes. Swap the rolls so that A is the shorter sold part; the range `[max(0, k - b), min(a, k)]` then has at most `a + 1` values.
- **What if there are 3 or more rolls?** The split trick does not extend neatly. A binary search on the value, with a correct upper bound in each roll, works for any number of rolls: O(log V · r · log n) for `r` rolls.
- **What if the box keeps receiving stubs and the draws come live?** Then a structure that supports "insert" and "k-th" is needed, such as a Fenwick tree over compressed serials or an order-statistics tree.
- **What if the rolls are not sorted?** Then the fronts are not the smallest stubs, and the trick fails. Sort a copy first if the draws use whole rolls; for front parts of unsorted rolls you need a persistent or offline structure.

**Revision card:** split `i` in `[max(0, k - b), min(a, k)]`; first `i` with `B[k - i - 1] <= A[i]`; answer `max(A[i - 1], B[k - i - 1])` over the sides with stubs; O(log) per draw; bounds from `a` and `b`, never from `n` and `m`.

**When a question asks for the k-th smallest of 2 sorted lists, stop thinking about values and binary search how many of the k come from the first list.**
