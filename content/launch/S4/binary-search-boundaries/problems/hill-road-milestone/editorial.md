## Problem

**Given heights `h[1..n]` that strictly rise to a top and then strictly fall, answer `q` questions: on which boards is the height exactly `x`? Print the 1 or 2 board numbers in increasing order, or `-1`.**

```
Input:
7 4
120 340 560 910 700 340 150
340
910
500
150

Output:
2 6
4
-1
7
```

The path climbs 120, 340, 560 to the top 910 on board 4, then comes down 700, 340, 150. The height 340 is passed twice, on board 2 going up and on board 6 going down. The top is on 1 board only. 500 is never shown, and 150 is only on the way down.

## Understand The Problem

Let's not jump to code. The whole problem lives in the shape of the path, so let's look at it first.

Here is Sample 1 with 0-based indexes (the code will use these) and the board numbers (the output uses these):

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| board | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| h | 120 | 340 | 560 | 910 | 700 | 340 | 150 |
| side | up | up | up | top | down | down | down |

**The path is 2 sorted lists glued at the top.** From index 0 to the top (index 3), the heights go up: that part is sorted in increasing order. After the top, they go down: that part is sorted in decreasing order. Such a list is often called **bitonic**: 1 rise, then 1 fall.

What does "strictly" give us?

- **On the way up, every height appears at most once.** A strictly rising list has no repeats.
- **On the way down, every height appears at most once.** Same reason.
- **So any height is on at most 2 boards**, 1 on each side. And the top height is on exactly 1 board, because it is bigger than everything else.
- **The top is unique.** No 2 neighbouring boards have the same height, so there is no flat stretch at the top.

Either side can be empty. If the path only falls (Sample 2), the top is board 1 and the "up" side is just the top itself. If it only rises (Sample 3), the top is board `n` and the "down" side is empty.

For each question the answer is 1 of 4 shapes: `-1` (the height is on no board), 1 board on the way up, 1 board on the way down, or 2 boards, the one going up first. The board going up always has the smaller number, because it comes before the top.

> **Note:** "Strictly" in a statement is never decoration. Here it is what makes the top unique, the sides sorted, and the answer at most 2 boards. If the path could have flat stretches, all 3 would break, and so would the binary search for the top.

The shape of the solution, before we know it:

```
read n, q and h[0..n-1] -> find the top (once) -> for each x, search the up side and the down side -> print the boards or -1
```

### Questions about the input

- How many boards? **From 1 to 10^5.**
- How many questions? **From 1 to 2 · 10^5.** Twice as many questions as boards is possible.
- How big is a height? **From 1 to 10^9.** It fits in a 32-bit `int`; we keep `long long` / `long` out of habit.
- Can the top be the first or the last board? **Yes.** Then 1 side is empty.
- Can 2 boards on the same side show the same height? **No,** because each side is strict.
- Is the asked height always on the path? **No.** Many answers are `-1`.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- How many numbers on a line? **1 or 2 board numbers, or the single value `-1`.**
- In what order? **Increasing.** The board on the way up comes first.
- Board numbers or indexes? **Board numbers, from 1.** The code works with 0-based indexes and adds 1 when it prints.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, `h = 120 340 560 910 700 340 150`, asked `340`, `910`, `500`, `150` → `2 6`, `4`, `-1`, `7`.

**Why this example?** It has all 4 shapes of answer: a height on both sides, the top (1 board, not 2), a height on neither side that still lies between the lowest and the top, and a height only on the way down.

**Example 2:** Sample 2, `h = 50 40 30 20`, asked `50`, `25` → `1`, `-1`.

**Why this example?** The path only falls. The top is the very first board, and the "up" side is just that board. A program that thinks the top must be in the middle breaks here.

**Example 3:** Sample 3, `h = 10 20 30 40 50`, asked `50`, `10`, `35` → `5`, `1`, `-1`.

**Why this example?** The path only rises, so the "down" side is empty and the top is the last board. It checks the default of the top search, where "the path goes down after board `i`" is never true.

**Example 4:** `h = 1 2 3 4 5 4 3 2 1`, asked `4`, `5`, `1` → `4 6`, `5`, `1 9`.

