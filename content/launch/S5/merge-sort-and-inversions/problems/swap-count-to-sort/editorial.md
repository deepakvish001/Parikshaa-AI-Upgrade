## Problem

**For each line of students, find the fewest swaps of neighbours that put the line shortest first, and the fewest that put it tallest first. Students of equal height are never swapped.**

```text
Input        Output
2            2 1
3            2 3
3 1 2
4
2 2 1 3
```

In `3 1 2`, shortest first needs 3 to pass 1 and 2: 2 swaps. Tallest first needs only 2 to pass 1: 1 swap. In `2 2 1 3`, shortest first needs 1 to pass both 2s (2 swaps), and tallest first needs 3 to pass 2, 2 and 1 (3 swaps).

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions are "what is one move?", "what happens to equal heights?" and "are the two drills really independent?"

Let's break the statement into its **key parts**:

- There are `t` independent **lines** of students; each line gets its own answer.
- The only move is a **swap of two neighbours**.
- We want the **fewest** moves, not one possible sequence of moves.
- There are **two targets**: shortest first (never going down) and tallest first (never going up).
- Students of **equal height never swap**. Any order among them is fine in both targets.
- An answer can be **bigger than `2^31 - 1`**.

Before any logic, let's write the shape of what we will fill in:

```cpp
long long countInversions(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    // merge sort that returns the number of pairs i < j with a[i] > a[j]
}
// for each line:  up   = countInversions(copy of h)
//                 down = countInversions(something built from h)
```

We don't know every line yet, and the second call is the open question. But we know we need one fast counting function and two calls per line.

### Questions about the input

- How many lines? **Up to `10^4`.**
- How long is one line? **Up to `10^5` students, and all lines together at most `10^5`.** So the total work is bounded by the sum, not by `t` times the largest line.
- Can a line have one student? **Yes.** Then both answers are 0.
- Can heights repeat? **Yes**, and that is where the two drills differ.
- How big are heights? **From 1 to `10^6`.** Negating them still fits in an `int`.

### Questions about the moves

- Can one move carry a student far? **No.** A student moves exactly one place per swap.
- Do we need to print the swaps? **No.** Only how many.
- Do the two drills start from the same line? **Yes.** Each drill is measured from the original line, not from the result of the other drill.
- Can a swap ever be useful when the two neighbours are already in the right order? **No**, and the proof below shows why: it only adds a wrong pair that must be fixed again later.

### Questions about the output

- Two numbers per line, in which order? **Shortest first, then tallest first.**
- How big can one answer be? A reversed line of `10^5` different heights needs `10^5 · 99999 / 2 = 4999950000` swaps. **That needs 64 bits.**
- Can an answer be 0? **Yes**: when the line is already in that order, or when all heights are equal.

> **Note:** "Equal heights never swap" changes the second answer. If you forget it, you get a formula that works on every test with distinct heights and fails on the rest. Always check what a rule does to equal items.

### Reading many lines

The input gives each line as `n` and then `n` heights. We read everything as one stream of numbers and walk through it with a position pointer: read `n`, take the next `n` numbers as the heights, move the pointer past them, repeat `t` times. The answers go into one output buffer that is printed once at the end. With up to `10^4` lines, printing line by line through a slow output channel can cost more time than the counting itself, especially in Java and Python.

