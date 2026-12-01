## Problem

**`n` flat roofs are given as `l r h`: height `h` over every position `x` with `l ≤ x < r`. Print the outline of the highest roofs as key points `x h`, the positions where the outline height changes, from left to right, ending with height 0.**

```text
Input          Output
4              6
1 5 3          1 3
2 4 6          2 6
6 8 2          4 3
7 9 2          5 0
               6 2
               9 0
```

The outline is 3 from position 1, 6 from 2, 3 again from 4, ground from 5, 2 from 6, and ground from 9. At 7 and 8 roofs start and end, but the height stays 2, so they are not key points.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem with a hidden topic. Two clues: "roofs over stretches of the road" (intervals, so sort and **sweep**) and "the highest one at each point" (the maximum of a set that changes, so a **max-heap**). Roofs leave the set when they end, and a binary heap cannot remove from the middle, so the third piece is **lazy deletion**: remove an ended roof only when it reaches the top. You met the same trio in "the shortest show at the mela", with the opposite order in the heap.

Let's break the statement into its **key parts**:

- A roof covers `l ≤ x < r`: the start is covered, the end is **not**. That is a half-open interval.
- At each position the outline is the height of the **tallest** roof above it, or 0.
- We print only positions where the height **changes**.
- The last key point is always a drop to 0, at the right end of the last roof.
- Up to `100000` roofs, positions and heights up to `10^9`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<pair<long long, long long>> roofOutline(vector<Tent> tents);  // key points (x, height)
```

### Questions about the input

- Are roofs sorted? **No.**
- Can roofs touch? **Yes.** A roof ending at 5 and another starting at 5 share no point, because the first does not cover 5.
- Can roofs of the same height overlap? **Yes.** Then the outline does not change where one of them starts or ends inside the other.
- Can positions be `10^9`? **Yes.** So no array with one cell per position.

### Questions about the output

- How many key points can there be? At most `2n`, one per start or end position.
- Must the first key point be at the leftmost roof's start? **Yes**: before it the outline is 0, and at that start it rises.
- Do we print points where the height stays the same? **No.**

### Questions about the speed

- Can we, for every start or end position, look at every roof? That is `2n · n = 2 · 10^10`. **No.**
- So we want `O(n log n)`: a sort and a heap.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
roofs: 1 5 3, 2 4 6, 6 8 2, 7 9 2   ->  (1,3) (2,6) (4,3) (5,0) (6,2) (9,0)
```

**Why this example?** It is the first sample. A tall roof sits on a low one, so when the tall one ends, the outline falls back to the low one, not to the ground. Later two roofs of height 2 overlap: one starts at 7 and the other ends at 8, and neither is a key point.

```text
roofs: 0 10 1, 2 8 2, 4 6 3   ->  (0,1) (2,2) (4,3) (6,2) (8,1) (10,0)
```

**Why this example?** It is the second sample, a step pyramid. When the top roof ends at 6, the outline must find the **next** highest roof that still covers 6. A wrong heap order, or a code that forgets the earlier roofs, gets this wrong.

```text
roofs: 0 5 3, 5 9 3   ->  (0,3) (9,0)
```

**Why this example?** Two roofs of the same height touch at 5. The first does not cover 5, the second does, so the outline is 3 on both sides: no key point at 5. A code that prints a point at every event prints an extra `5 3` here.

### Which tool, and why

The outline can only change at a start or an end, so we **sweep** those positions from left to right, the interval tool of S5. At each position we need the tallest of the roofs that cover it: the roofs that have started and not ended. That set grows at starts and shrinks at ends, and we always want its **maximum**: a **max-heap**. Removing an ended roof from the middle of a heap is not possible cheaply, but it is also not needed: an ended roof matters only if it is on top, so we drop it then. That is **lazy deletion**, and it is safe because the sweep only moves forward, so an ended roof never comes back.

### Brute force

At every start or end position, look at every roof:

```text
xs = sorted set of all l and r
prev = 0
for x in xs:
    cur = max(h of roofs with l <= x < r), or 0
    if cur != prev: print (x, cur); prev = cur
```

The outline is constant between two neighbouring positions of `xs` (no roof starts or ends inside), so checking at each position is enough. This is our `brute.py`. It costs `2n · n` checks. On our anti tests with `40000` roofs that is about `3 · 10^9`, and the C++ version runs for more than 10 seconds.

### Optimal

**Step 1: the positions to look at.** Collect every `l` and every `r`, sort them, and remove duplicates. Between two neighbouring positions the set of covering roofs does not change, so the outline is flat there. Every key point is at one of these positions.

**Step 2: roofs join in order of start.** Sort the roofs by `l` and keep a pointer `k`. At position `x`, push every roof with `l ≤ x` onto a max-heap, as the pair `(height, end)`.

**Step 3: ended roofs leave from the top.** A roof with `end ≤ x` does not cover `x` (half-open), and it will not cover any later position either. Before reading the top, pop while the top's `end ≤ x`. Ended roofs deeper in the heap stay; they do no harm until they reach the top, and then they are popped.

**Step 4: read the height and print on change.** After the pops, the top is a roof that covers `x`: it has started (`l ≤ x`) and not ended (`end > x`). Is it the tallest covering roof? Every covering roof has started, so it was pushed; it has not ended, so it was not popped; so it is in the heap, and the top is at least as tall as it. So the top's height is the outline at `x`, or 0 if the heap is empty. Print `(x, height)` if it differs from the previous height.

```text
xs = sorted distinct l and r values
sort roofs by l; k = 0; heap = empty max-heap of (h, r); prev = 0
for x in xs:
    while k < n and roofs[k].l <= x: push (roofs[k].h, roofs[k].r); k += 1
    while heap not empty and top.r <= x: pop
    cur = top.h if heap not empty else 0
    if cur != prev: print (x, cur); prev = cur
```

**Step 5: the last point is a drop to 0.** The largest position in `xs` is the largest `r`. At it, every roof has ended, the heap is empty after the pops, and the height is 0. Since some roof covered the position just before, the previous height was above 0, so a key point `(max r, 0)` is always printed. That matches the statement's "the last key point has height 0".

### Hand run of the first sample

Roofs sorted by start: `(1,5,3), (2,4,6), (6,8,2), (7,9,2)`. Positions: `1 2 4 5 6 7 8 9`. The heap shows `(height, end)`.

```text
x = 1: push (3,5)                  top (3,5)   height 3  -> point (1,3)
x = 2: push (6,4)                  top (6,4)   height 6  -> point (2,6)
x = 4: top (6,4): 4 <= 4, pop      top (3,5)   height 3  -> point (4,3)
x = 5: top (3,5): 5 <= 5, pop      empty       height 0  -> point (5,0)
x = 6: push (2,8)                  top (2,8)   height 2  -> point (6,2)
x = 7: push (2,9)                  top (2,8)   height 2     no change
x = 8: top (2,8): 8 <= 8, pop      top (2,9)   height 2     no change
x = 9: top (2,9): 9 <= 9, pop      empty       height 0  -> point (9,0)
6 key points
```

### Hand run of the second sample

Roofs: `(0,10,1), (2,8,2), (4,6,3)`. Positions: `0 2 4 6 8 10`.

```text
x = 0:  push (1,10)                 height 1   -> (0,1)
x = 2:  push (2,8)                  height 2   -> (2,2)
x = 4:  push (3,6)                  height 3   -> (4,3)
x = 6:  pop (3,6)   top (2,8)       height 2   -> (6,2)
x = 8:  pop (2,8)   top (1,10)      height 1   -> (8,1)
x = 10: pop (1,10)  empty           height 0   -> (10,0)
```

When the top roof ends, the heap already holds the next tallest roof that is still standing. No search is needed: the heap order does it.

### Hand run of touching roofs