**Why this example?** Every height except the top is on 2 boards. It shows that the 2 sides are searched separately and that the answers are not always next to the top: `1` is on the first and the last board.

Let's start from index 0 and answer Example 1 by hand. First, where is the top? Walk and look for the first step down:

- `h[0] = 120` to `h[1] = 340`: up.
- `h[1] = 340` to `h[2] = 560`: up.
- `h[2] = 560` to `h[3] = 910`: up.
- `h[3] = 910` to `h[4] = 700`: **down.** So the top is index 3, board 4.

The up side is `h[0..3] = 120 340 560 910`, the down side is `h[4..6] = 700 340 150`. Now the questions:

- `340`: up side, yes, index 1 (board 2). Down side, yes, index 5 (board 6). Print `2 6`.
- `910`: up side, index 3 (board 4). Down side has only heights below 910, so no. Print `4`.
- `500`: up side has 340 and 560 around it, no 500. Down side has 700 and 340 around it, no 500. Print `-1`.
- `150`: up side starts at 120 and the next is 340, no 150. Down side, index 6 (board 7). Print `7`.

Observations:

- **The top does not depend on the question.** We find it once.
- **Each side is a sorted list.** Searching a sorted list is exactly what the binary search template is for, O(log n) per side.
- **The down side is sorted the other way.** The same template works, but "move right" now means "the height in the middle is still too high".
- **The top belongs to exactly 1 side.** If both sides include it, the top height is found twice.
- **A height above the top is on no board.** That check costs 1 comparison and skips both searches.

**A wrong turn first.** The path "is almost sorted", so the hand writes 1 binary search over the whole list. On Example 1, asked 340: `lo = 0, hi = 6`, `mid = 3`, `h[3] = 910 > 340`, so `hi = 2`. `mid = 1`, `h[1] = 340`, found: print `2`. **But this gives the wrong answer!** The answer is `2 6`; board 6 is on the other side of the top, and the search threw that side away at its first step. Asked 150 it is worse: `mid = 3` throws away the right side again, and the left side has no 150, so it prints `-1`. **Lesson: 1 binary search needs 1 sorted range. A bitonic list is 2 sorted ranges, so find the seam first.**

**A second wrong turn.** We find the top, split, and copy the up-side search to the down side unchanged. On Example 1, asked 150, down side `h[4..6] = 700 340 150`: `lo = 4, hi = 6`, `mid = 5`, `h[5] = 340`. The copied code says "340 > 150, so go left": `hi = 4`. `mid = 4`, `h[4] = 700 > 150`, `hi = 3`, empty. It prints `-1`. **But this gives the wrong answer!** On a falling list, a middle height that is too high means the answer is further **right**, where the path is lower. **Lesson: the template's direction comes from the order of the range. On a decreasing range, turn the comparison round: `h[mid] > x` means `lo = mid + 1`.**

**A third wrong turn.** "The top is on both sides of itself", so we search `h[0..p]` and `h[p..n-1]`. Asked 910 on Example 1, both searches find index 3, and we print `4 4`. **But this gives the wrong answer!** The top is 1 board. **Lesson: when you split a list into parts, every index must belong to exactly 1 part. Here the up side is `0..p` and the down side starts at `p + 1`.**

### Brute force

The plain way follows the story: for each asked height, look at every board.

```
for each asked height x:
    res = empty list
    for i = 0 .. n-1:
        if h[i] == x: add i + 1 to res
    print res, or -1 if it is empty
```

It is clearly correct, and the order comes for free, because it walks the boards from left to right. It is a perfect checker for small tests.

How slow is it? Every question looks at all `n` boards. With `n = 10^5` and `q = 2 · 10^5`, that is `2 · 10^10` comparisons. In our largest tests (8 · 10^4 boards and 2 · 10^5 questions) it is `1.6 · 10^10` comparisons, and the C++ version runs for about 8 seconds against a 1 second limit. Even the tests with 6.4 · 10^4 boards and 6.4 · 10^4 questions take it about 2 seconds.

Where is the waste? Each side is sorted, and the scan ignores it. A sorted side of 5 · 10^4 boards can answer "is `x` here?" in about 16 looks instead of 5 · 10^4.

