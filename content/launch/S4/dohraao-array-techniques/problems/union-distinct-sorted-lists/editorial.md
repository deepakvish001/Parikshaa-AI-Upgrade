## Problem

**Given 2 lists of integers, each in non-decreasing order and each with possible repeats, count how many different values appear in at least 1 of the 2 lists.**

```
Input:
4 4
1 3 3 7
2 3 7 9

Output:
5
```

Board A has the scores 1, 3, 3 and 7. Board B has 2, 3, 7 and 9. Together, the different scores are 1, 2, 3, 7 and 9. The score 3 is written 3 times and 7 is written twice, but a certificate design is needed once per score. So the answer is 5.

## Understand The Problem

This is a checkpoint problem, so nobody tells us the tool. Let's first be exact about what we count.

We count **values**, not positions. If a score is on board A 3 times and on board B once, it is still 1 score. And a score counts if it is on **at least 1** board: only on A, only on B, or on both.

In set language, we want the size of the **union** of the 2 boards. But we are not allowed a set here: hashing and sorting come in later modules. We must use what the input already gives us.

And the input gives us a lot. Read the statement again: **each board is in non-decreasing order.** That line is not decoration. It is the biggest clue in the problem.

Some details that change the code:

- **Scores can be negative or 0.** 0 is a real score, and it can be the smallest one. A program that treats 0 as "nothing yet" will lose it.
- **Repeats can be inside 1 board** (`3 3` on board A) **and across boards** (3 on both). Both kinds must be counted once.
- **The boards can have different lengths.** One can end long before the other.
- **Each board has at least 1 score,** so the answer is at least 1.

The shape of the solution, before we know it:

```
read A and B -> walk through all scores in some order -> count each value once -> print the count
```

> **Note:** In a review problem, underline every property the statement promises about the input: "sorted", "positive", "distinct", "at most 26 kinds". Each promise is there for a reason, and it usually names the tool.

### Questions about the input

- How long is each board? **From 1 to 10^5 scores.**
- How big is a score? **From -10^9 to 10^9.** It fits in a 32-bit `int`, and we only compare scores, never add them, so `int` would be enough. Our code uses 64-bit anyway, which is never wrong.
- Is each board sorted? **Yes, non-decreasing:** equal neighbours are allowed.

### Questions about the output

- Can the answer be 1? **Yes,** when every score on both boards is the same.
- How large can it be? **Up to `n + m = 2 · 10^5`,** when all scores are different.
- Can several outputs be right? **No.** It is a single count.

Now we know exactly what to count. Let's find the way.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** A = `1 3 3 7`, B = `2 3 7 9` → `5`.

**Why this example?** It has a repeat inside board A (the 2 copies of 3) and repeats across the boards (3 and 7 are on both). Both kinds of copies must collapse into 1. It also has a score, 9, after board A has run out.

**Example 2:** A = `0 0 2`, B = `-5 -5 0 6 6` → `4`.

**Why this example?** It has a negative score, the score 0 on both boards, and board A ends while board B still has 2 scores left. A program that stops when 1 board ends prints 3 here, because it never counts 6.

**Example 3:** A = `4 4 4`, B = `4` → `1`.

**Why this example?** Every score is the same, so the answer is the smallest possible: 1. A program that only joins copies across boards, and not copies on the same board, prints 3.

Let's go by hand on Example 1 the way a person would, with no clever idea: take each score, and look back to see if we already counted it.

- A's 1: nothing before it. New, count 1.
- A's 3: not seen before. New, count 2.
- A's 3 again: we saw 3. Skip.
- A's 7: new, count 3.
- B's 2: not on A. New, count 4.
- B's 3: on A. Skip.
- B's 7: on A. Skip.
- B's 9: new, count 5.

The answer is 5. Notice what each "look back" cost: we scanned everything before the score. Also notice that we jumped between low and high numbers: 7, then 2. We used none of the sorted order.

### Brute force

The plain idea, written as code:

```
put A and B one after the other in a list c of length n + m
count = 0
for k = 0 to n + m - 1:
    if c[k] does not appear in c[0..k-1]: count = count + 1
print count
```

It is clearly correct: each value is counted at its first appearance, and only there. It is our `brute.py`.

How slow is it? The score at position `k` scans up to `k` earlier scores. When all scores are different, every scan goes all the way, so the total is `0 + 1 + ... + (N - 1)`, about `N^2 / 2` for `N = n + m`. With `N = 2 · 10^5` that is **2 · 10^10 checks**, and even our largest tests with 1.2 · 10^5 different scores need about 7 · 10^9. The limit is 1 second, so the brute force fails.

> **Note:** "Look back to see if I have seen it" is the slow heart of many brute forces. Whenever you write it, ask what property of the input could make "seen it" a question about only the **previous** item.

### Optimal

Now let's recognise the pattern. The clues in the statement:

- **Clue 1: "each board is in non-decreasing order".** Sorted input.
- **Clue 2: 2 sorted lists, and we need to walk through both.** That is the setting of the **two pointers merge**: 1 pointer per list, always step the one with the smaller value.
- **Clue 3: "count different values".** In a sorted list, equal values stand **next to each other**. So "have I seen it?" becomes "is it equal to the one just before?"

Put clues 2 and 3 together. If we merge A and B into 1 sorted order, all copies of a score, from both boards, end up in 1 block. To count different scores, we only need to count the blocks: a score starts a new block exactly when it differs from the last score we counted.

And we never need to build the merged list. 2 pointers `i` (into A) and `j` (into B) produce it 1 score at a time:

```
i = 0, j = 0, count = 0
while i < n or j < m:
    if j == m or (i < n and A[i] <= B[j]): x = A[i], i = i + 1
    else:                                   x = B[j], j = j + 1
    if count > 0 and x == last: skip it
    else: count = count + 1, last = x
print count
```

Each step takes the smaller front score. When 1 board is used up, the condition `j == m` (or `i == n`, through the `else`) makes the other board supply the rest. Every score is taken exactly once, so the loop runs `n + m` times.

Let's walk Example 1. A = `1 3 3 7`, B = `2 3 7 9`.

- `A[0] = 1` vs `B[0] = 2`: take 1. Nothing counted yet, so new. Count 1, last 1.
- `A[1] = 3` vs `B[0] = 2`: take 2. Differs from 1, new. Count 2, last 2.
- `A[1] = 3` vs `B[1] = 3`: equal, take from A (we use `<=`). 3 differs from 2, new. Count 3, last 3.
- `A[2] = 3` vs `B[1] = 3`: take A's 3. Equal to last, skip.
- `A[3] = 7` vs `B[1] = 3`: take B's 3. Equal to last, skip.
- `A[3] = 7` vs `B[2] = 7`: take A's 7. New. Count 4, last 7.
- A is used up: take B's 7. Equal to last, skip.
- Take B's 9. New. Count 5.

We print 5. The merged order was `1 2 3 3 3 7 7 9`: 5 blocks, 5 different scores.

Example 2 tests the end of a board. A = `0 0 2`, B = `-5 -5 0 6 6`. The merge takes -5 and -5 from B (new, then skip), then 0 from A (new), 0 from A (skip), 0 from B (skip), then 2 from A (new). Now `i = n`, so A is used up, but `j < m` keeps the loop alive. The `j == m` check is false and `i < n` is false, so the `else` takes B's 6 (new) and B's other 6 (skip). Count 4, as expected.

Does it matter whether we take A first on a tie (`<=`) or B first (`<`)? No. On a tie the 2 fronts are the same score, and both will be taken in the next 2 steps, one after the other. Whichever comes first starts or continues the block; the other is a copy. The count is the same either way. We pick `<=` only so that the code has 1 fixed rule.

**Why is it correct?** The merge takes the smaller front each time, and both boards are sorted, so the scores come out in non-decreasing order. In a non-decreasing sequence, all copies of a value are consecutive: if a value appeared, then a bigger one, the first value cannot appear again later. So each different score forms 1 unbroken block, and it is counted exactly once, at the first score of its block, where it differs from `last`. Every other score in the block equals `last` and is skipped.

Now the tempting wrong turns.

The first is the "classic merge" from intersection problems: when `A[i] < B[j]` step `i`, when `A[i] > B[j]` step `j`, when equal step both, and add 1 each time. It joins a score found on both boards. On Example 1 the first steps look fine. **But this gives the wrong answer!** It never joins 2 copies on the **same** board. On Example 3, `4 4 4` and `4`, it counts the first pair, then the 2 leftover 4s on A, and prints 3. The lesson: there are 2 kinds of copies here, and the "compare with last" rule handles both at once.

The second wrong turn is the loop condition `while (i < n && j < m)`. It is the usual condition for a 2-pointer loop where both sides are needed, so the hand writes it out of habit. But a merge must go on until **both** boards are used up. With `&&`, the loop stops when the shorter board ends, and on Example 2 the 6s are lost: it prints 3. Either use `||` with a guard inside, as we do, or add 2 "copy the rest" loops after the main loop.

The third wrong turn is the start value of `last`. It is tempting to write `last = 0` and then "count `x` if `x != last`", with no `count > 0` check. It works when every score is positive. But 0 is a real score. On the test `0 1 1` and `0 0`, the first score taken is 0, which equals the fake `last = 0`, so it is skipped, and the program prints 1 instead of 2. The fix is to remember "nothing counted yet" on its own, here with `count > 0`.

> **Note:** A sentinel like `last = 0` or `best = -1` is only safe when it can never equal a real value. When the input range includes your sentinel, use a separate flag, or start from the first real item.