Roofs `(0,5,3)` and `(5,9,3)`, then the same with the second roof at height 4. Positions: `0 5 9`.

```text
equal heights:
x = 0: push (3,5)                         height 3 -> (0,3)
x = 5: push (3,9); pop (3,5): 5 <= 5      height 3    no change
x = 9: pop (3,9)                          height 0 -> (9,0)

different heights:
x = 0: push (3,5)                         height 3 -> (0,3)
x = 5: push (4,9); top is (4,9)           height 4 -> (5,4)
x = 9: pop (4,9); pop (3,5) too           height 0 -> (9,0)
```

In the second case, at `x = 5` the ended roof `(3,5)` is not on top, so it stays in the heap. It is finally popped at `x = 9`, when it comes up to the top after `(4,9)` leaves. That is lazy deletion in action: it waited, harmlessly, until it mattered.

### The outline as a picture

Drawing the first sample helps to see why only starts and ends matter:

```text
height
  6        ####
  5        ####
  4        ####
  3      ########
  2      ########  ######
  1      ########  ######
       0 1 2 3 4 5 6 7 8 9
```

Each `##` column is one unit of road, `x` to `x + 1`. The outline is the top edge of the drawing. It moves only at 1, 2, 4, 5, 6 and 9. Between those positions it is flat, so looking only at the starts and ends of roofs loses nothing.

### Wrong turns

**Wrong turn 1: the end position is covered.** Writing the pop test as `r < x` keeps a roof alive at its own end position. In the first sample the drop to 3 then appears at 5 instead of 4, the stretch of ground between 5 and 6 disappears, and at 9 the roof `(2,9)` still counts, so the final drop to 0 is never printed. Half-open intervals need `r <= x`.

**Wrong turn 2: a point at every event.** Printing `(x, height)` at every start and end gives extra points where the height does not change, like `7 2` and `8 2` in the first sample. The statement asks only for changes, so compare with the previous height.

**Wrong turn 3: a min-heap.** In C++, `priority_queue` with `greater<>` gives the **smallest** on top. For the outline we need the tallest. (In the mela problem we needed the shortest show, so there the min-heap was right. Same tools, opposite order.) In Java the default `PriorityQueue` is a min-heap, so the comparator must be reversed.

**Wrong turn 4: delete ended roofs from the middle.** "When a roof ends, find it in the heap and remove it." A binary heap cannot do that fast. Lazy deletion avoids the problem: an ended roof is only a problem when it is on top.

**Wrong turn 5: an array over positions.** "Make an array of heights for positions 0 to `10^9`, and paint each roof on it." That is `10^9` cells, far too much memory, and painting is `O(n · width)`. Only the start and end positions matter.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the positions sorted and without duplicates? Yes.
- Are roofs pushed when `l <= x`? Yes, the start position is covered.
- Is the pop test `r <= x`? Yes, the end position is not covered.
- Is the heap a **max**-heap by height? Yes.
- Is a point printed only when the height changes? Yes.

A few notes on the languages:

- **C++**: `priority_queue<pair<long long, long long>>` is a max-heap on the first value, the height.
- **Java**: `PriorityQueue` is a min-heap, so use the comparator `(a, b) -> Long.compare(b[0], a[0])`.
- **Python**: `heapq` is a min-heap, so push `(-h, r)` and negate when reading.
- **C**: a small array heap with `push` and `pop` that keep the largest height on top; `qsort` for the positions and the roofs.
- **JavaScript**: a small array heap too; all values stay below `2^53`.

[[code-tabs]]

The code is the same sweep as "the shortest show at the mela": sorted starts, sorted positions, a heap of candidates, and lazy deletion at the top. Only the heap order and the output rule differ.

## Testing / Reflection

Let's watch the code on the first sample: ended roofs dropped from the top of the heap, and key points printed where the highest roof changes height.

[[visual:shamiana-outline-dry-run]]

### What is the time complexity?