### Optimal

**Step 1: find the top, once.** Look at the test "the path goes down right after index `i`", that is `h[i] > h[i + 1]`, for `i = 0..n-2`. Before the top it is false (the path still rises). At the top and after it, it is true (the path falls). So it is **false, false, ..., true, true**, and the top is the **first true**. If it is never true, the path only rises and the top is `n - 1`.

```
lo = 0, hi = n - 2, p = n - 1
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if h[mid] > h[mid + 1]: p = mid, hi = mid - 1
    else: lo = mid + 1
```

Note `hi = n - 2`, not `n - 1`: the test reads `h[mid + 1]`, which must exist. For `n = 1` the loop does not run at all, and `p = 0` is the only board.

Let's run it on Example 1: `lo = 0, hi = 5`. `mid = 2`: `560 > 910`? No, so `lo = 3`. `mid = 4`: `700 > 340`? Yes, so `p = 4, hi = 3`. `mid = 3`: `910 > 700`? Yes, so `p = 3, hi = 2`. The loop ends with `p = 3`. 3 looks instead of walking 4 steps; on 10^5 boards it is about 17 looks.

**Step 2: the up side.** Search `h[0..p]` with the plain template: if `h[mid] == x`, found at board `mid + 1`; if `h[mid] < x`, go right (`lo = mid + 1`); else go left (`hi = mid - 1`).

**Step 3: the down side.** Search `h[p+1..n-1]` with the comparison turned round: if `h[mid] == x`, found; if `h[mid] > x`, the path is still too high, go right (`lo = mid + 1`); else go left (`hi = mid - 1`). When `p = n - 1` this range is empty and the loop does not run.

**Step 4: print.** The up-side board first, then the down-side board; or `-1` if neither search found `x`.

**A cheap shortcut.** Before the searches, if `x > h[p]`, the height is above the top and on no board: print `-1` at once. It does not change the complexity, but questions like that cost 1 comparison instead of 2 searches.

**Why is it correct?** The test `h[i] > h[i + 1]` is false for every `i` before the top, because the path strictly rises there, and true for every `i` from the top on, because it strictly falls there. So first true is exactly the top. The up side `h[0..p]` is strictly increasing, so the plain template finds `x` there if and only if it is there. The down side `h[p+1..n-1]` is strictly decreasing; for a decreasing range, "the middle is too high" means every index to the left of `mid` is even higher, so throwing them away is safe, and the turned template finds `x` if and only if it is there. Every index is in exactly 1 of the 2 ranges, so no board is missed and none is printed twice. And all up-side boards come before all down-side boards, so printing the up-side board first gives increasing order.

Let's walk the questions of Example 1 with `p = 3`:

- `340`: up side `0..3`: `mid = 1`, `h[1] = 340`, found, board 2. Down side `4..6`: `mid = 5`, `h[5] = 340`, found, board 6. Print `2 6`.
- `910`: up side: `mid = 1` (340 < 910, `lo = 2`), `mid = 2` (560 < 910, `lo = 3`), `mid = 3`, found, board 4. Down side: `mid = 5` (340 < 910, go left, `hi = 4`), `mid = 4` (700 < 910, `hi = 3`), empty. Print `4`.
- `500`: up side: `mid = 1` (340 < 500, `lo = 2`), `mid = 2` (560 > 500, `hi = 1`), empty. Down side: `mid = 5` (340 < 500, `hi = 4`), `mid = 4` (700 > 500, go right, `lo = 5`), empty. Print `-1`.
- `150`: up side: `mid = 1` (340 > 150, `hi = 0`), `mid = 0` (120 < 150, `lo = 1`), empty. Down side: `mid = 5` (340 > 150, go right, `lo = 6`), `mid = 6`, found, board 7. Print `7`.

And Example 2, `h = 50 40 30 20`: the top search has `lo = 0, hi = 2`; `mid = 1` (`40 > 30`, yes, `p = 1, hi = 0`), `mid = 0` (`50 > 40`, yes, `p = 0, hi = -1`). So `p = 0`, the up side is just board 1, and the down side is `h[1..3]`. Asked 50: up side finds it at board 1, down side `mid = 2` (30 < 50, go left, `hi = 1`), `mid = 1` (40 < 50, `hi = 0`), empty. Print `1`.