Each line is independent: nothing from one line is used in the next. So a helper that takes one array of heights and returns the two answers is the natural unit to test on its own.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 1 2        ->  2 1
```

**Why this example?** The smallest interesting line. Shortest first: swap 3 and 1 (`1 3 2`), then 3 and 2 (`1 2 3`): 2 swaps. Tallest first: swap 1 and 2 (`3 2 1`): 1 swap. The two answers are different, so the two drills really need two counts.

```text
4 4 4 4 4    ->  0 0
```

**Why this example?** All heights are equal. There are `5 · 4 / 2 = 10` pairs of students, and none of them is out of order for either drill. It kills the idea "every pair is wrong for one of the two drills".

```text
5 5 6        ->  0 2
```

**Why this example?** A small mix of a tie and a taller student. Shortest first: already fine. Tallest first: 6 must pass both 5s: 2 swaps. Of the 3 pairs, 2 count for tallest first and 1 (the two 5s) counts for neither.

We will use the first sample (`3 1 2` and `2 2 1 3`) for the hand run.

Some observations:

- Call a pair of students `i < j` **wrong for shortest first** when `h[i] > h[j]`. The target line has **no** wrong pair.
- A swap of neighbours at `k` and `k + 1` changes the relative order of **only that one pair**. Every other pair keeps its order, because the two swapped students stay on the same side of everyone else.
- So one swap changes the number of wrong pairs by exactly one: down by one if the pair was wrong, up by one if it was right and unequal. (Equal neighbours are never swapped.)
- We start with `inv` wrong pairs and must reach 0. Each swap removes at most one. So we need **at least `inv` swaps**.
- Bubble sort swaps only neighbours that are wrong, so each of its swaps removes exactly one wrong pair, and it stops at 0. So **`inv` swaps are enough**.

Let's see the "only that one pair" claim on a line. Take `5 9 2 7` and swap the neighbours at positions 1 and 2, the 9 and the 2. The line becomes `5 2 9 7`. Check every pair:

```text
pair     before (5 9 2 7)   after (5 2 9 7)
5, 9     right order        right order
5, 2     wrong              wrong
5, 7     right              right
9, 2     wrong              right   <- the swapped pair, fixed
9, 7     wrong              wrong
2, 7     right              right
```

Only the pair `9, 2` changed. The 5 is still in front of both swapped students, and the 7 is still behind both. Wrong pairs went from 3 to 2: exactly one fewer.

Together: the fewest swaps for shortest first is exactly the inversion count, the number of pairs `i < j` with `h[i] > h[j]`. For tallest first, the same argument with "wrong" meaning `h[i] < h[j]` gives: the number of pairs `i < j` with `h[i] < h[j]`.

Recap of what we know so far:

1. Shortest first costs exactly the number of pairs `i < j` with `h[i] > h[j]`.
2. Tallest first costs exactly the number of pairs `i < j` with `h[i] < h[j]`.
3. Pairs with equal heights cost nothing in either drill.

> **Note:** This two-sided argument ("at least" because each move fixes at most one, "enough" because some method fixes exactly one each time) is the standard way to prove that a count of moves is the minimum. Learn its shape; you will reuse it.

### Brute force

The story itself suggests a simulation: act out bubble sort, really swapping neighbours, and count.

```python
def bubble_swaps(h, wrong):
    h = h[:]
    swaps = 0
    for end in range(len(h) - 1, 0, -1):
        for k in range(end):
            if wrong(h[k], h[k + 1]):
                h[k], h[k + 1] = h[k + 1], h[k]
                swaps += 1
    return swaps

up = bubble_swaps(h, lambda x, y: x > y)
down = bubble_swaps(h, lambda x, y: x < y)
```

By the observation above, this count is exactly the answer. It is also our checker for small tests. But bubble sort makes about `n^2 / 2` comparisons. For one line of `10^5` students that is `5 · 10^9` comparisons per drill, `10^10` in all. Even in C++, at about `10^9` simple steps per second, that is many seconds. A double loop that just counts pairs, without swapping, has the same `n^2 / 2` problem.

How long would it take? Counting comparisons of the simulation for one line (two drills):

```text
n         comparisons, two drills   rough time in C++
1000      about 10^6                instant
10000     about 10^8                0.1 s
100000    about 10^10               10 s or more
```

Every factor of 10 in `n` is a factor of 100 in time. The limit is 1 second.

Here is a complexity check.

- `O(n^2)`: the simulation and the pair loops. Too slow for `10^5`.
- `O(n log n)`: sorting. The last two problems counted inversions with merge sort in exactly this time.
- `O(n)`: would need more than comparisons; nothing in the problem suggests it.

So the first answer is a merge-sort inversion count. The real question is the **second** answer.

**A wrong turn.** "Every pair is out of order for exactly one of the two drills. So tallest first = all pairs minus shortest first = `n(n-1)/2 - up`." On `3 1 2` it gives `3 - 2 = 1`, correct. On `2 2 1 3` it gives `6 - 2 = 4`, but the answer is 3. The pair of two 2s is wrong for **neither** drill. **Lesson: "every pair is one or the other" is true only for distinct values. With ties there is a third kind of pair, and a formula built on two kinds is wrong.**

The wrong turn can be repaired. Every pair is exactly one of: wrong for shortest first, wrong for tallest first, or equal. So:

```text
down = n(n-1)/2 - up - (number of equal pairs)
```

The equal pairs can be counted by grouping heights: a height that appears `c` times gives `c(c-1)/2` equal pairs.

```python
from collections import Counter