Sorting the `2n` positions and the `n` roofs is `O(n log n)`. Every roof is pushed once and popped at most once, each in `O(log n)`. Each position reads the top once. So the **time complexity** is `O(n log n)`: a few million steps for `n = 100000`, against `2 · 10^10` for the brute force.

### What is the space complexity?

`O(n)` for the positions, the heap and the output. Because of lazy deletion, the heap can hold roofs that have already ended, but never more than `n` roofs in all, since each roof is pushed only once.

### Why lazy deletion is safe here

A roof that has ended at position `r` does not cover `r` or anything after it. The sweep only moves to larger positions. So an ended roof can never become useful again, and leaving it in the heap until it reaches the top costs nothing but a little memory. When it does reach the top, the pop test removes it before anybody reads it. This is the same argument as in every lazy-deletion problem in S5: deletion can wait if "deleted" is permanent.

### Reading the code once more

The two `while` loops come in a fixed order at each position: first push the roofs that start here, then pop the roofs that have ended. The push must come first because a roof that starts at `x` covers `x` and must be seen there. The order of the pops does not matter as much, because a roof never starts and ends at the same position (`l < r`), but doing the pops after the pushes means one simple rule: "after both loops, the top covers `x`".

The output keeps `prev`, the last printed height, starting at 0. That is what prevents points where the height does not change, and it is also what makes the first point appear: at the first position some roof starts, so the height is above 0, which differs from `prev = 0`.

### Why the slow idea is really slow

On our anti tests there are `40000` roofs, so `80000` positions, and for each the brute force checks every roof: `3.2 · 10^9` checks, each with two compares. That took more than 10 seconds in C++. At the limits, `100000` roofs, it would be `2 · 10^10`. The sweep does `80000` position steps and `40000` pushes and pops, plus two sorts.

### Ties in the heap

Two roofs with the same height and different ends can sit in the heap together. In C++ the pairs `(height, end)` compare by height first, then by end, so the one that ends later is on top; in our Python version, with `(-height, end)`, the one that ends **earlier** is on top. Does it matter? No. Whichever is on top, the height we read is the same. If the top has ended, it is popped, and the other one, with the same height, takes its place. The only thing that matters for correctness is that an ended roof is never **read**, and the pop loop guarantees that, whatever the order among ties.

### Interesting observations

- The output can have up to `2n` points: with narrow roofs side by side at different heights, every start and every end changes the height.
- Two neighbouring key points never have the same height, by construction. That is a free check on any output.
- The height of a key point is always the height of some roof, or 0.
- A roof that is completely hidden under a taller roof adds nothing to the output, but it still costs one push and one pop. Lazy deletion handles hidden roofs for free: they wait in the heap under the taller one and are popped when they come to the top after their end.
- The number of key points is at most `2n`, and usually much less: on random inputs with tall overlapping roofs, our tests print only a few hundred points for `40000` roofs.
- The outline does not depend on the order of the roofs in the input, only on the set. Shuffling the input must give the same output.
- If all roofs have the same height, the outline is just the union of their intervals: rises at the start of each merged block and drops at its end. That is the "merge intervals" problem of the intervals chapter, seen from the side.

### The same sweep, two problems

It is worth putting this problem next to "the shortest show at the mela" from the same ladder, because the two codes are almost the same.

```text
                    mela shows                      shamiana roofs
questions at        visitor minutes (given)         every start and end (we choose)
heap holds          started shows                   started roofs
heap order          shortest first (min-heap)       tallest first (max-heap)
ended means         end < t (end minute counts)     end <= x (end not covered)
answer              top length, or -1               top height, or 0, printed on change
```

The structure is identical: sort, sweep, push what has started, pop from the top what has ended, read the top. Only three small choices change: where the questions come from, which order the heap uses, and whether the end point belongs to the interval. Getting those three right is the whole difference between a correct and a wrong answer, so write them down before you code.

### Output size