> **Note:** In the top search, the default `p = n - 1` is not a detail. It is the answer for every path that only rises, like Example 3, where the test is never true. A first-true search always needs a default for "never true", and the right default comes from the story, not from the code.

**C++.**

```cpp
int lo = 0, hi = n - 2, p = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { p = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// for each asked height x (after the x > h[p] shortcut):
vector<int> res;
lo = 0; hi = p;                       // up side, increasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { res.push_back(mid + 1); break; }
    if (h[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
lo = p + 1; hi = n - 1;               // down side, decreasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { res.push_back(mid + 1); break; }
    if (h[mid] > x) lo = mid + 1;
    else hi = mid - 1;
}
```

The only difference between the 2 searches is 1 character, `<` or `>`, in the move. That is exactly why the second wrong turn is so easy to make.

**Java.**

```java
int lo = 0, hi = n - 2, p = n - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] > h[mid + 1]) { p = mid; hi = mid - 1; }
    else lo = mid + 1;
}
// for each asked height x (after the x > h[p] shortcut):
int first = -1, second = -1;
lo = 0; hi = p;                       // up side, increasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { first = mid + 1; break; }
    if (h[mid] < x) lo = mid + 1;
    else hi = mid - 1;
}
lo = p + 1; hi = n - 1;               // down side, decreasing
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (h[mid] == x) { second = mid + 1; break; }
    if (h[mid] > x) lo = mid + 1;
    else hi = mid - 1;
}
```

Java keeps 2 plain `int`s instead of a list, since there are at most 2 boards. Then it prints `-1`, 1 of them, or both.

**Other ways that also pass.** In C++ the library can search a decreasing range if you pass the order: `lower_bound(h.begin() + p + 1, h.end(), x, greater<long long>())` returns the first position whose height is not greater than `x`; check that it is inside the range and equals `x`. On the up side, plain `lower_bound(h.begin(), h.begin() + p + 1, x)` does the same. Another trick is to search the down side on the values `-h[i]`, which are increasing. All of these give the same answers as the 2 templates.

> **Note:** You may know a binary search written `while (lo < hi)` with `hi = mid`. That half-open form also finds the top correctly when it is written with care, but in this chapter every search uses the 1 closed template, `while (lo <= hi)` with `lo = mid + 1` and `hi = mid - 1`, so the code of every problem looks the same.

**Complexity boxes.** The brute force is O(n · q). Finding the top is O(log n), once. Each question is 2 searches of O(log n). So the searches are O(q log n), and with reading the input the total is O((n + q) log n) at most, in practice O(n + q log n). Could we answer each question in O(1)? With a hash map from height to its boards, yes, after O(n) setup. That also passes, but it ignores the shape, and the shape is what this chapter trains.

## Writing The Solution

If the split at the top and the turned comparison are clear, the code is short. Sanity checks first:

- Does the top search use `hi = n - 2`, so `h[mid + 1]` always exists?
- Is the default `p = n - 1`, for a path that only rises?
- Does the up side cover `0..p` and the down side `p + 1..n-1`, with no overlap?
- Is the comparison on the down side turned round (`h[mid] > x` means `lo = mid + 1`)?
- Are board numbers printed as `mid + 1`, the up-side board first?
- Is `-1` printed when both searches find nothing, and only then?
- Is the input read fast, and are all `q` lines collected in 1 output string?

**About the input size.** The largest tests have 8 · 10^4 heights and 2 · 10^5 questions, close to 900 KB of input. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output in 1 string before printing.

**Test it against the brute force.** A small script that makes random bitonic lists with `n` up to 10, asks every height from 0 to the top plus 1, and compares the 2 programs, finds all 3 wrong turns at once. Make sure the script also makes lists whose top is the first or the last board, and lists where many heights are on both sides; those are the cases that break the boundaries of the 2 ranges.

[[code-tabs]]