equal = sum(c * (c - 1) // 2 for c in Counter(heights).values())
down = n * (n - 1) // 2 - up - equal
```

On `2 2 1 3`: the height 2 appears twice, so `equal = 1`, and `down = 6 - 2 - 1 = 3`. Correct. This works, and it is a fine answer: `O(n)` extra on top of one merge sort. It uses one more idea (a hash map from the hashing chapter) and one more formula that must be exactly right. There is a way that needs no new idea at all.

### Optimal

Look at what tallest first counts: pairs `i < j` with `h[i] < h[j]`. Multiply both sides by `-1`, which flips the inequality: `-h[i] > -h[j]`. So:

```text
pairs i < j with h[i] < h[j]   =   pairs i < j with (-h)[i] > (-h)[j]
                               =   inversions of the negated line -h
```

Equal heights stay equal after negation, so they are still not counted. The same function answers both drills:

- `up = countInversions(h)`;
- `down = countInversions(-h)`.

Negating is safe here: heights are at most `10^6`, so `-h` fits easily in an `int`.

The counting function is the merge sort from the last problem:

- **Base case:** `lo >= hi`, one student, no pair. Return 0.
- **Recursive case:** `mid = (lo + hi) / 2`; by the **leap of faith**, both calls count the pairs inside their halves and sort them.
- **Combine:** merge. A tie goes left (equal heights cost nothing). When a right number `a[j]` is taken while `a[i..mid]` still wait, it is smaller than all of them, so add `mid - i + 1`.

```python
def count_inversions(a, tmp, lo, hi):
    if lo >= hi:
        return 0
    mid = (lo + hi) // 2
    inv = count_inversions(a, tmp, lo, mid) + count_inversions(a, tmp, mid + 1, hi)
    i, j, k = lo, mid + 1, lo
    while i <= mid and j <= hi:
        if a[i] <= a[j]:
            tmp[k] = a[i]
            i += 1
        else:
            tmp[k] = a[j]
            inv += mid - i + 1
            j += 1
        k += 1
    while i <= mid:
        tmp[k] = a[i]
        i += 1
        k += 1
    while j <= hi:
        tmp[k] = a[j]
        j += 1
        k += 1
    a[lo:hi + 1] = tmp[lo:hi + 1]
    return inv

up = count_inversions(heights[:], tmp, 0, n - 1)
neg = [-x for x in heights]
down = count_inversions(neg, tmp, 0, n - 1)
```

Does the count depend on how merge sort splits the line? No. Unlike the jumps of the earlier problem, the inversion count is a property of the line itself: it counts pairs, and every pair is counted exactly once, by the one merge where its two students first meet in different halves. Any correct split gives the same number.

Two details: the function **sorts its input**, so the first call gets a copy (`heights[:]`) and the second gets a new list `neg`. And one buffer `tmp` of size `n` serves both calls, because they run one after the other.

Let's run it by hand on the first line, `3 1 2`.

```text
count_inversions(3 1 2)                 mid = 1
├── count_inversions(3 1)               mid = 0
│   ├── (3)  base case, 0
│   ├── (1)  base case, 0
│   merge [3] + [1]:  1 passes 3        +1   -> 1 3, returns 1
├── (2)  base case, 0
merge [1 3] + [2]:  1 <= 2 take 1; 3 > 2: 2 passes 3   +1   -> 1 2 3
returns 1 + 0 + 1 = 2                                   up = 2

count_inversions(-3 -1 -2)              mid = 1
├── count_inversions(-3 -1)
│   merge [-3] + [-1]:  -3 <= -1, no pass          returns 0
├── (-2)  base case, 0
merge [-3 -1] + [-2]:  take -3; -1 > -2: -2 passes -1   +1
returns 0 + 0 + 1 = 1                                   down = 1
```

Output `2 1`. The second line, `2 2 1 3`, at the top merge (each half is already merged):

```text
up:   halves [2 2] (0 inside) and [1 3] (0 inside)
      1 passes both waiting 2s: +2;  then 2, 2 <= 3        up = 2

down: negated -2 -2 -1 -3; halves [-2 -2] (0 inside) and [-3 -1] (1 inside: -3 passed -1)
      -3 passes both waiting -2s: +2;  then -2, -2 <= -1   down = 1 + 2 = 3
```

Here is the top merge of `up` step by step, from index 0 of each half:

```text
L waiting   R[j]  compare        takes  adds
2 2         1     2 <= 1? no     1      2 (both 2s)
2 2         3     2 <= 3? yes    2      0
2           3     2 <= 3? yes    2      0
-           3     L empty        3      0
```

Output `2 3`, as expected. Notice that the two 2s never produce a count in either drill: in `up` the tie `2 <= 2` keeps them in order inside their half, and in `down` the tie `-2 <= -2` does the same.

The third example, `5 5 6`, shows the tie rule inside the merge. Its split is `[5 5]` and `[6]`.

```text
up:    [5] + [5]:   5 <= 5, tie goes left, adds 0
       [5 5] + [6]: 5 <= 6, 5 <= 6, adds 0             up = 0
down:  negated -5 -5 -6
       [-5] + [-5]: tie, adds 0
       [-5 -5] + [-6]: -6 passes both waiting -5s: +2   down = 2
```

Output `0 2`: the two 5s never count, and 6 must pass both of them to reach the front.

Let's also check the claim "`inv` swaps are enough" on `2 2 1 3` by acting out shortest first:

```text
2 2 1 3   swap positions 1 and 2 (2 > 1)   ->  2 1 2 3   swaps 1
2 1 2 3   swap positions 0 and 1 (2 > 1)   ->  1 2 2 3   swaps 2
```

Two swaps, equal to the inversion count. Each swap removed exactly one wrong pair.

**A second wrong turn: reversing instead of negating.** Some people try "tallest first is shortest first read backwards, so count the inversions of the reversed line". That is actually **correct**: pairs `p < q` with `h[p] < h[q]` become, in the reversed line, pairs `i < j` with `r[i] > r[j]`. Both reversing and negating work. The mistake people make is to **do both**: negate and reverse. Two flips cancel, and the program prints `up` twice. **Lesson: each flip turns one inequality around; know which one you need and apply it once.**

**A third trap: the count type.** A reversed line of `10^5` different heights needs `4999950000` swaps. In a 32-bit `int` that wraps to `704982704`, a believable but wrong number. Random lines already have about `2.5 · 10^9` inversions at `n = 10^5`, so the bug shows on large random tests too. **Lesson: the count of pairs grows like `n^2`; give it 64 bits from the start.**

> **Note:** Why is the sum of `n` bounded and not each `n` alone? Because the work is `O(n log n)` per line. With the sum at most `10^5`, the total is at most about `10^5 · 17` merge steps per drill, whatever `t` is. When you see "the sum of `n` over all tests", allocate per test (or reuse a buffer of the largest size) and your total stays within the bound.

### How deep does it go?

Each call halves its part, so a line of `10^5` students makes a chain of about 17 frames, `log2` of `10^5`, rounded up. That is tiny for every language: C++ and C have room for about `10^5` small frames, and even Java's default stack holds thousands. Python's default limit of 1000 frames is also enough, but the reference raises it anyway, as a habit. No thread with a bigger stack is needed here, unlike in the deep recursions of earlier chapters.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the merge tie rule `a[i] <= a[j]`, so equal heights add nothing? Yes.
- Is `mid - i + 1` added only when the right number is taken? Yes.
- Are `up` and `down` 64-bit (`long long` / `long`)? Yes.
- Does the first call get a **copy** of the heights, since the function sorts its input? Yes. The second call gets the new negated array.
- Is the negation `-h[i]` safe in an `int`? Yes, `h[i] ≤ 10^6`.
- Is the buffer `tmp` of size `n` for each line (or one big buffer reused)? Yes.
- Is the output "up down" on one line per test, in that order? Yes.

In C the line is read straight into two arrays: `up[k] = h` and `down[k] = -h`, and the same function runs on both.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: a frame for every right number that passes waiting left numbers, in both drills, and a frame when a line's two answers are ready.

[[visual:swap-count-dry-run]]

Follow the frames in order. For the line `3 1 2`, the first two frames are the shortest-first count: 1 passes 3, then 2 passes 3. The next frame is the tallest-first count on `-3 -1 -2`: only -2 passes -1. Then the answer frame shows `2 1`. The second line repeats the same pattern. Notice that the second call never sees the original heights; it works only on the negated copy, and the sign flip alone turns one drill into the other.

### What is the time complexity?

Each line runs merge sort twice: `O(n log n)` per line. Summed over all lines, with the sum of `n` at most `10^5`, the total is `O(N log N)` where `N` is the sum of `n`: about `2 · 1.7 · 10^6` merge steps. The time complexity is `O(N log N)`, against `O(N^2)` for the bubble simulation, which is about `10^10` steps for one long line.

### What is the space complexity?

The copy, the negated array and the buffer are each `n` numbers, and the stack is about 17 frames: `O(n)` extra space per line.

### Interesting observations

- For every line, `up + down + equal pairs = n(n-1)/2`. This gives a quick sanity check of your output on any test: count the equal pairs by grouping heights, and the three numbers must add up.
- With distinct heights, `up + down = n(n-1)/2` exactly. That is why the wrong formula passes every test where no height repeats.
- Negating turns "less than" into "greater than" and keeps "equal" as "equal". Reversing the line does the same job for this count. Both are tools for "count the other direction with the same code".
- The fewest swaps is the same no matter which swaps you choose, as long as each swap fixes a wrong neighbour pair. Bubble sort, insertion sort and any random choice of a wrong neighbour pair all use exactly `inv` swaps.
- The largest possible `up` for a line of `n` students is `n(n-1)/2`, reached only when all heights are different and the line is tallest first. Then `down = 0`. The same is true the other way round.
- Insertion sort's number of shifts equals the inversion count too. That is why insertion sort is fast on nearly sorted input: few inversions, few shifts.

### Three correct methods, side by side

```text
method                          time         extra idea needed
bubble simulation, twice        O(n^2)       none, but too slow
up, then total - up - equal     O(n log n)   counting equal pairs with a map
inversions of h and of -h       O(n log n)   none: one function, two calls
```

All three print the same answers. The first is the checker, the second is a good answer in an interview if you spot the equal pairs, and the third is the shortest code. Knowing more than one correct method is useful: if two methods agree on thousands of random tests, both are very likely right.

### Common mistakes

- `down = n(n-1)/2 - up`: counts equal pairs as wrong for tallest first.
- `int` counts: wrap on long reversed lines.
- Simulating bubble sort: right answer, `O(n^2)` time.
- Making a second buffer for the second call: harmless but not needed. Each call writes `tmp[lo..hi]` before it reads it, so one `tmp` serves both.
- Calling the counting function twice on the same array: the first call sorts it, so the second call sees a sorted array and the answer depends on the order of the calls.
- Negating **and** reversing: the two flips cancel.
- `<` instead of `<=` in the merge: equal heights get counted as swaps.

### Testing against the brute force

The bubble simulation is the right checker here, because it literally performs the swaps the statement describes. Generate many short lines (lengths 1 to 8) with heights from a tiny range (1 to 3) so that equal heights are everywhere, run both programs, and compare. The `n(n-1)/2 - up` formula fails almost at once; the double-flip bug fails on the first line where `up` and `down` differ. Then generate one reversed line of `10^5` different heights and check that the answer is `4999950000 0`: that catches 32-bit counts.

### How the large tests are built

Each wrong idea needs its own kind of test. The `n(n-1)/2 - up` formula fails only when heights repeat, so one big test uses only 5 different heights for `10^5` students: almost every pair of students has a partner of the same height somewhere. The 32-bit count fails only when an answer passes `2147483647`, so one big test is a reversed line of `10^5` different heights. The bubble simulation is correct, so it can only be caught by time: every big test has a line of at least `5 · 10^4` students, where `n^2 / 2` comparisons take seconds. A thousand short lines check that the program resets everything between lines.

### Edge cases our tests check

One student, a pair in each order, an equal pair, the tallest and shortest heights, several tiny lines in one test, all-equal lines, lines already in either order, equal pairs next to a taller student in both directions, zigzags with ties, two sorted halves, one tall student in front, a thousand short lines, lines with only 3 or 5 different heights, and single lines of `10^5` students: random, reversed (the largest answer) and sorted.

### Interview follow-ups

- "Also print one shortest sequence of swaps." Bubble sort produces one, but it can have about `5 · 10^9` swaps, so printing it is impossible for big lines; ask for limits first.
- "Swaps of any two students, not only neighbours." Then the answer is about cycles of the permutation, a different idea: `n` minus the number of cycles (with care for equal heights).
- "The line is a circle." Then there is no fixed front, and the problem changes a lot. Ask what "sorted" means for a circle before coding.
- "Some students refuse to move." Then nobody can pass them, so the line splits into independent segments. First check that sorting each segment on its own gives a valid whole line; if it does, add up the segments' counts.
- "Heights can be any 32-bit integer, even `-2147483648`." Then `-h` overflows for that one value. Count the inversions of the **reversed** line instead, or negate into 64-bit numbers.
- "Count only the swaps the tallest student makes." That is the number of shorter students behind them: a per-student count, which is two problems ahead.

**Reflection links a new idea to an old one: the minimum number of neighbour swaps is the inversion count because each swap fixes exactly one pair, and a single sign flip lets the same merge-sort counter measure the opposite order without writing a second function.**