**C++: 2 pointers, take the smaller front, compare with the last counted value.**

```cpp
int i = 0, j = 0;
long long count = 0, last = 0;
while (i < n || j < m) {
    long long x;
    if (j == m || (i < n && a[i] <= b[j])) { x = a[i]; i++; }
    else { x = b[j]; j++; }
    if (count > 0 && x == last) continue;
    count++;
    last = x;
}
cout << count << "\n";
```

The order of the checks in the `if` matters. `j == m` comes first, so `b[j]` is never read past the end of B. `i < n` comes before `a[i]` for the same reason. If both checks fail, B still has a score and A is either used up or bigger, so taking `b[j]` is safe.

**Java: the same.**

```java
int i = 0, j = 0;
long count = 0, last = 0;
while (i < n || j < m) {
    long x;
    if (j == m || (i < n && a[i] <= b[j])) { x = a[i]; i++; }
    else { x = b[j]; j++; }
    if (count > 0 && x == last) continue;
    count++;
    last = x;
}
System.out.println(count);
```

Java checks array bounds and would throw an exception on `b[m]`, so the guard order is not only about correctness in Java, it is about not crashing.

## Writing The Solution

If the merge is clear, the code is short. Sanity checks first:

- Does the loop run while **either** board has scores left?
- Is every array access guarded: `j == m` before `b[j]`, `i < n` before `a[i]`?
- Does each step move exactly 1 pointer, so every score is taken once?
- Is "nothing counted yet" handled without a fake value like `last = 0`?
- Are copies inside 1 board and across boards both skipped by the same `x == last` test?

[[code-tabs]]

All 5 programs merge the 2 boards with 2 pointers and count a score when it is the first of its block. They store the scores in 64-bit integers, which is more than needed but never wrong. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the merged order go by, 1 score per step.

[[visual:either-board-dry-run]]

The merge takes 1, 2, 3, 3, 3, 7, 7, 9. The first 1, 2, 3, 7 and 9 are new, and the 3 extra copies are skipped. The count ends at 5.

**Time complexity:** O(n + m). Each loop step takes 1 score and moves 1 pointer, so there are exactly `n + m` steps, each O(1). For `n + m = 2 · 10^5` that is 2 · 10^5 steps, against about 2 · 10^10 for the brute force.

**Space complexity:** O(n + m) to store the 2 boards, and O(1) extra for the pointers, `count` and `last`.

Interesting observations:

- **"Sorted" turns "seen before?" into "same as the previous one?"** That is the whole speed-up.
- **Merging 2 sorted lists keeps them sorted,** so the 1-list trick works on 2 lists.
- **1 test handles both kinds of copies.** Inside a board or across boards, a copy equals `last`.
- **A merge ends when both lists end,** not when the first one does.
- **Sentinels are dangerous** when the value range includes them.

How we tested it:

- The brute force, looking back through every earlier score, checked every small test.
- Tests where 1 board has many copies of 1 score catch the "join only across boards" merge.
- Tests where 1 board ends long before the other, including a board of 1 score against 10^5, catch `&&` in the loop.
- Tests whose smallest score is 0 catch `last = 0`.
- Disjoint boards, interleaved boards and identical boards cover the 3 ways the lists can sit against each other.
- Tests with 1.2 · 10^5 different scores make the brute force do about 7 · 10^9 checks.

Common mistakes:

- Skipping copies across boards but not copies on the same board.
- Stopping the merge when the shorter board ends.
- Using `last = 0` (or any real score) as "nothing yet".
- Reading `b[j]` after `j` has reached `m`.
- Looking back through all earlier scores for every new one.

Related problems in this chapter: `row-col-total-match` (another "spot the clue in the statement" warm-up, with a grid), `farthest-cheaper-earlier-day` (2 pointers moving over 2 helper arrays), and `shortest-k-different-crops` (counting different values inside a moving window).

Interview follow-ups:

- **What if you need the different scores themselves, not only how many?** Print `x` at the moment you count it. The output comes out sorted, for free.
- **What if you need the scores that are on both boards (the intersection)?** Merge the same way, but count a block only if it got scores from both boards. Track 2 flags per block: "seen on A" and "seen on B".
- **What if there are `k` boards?** Merging them 2 at a time works. Taking the smallest of `k` fronts each step needs a heap, which comes later in the course.
- **What if the boards were not sorted?** Then the clue is gone. You would sort them first, or use a hash set, both from later modules.
- **What if memory is tight and the boards come as a stream?** The merge needs only the 2 current fronts, so it works on 2 streams read in parallel.

**Revision card:** merge with 2 pointers, taking the smaller front while `i < n || j < m`; count `x` when nothing is counted yet or `x != last`; O(n + m).

**When the input is sorted, copies stand side by side, so "have I seen this?" shrinks to "is it the same as the last one?"**