The C++ and Java code match step by step: read the input, find the top with first true, then for each question try the shortcut, search the up side, search the down side, and print. The C version is the same program with `scanf` and an output buffer, and the JavaScript version reads all numbers at once; heights up to 10^9 are exact in a JavaScript number.

## Testing / Reflection

Let's run the code on Sample 1. We watch the top found once, then each question searched on both sides.

[[visual:hill-path-dry-run]]

The top search ends at index 3, height 910. Height 340 is found on both sides, boards 2 and 6. 910 is found only on the up side. 500 is found on neither side. 150 is found only on the down side, board 7.

**Time complexity:** O(n) to read the heights, O(log n) once for the top, and O(log n) per question for the 2 searches, so O(n + q log n) in all. For `n = 10^5` and `q = 2 · 10^5` that is about `2 · 10^5 · 2 · 17`, under `7 · 10^6` steps, against up to `2 · 10^10` for the brute force.

**Space complexity:** O(n) for the heights. The top and the answer of a question are a few numbers.

Interesting observations:

- **A bitonic list is 2 sorted lists glued at the top.** Find the top, and every sorted-list tool works on each part.
- **The top is a first-true search.** "Goes down right after `i`" is false then true, the same pattern as every boundary in this chapter.
- **A decreasing range needs the turned comparison, nothing else.** The loop, the middle and the bounds stay the same.
- **Strictness bounds the answer.** At most 1 board per side, so at most 2 per question, and exactly 1 for the top.
- **Splits must not overlap.** `0..p` and `p + 1..n-1` cover every board exactly once.

How we tested it:

- The brute force, a scan per question, checked every small test.
- Paths that only rise and paths that only fall check the default of the top search and the empty side.
- Tops at board 2 and at board `n - 1` check the edges of both ranges.
- Paths where most heights are on both sides, and questions that ask for those heights, catch searching only 1 side.
- Questions for the top height catch giving the top to both sides.
- Every sample and most random tests catch the down side searched as if it were rising.
- 8 · 10^4 boards with 2 · 10^5 questions, and 6.4 · 10^4 boards with 6.4 · 10^4 questions, catch the O(n · q) scan.

Common mistakes:

- 1 binary search over the whole path.
- Searching the down side with the up-side comparison.
- Including the top in both ranges, so it is printed twice.
- Using `hi = n - 1` in the top search, so `h[mid + 1]` reads past the end.
- Forgetting the default `p = n - 1` for a path that only rises.
- Printing indexes instead of board numbers, or the 2 boards in the wrong order.

Related problems in this chapter: `rotated-repeats-exist` (a sorted list turned round, also split into 2 sorted runs before searching), `first-and-last-roll-call` (first true and last true on a sorted list with repeats) and `rotated-floor-ceil` (nearest values on both runs of a turned list).

Interview follow-ups:

- **What if the path can have flat stretches (equal neighbours)?** Then the top can be a plateau and the test `h[i] > h[i + 1]` is no longer false then true everywhere. With flats only at the top, use `h[i] > h[i + 1]` for the end of the rise and `h[i] < h[i + 1]` from the right for the start; with flats anywhere, a binary search for the top can need O(n) in the worst case.
- **What if the question is "the nearest board whose height is at least `x`"?** On the up side it is a first true of `h[i] >= x`; on the down side a last true of `h[i] >= x`. Compare the 2 by distance.
- **What if you can only call a function `height(i)` and want few calls?** The top costs about `log n` calls, and each question about `2 log n`. That is the classic "search in a mountain array" interview task.
- **What if the path rises and falls several times?** Then it is not bitonic, and there is no single top. You would need all the turning points, found once in O(n), and a search on each monotone piece.
- **What if heights change between questions?** A change can break the shape. Then a map from height to boards, updated on each change, is simpler than keeping the order.

**Revision card:** top `p` = first true of `h[i] > h[i + 1]` on `i = 0..n-2`, default `n - 1`; search `h[0..p]` with the plain template and `h[p+1..n-1]` with the comparison turned round; up-side board first, else `-1`; O(n + q log n); never give the top to both sides.

**When a list is sorted in 2 directions, find the turning point once, and search each part with the comparison that matches its own order.**