The output can be large: up to `2n` key points, each a line. For `100000` roofs that is up to `200000` lines. Building the whole output in one string (C++), a `StringBuilder` (Java) or a joined list (Python, JavaScript) and printing it once is much faster than printing line by line with a flush each time. Our tests keep the output under 1 MB, but the habit matters on real judges.

### Quick checks on any answer

- The positions of the key points are strictly increasing.
- Neighbouring key points have different heights.
- The first key point's height is above 0, and the last one's is exactly 0.
- Every key point is at some roof's `l` or `r`.
- The number on the first line equals the number of lines that follow.
- Adding a roof that lies completely under a taller one must not change the output at all.
- On small tests, compare with the brute force.

### How our anti tests are built

- **40000 random roofs** over positions up to `10^6`: the brute force does about `3 · 10^9` checks.
- **A few wide tall roofs over many low ones**: few key points, but the brute force still checks every roof for every position.
- **Many narrow roofs**: up to `2n` key points, against output mistakes.
- **Touching roofs of equal heights**: against a point at every event and against treating the end as covered.

### How to test your own code

The brute force is a dozen lines and safe, because it does not use a heap at all: it simply asks every roof at every position. Compare on thousands of random tests with positions from 0 to 30 and heights from 1 to 5. Small heights make equal heights common, and small positions make touching roofs common: the two places where outline codes break. Then time one test with `40000` random roofs.

### Common mistakes

Most of these are about the ends of the intervals.

- Treating the end position as covered.
- Printing a point at every event.
- A min-heap instead of a max-heap, or a Java comparator left in its default (smallest first) order.
- Forgetting to print the final drop to 0, for example by stopping the sweep at the last start instead of the last end.
- Pushing a roof only after reading the top at its start position.
- An array over all positions.
- Looking at every roof for every position: right, but too slow.
- Printing the key points without the count line first.

### Edge cases our tests check

One narrow roof (the smallest outline, 2 key points), two touching roofs of the same height and of different heights, the widest and tallest roof hiding a small one, a roof at the far end, a roof of the same height inside another, overlapping equal roofs given out of order, a chain of touching equal roofs, a dip between two tall roofs, a gap to the ground, three roofs over the same stretch, a tall narrow roof on a low wide one, a step pyramid, outlines where every position is a key point, and nested roofs of one height.

### Where this shows up for real

The outline of overlapping rectangles is the "skyline" of a city seen from far away, and the same sweep computes it for maps and games. It also answers "the highest bid active at each moment" in an auction, "the peak load at each time" of overlapping jobs with weights, and "the most expensive tariff in force" over a timeline of overlapping price plans.

For the decorator in Jodhpur, the sweep is a walk along the road with a notebook. At each place where a shamiana starts, he writes its height and where it ends on a sorted list, tallest first. Before reading the tallest, he crosses out any shamiana on top of the list that has already ended. If the tallest height is different from the one he wrote last, he hammers a nail for the light string there.

### Interview follow-ups

- "Also print the total area under the outline." Between neighbouring key points the height is constant, so add `height × (next x - x)`. In the first sample that is `3·1 + 6·2 + 3·1 + 0·1 + 2·3 = 24`. Use 64 bits: heights and widths up to `10^9` make products up to `10^18`.
- "Roofs arrive online, and after each one print the outline." Each new roof can change many key points; a balanced tree of key points, or a segment tree over compressed positions with "max assign" updates, is the next tool.
- "Find the highest point of the outline only." That is just the tallest roof; no sweep needed.
- "Roofs are slanted, not flat." Then the outline is made of line pieces, and the sweep must compare lines, not numbers: a much harder geometry problem.
- "Count positions (integer points) where at least two roofs overlap at the outline height." A sweep with counts per height in the heap, or a second pass, handles it.

**Reflection: an outline of overlapping intervals changes only at their ends, so sweep the ends in order. A max-heap holds the roofs that have started, lazy deletion drops the ended ones when they reach the top, and a key point is printed only when the top's height changes.**
