## Problem

**A row has `n` boxes with positive amounts `a[1..n]`. The front team takes the first `x` boxes, the back team takes the last `y` boxes, no box goes to both (`x + y ≤ n`), and the 2 totals must be equal. Print the largest such total.**

```
Input:
5
1 3 1 1 4

Output:
5
```

The front team takes boxes 1, 2 and 3: `1 + 3 + 1 = 5`. The back team takes boxes 4 and 5: `1 + 4 = 5`. The totals are equal, and every box is used, so nothing larger is possible. We print 5.

## Understand The Problem

This is a ladder problem, so the statement does not tell you which tool to use. That is on purpose. Our first job is to read it slowly and turn the story into a clean question about an array.

The front team always takes a **prefix**: boxes `1..x`. It cannot skip a box and take the next one, because it walks from the entrance. The back team always takes a **suffix**: boxes `n - y + 1..n`. So a split is just a pair of numbers `(x, y)`, and the totals are

```
front(x) = a[1] + a[2] + ... + a[x]
back(y)  = a[n] + a[n - 1] + ... + a[n - y + 1]
```

The split is allowed when `x + y ≤ n`, so the 2 pieces do not overlap. It is fair when `front(x) = back(y)`. We want the largest fair total.

Let's pin down the details that decide the output:

- **`x = 0` and `y = 0` is always allowed**, and both totals are 0. So the answer is never missing; at worst it is 0.
- **The boxes in the middle can stay.** We do not have to use every box. In sample 3 the middle 3 boxes stay.
- **A box cannot be counted twice.** This is the rule that makes the problem interesting. Without it, `x = y = n` would always be fair (both totals are the whole row).
- **We print a total, not the pair `(x, y)`.** So if 2 splits give the same total, it does not matter which one we found.

The shape of the solution, before we know it:

```
read a -> look at prefix totals and suffix totals -> find equal pairs with x + y <= n -> print the largest
```

### Questions about the input

- How many boxes? **From 1 to 2 · 10^5.**
- How much does a box hold? **From 1 to 10^9 rupees. Never 0 and never negative.** Keep this in mind; it will be the key.
- How big can a total get? **Up to about `10^5 · 10^9 = 10^14`.** That needs `long long` in C++ and `long` in Java. Even 3 boxes of 10^9 make 3 · 10^9, more than an `int` can hold.

### Questions about the output

- Is there always an answer? **Yes.** Taking nothing is fair.
- Can the answer be 0 when `n` is large? **Yes.** If the amounts are like `1 2 4 8 16`, no prefix total ever equals a suffix total except at 0 or at the full row.
- Can several outputs be right? **No.** It is a single number.

> **Note:** In a ladder problem, list the facts the statement gives you before you look for a method. Here the 3 facts that matter are: the pieces are a prefix and a suffix, they must not overlap, and every amount is positive. Each fact will turn into one line of code.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `1 3 1 1 4` → `5`.

**Why this example?** The best split uses every box: the teams meet exactly in the middle. A solution that forgets to check the moment when the teams meet will miss it.

**Example 2:** `1 2 4` → `0`.

**Why this example?** The totals 7 and 7 are equal, but only if both teams take all 3 boxes. A solution that lets the teams cross prints 7. The real answer is 0.

**Example 3:** `3 1 2 4 1 2` → `3`.

**Why this example?** There is an equal pair 10 and 10 further on (front takes 4 boxes, back takes 5), but `4 + 5 = 9 > 6`. So the best real split is small, and the middle boxes stay.

Let's start from index 0 on Example 1 and write both lists of totals:

```
x:         0  1  2  3  4  5
front(x):  0  1  4  5  6 10

y:         0  1  2  3  4  5
back(y):   0  4  5  6  9 10
```

Now find equal values with `x + y ≤ 5`:

- `front(0) = back(0) = 0`, `0 + 0 = 0`. Allowed.
- `front(2) = back(1) = 4`, `2 + 1 = 3`. Allowed.
- `front(3) = back(2) = 5`, `3 + 2 = 5`. Allowed. This is our answer.
- `front(4) = back(3) = 6`, `4 + 3 = 7 > 5`. Not allowed: box 3 and 4 would go to both teams.
- `front(5) = back(5) = 10`, not allowed either.

So the answer is 5. Look at the 2 lists again: **both are strictly increasing.** That is not luck. Every amount is at least 1, so every extra box makes a total larger. This is the clue in the statement that points to the tool. "Positive values" plus "a piece from the left and a piece from the right" is the classic setting for **two pointers from both ends**, from the chapter on two pointers.

Observations:

- **A split is a pair `(x, y)`.** There are about `n^2 / 2` allowed pairs.
- **Both total lists are strictly increasing**, because every amount is positive.
- **For each `x` there is at most 1 `y` with `back(y) = front(x)`.** A strictly increasing list has no repeated values.
- **When `x` grows, the matching `y` can only grow too.** A larger front total needs a larger back total.

### Brute force

The plain way tries every pair.

```
build front[0..n] and back[0..n]
best = 0
for x = 0 to n:
    for y = 0 to n - x:
        if front[x] == back[y]: best = max(best, front[x])
print best
```

It is clearly correct: it looks at every allowed split. How slow is it? For each `x` it tries `n - x + 1` values of `y`, so in total about `n^2 / 2` pairs. With `n = 2 · 10^5` that is **2 · 10^10 comparisons**. Even fast C++ does about 10^9 simple steps per second, so this needs around 20 seconds, and the limit is 1 second. The brute force is our `brute.py` for small tests, and our tests make the C++ version of it time out.

There is a middle step: for each `x`, search for the matching `y` with binary search on the sorted `back` list. That is O(n log n) and fast enough. But the observation "the matching `y` only grows" gives something simpler, with no search at all.

### Optimal

Think of the 2 teams actually working. Both start with total 0. At each moment one of them is behind (has the smaller total) or they are level.

**Rule: the team that is behind takes its next box.** If they are level, let the front team move (either choice works). Every time the 2 totals are equal, we have a fair split, and we record its total. Since totals only grow, the last fair total we record is the largest.

Why does "the team that is behind moves" never skip a fair split? Suppose the front total is `F`, the back total is `B`, and `F < B`. Could the current back count `y` be part of some fair split `(x', y)` with a larger `x'`? Maybe. But could the current front count `x` be part of a fair split `(x, y')`? Only with `back(y') = F < B = back(y)`, so `y' < y`. And we already passed every smaller `y'` earlier, when the back team had less. So `x` is used up; it is safe to move the front team. The same argument works the other way round. So the walk passes through every fair pair `(x, y)` in order, like merging 2 sorted lists and stopping at equal values.

When do we stop? Each move takes 1 more box, so after each move `x + y` grows by exactly 1. When `x + y = n`, every box has been taken and no team may take another one. **That is where we stop, but we must check the totals 1 last time at that moment,** because the teams may meet exactly, as in Example 1.

Let's walk Example 1, `1 3 1 1 4`, with `front` and `back` counting boxes taken:

- Start: `fsum = 0`, `bsum = 0`. Equal, so `best = 0`.
- `fsum ≤ bsum`, front takes box 1: `fsum = 1`.
- `fsum > bsum`, back takes box 5: `bsum = 4`.
- `fsum ≤ bsum`, front takes box 2: `fsum = 4`. Equal, so `best = 4`.
- Level, front takes box 3: `fsum = 5`.
- Back is behind, back takes box 4: `bsum = 5`. Equal, so `best = 5`.
- `front + back = 3 + 2 = 5 = n`. Every box is taken. Stop.

We print 5. The fair moments were 0, 4 and 5, exactly the allowed equal pairs we found by hand.

And Example 2, `1 2 4`:

- Start equal at 0, `best = 0`.
- Front takes 1: `fsum = 1`. Back takes 4: `bsum = 4`. Front takes 2: `fsum = 3`.
- `front + back = 3 = n`. Stop. `3 ≠ 4`, so `best` stays 0.

We never reach the "7 and 7" state, because that would need more than 3 boxes. Good.

**Why is it correct?** The walk visits pairs `(x, y)` with `x + y = 0, 1, 2, ..., n`, one per step, always moving the team that is behind. By the argument above, every fair pair with `x + y ≤ n` is visited. We record every fair total we see, and totals only grow, so the final `best` is the largest fair total.

Now the tempting wrong turns.

The first is to forget the overlap rule in the loop. It feels natural to write "loop while the front team still has boxes and the back team still has boxes", that is `while (front < n && back < n)`. On Example 1 that loop does not stop at 5 boxes. It goes on to `fsum = 6, bsum = 6` (boxes 3 and 4 now belong to both teams) and finally to `10 = 10`, the whole row for both. **But this gives the wrong answer!** It prints 10 instead of 5. The lesson: the stopping rule is `front + back == n`, the moment the teams meet. Each team alone running out is far too late.

The second wrong turn is the "check before the move only" loop:

```
while (front + back < n):
    if fsum == bsum: best = fsum
    move the team that is behind
```

It looks tidy, and it passes Example 2 and Example 3. But on Example 1 the fair moment `5 = 5` happens right after the last move, when `front + back` becomes 5. The loop condition is now false, so we leave without checking. It prints 4. The lesson: when a loop changes the state and then stops, the **last state** needs its check too. Put the check at the top of an endless loop, before the break, as our code does.

> **Note:** With pointers that meet, always ask: "Is the state where they meet a valid answer?" Here it is (`x + y = n` is allowed). In other problems it is not (2 pointers on the same element). Decide it on purpose, and add a test where the answer is exactly at the meeting point.

The third trap is `int`. With 4 boxes of 10^9, the front total becomes 2 · 10^9 after 2 boxes, which is above `2^31 - 1 = 2147483647`. In Java the `int` wraps to a negative number, the comparison `fsum <= bsum` gives nonsense, and the program prints 1000000000 instead of 2000000000. This is mistake 1 of the 10 common mistakes of this stage: overflow. Use `long long` / `long` for both totals.

**C++: two pointers from both ends, 64-bit totals.**

```cpp
int front = 0, back = 0;
long long fsum = 0, bsum = 0, best = 0;
while (true) {
    if (fsum == bsum) best = fsum;
    if (front + back == n) break;
    if (fsum <= bsum) { fsum += a[front]; front++; }
    else { back++; bsum += a[n - back]; }
}
cout << best << "\n";
```

The array is 0-based here. The front team's next box is `a[front]`. The back team has taken `back` boxes, so after `back++` its newest box is `a[n - back]`: with `back = 1` that is `a[n - 1]`, the last box. The pointer `front` never passes `n - back`, because we stop as soon as `front + back == n`.

**Java: the same with `long`.**

```java
int front = 0, back = 0;
long fsum = 0, bsum = 0, best = 0;
while (true) {
    if (fsum == bsum) best = fsum;
    if (front + back == n) break;
    if (fsum <= bsum) { fsum += a[front]; front++; }
    else { back++; bsum += a[n - back]; }
}
System.out.println(best);
```

Store the amounts in a `long[]` and read them with `in.nextLong()`, so every addition happens in 64 bits.

## Writing The Solution

If the walk is clear, the code is short. Sanity checks first:

- Are `fsum`, `bsum` and `best` 64-bit?
- Does the equality check run **before** the break, so the meeting state is checked?
- Is the stopping rule `front + back == n`, not "one team ran out"?
- When the totals are equal, does exactly 1 team move, so the loop always makes progress?
- Is the back team's box index right (`a[n - back]` after `back++`, 0-based)?

[[code-tabs]]

All 5 programs do the same walk: check for a fair moment, stop if every box is taken, otherwise feed the team that is behind. C, C++ and Java use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so totals up to 10^14 are safe. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 teams take turns.

[[visual:teams-dry-run]]

The front team takes boxes 1, 2 and 3, the back team takes boxes 5 and 4, and the fair moments are 0, 4 and 5. The walk ends when the teams meet, with `best = 5`.

**Time complexity:** O(n). Every step takes 1 box, and there are at most `n` steps. For `n = 2 · 10^5` that is 2 · 10^5 steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(n) to store the amounts. The walk itself needs only a few variables.

Interesting observations:

- **Positive values make the totals sorted.** That single fact turns a search over `n^2` pairs into one walk.
- **"Move the side that is behind"** is the same idea as merging 2 sorted lists. Equal values meet; smaller values move on.
- **The meeting point is a real state.** The answer can use every box, so the last state must be checked.
- **Non-overlap is the stopping rule.** It is not a separate filter; it is exactly when the walk ends.

How we tested it:

- The brute force, trying every pair, checked every small test.
- Tests where the first half and the second half hold the same amounts in a shuffled order make the answer use every box; they catch the missed final check.
- Mirror tests, where the second half is the first half reversed, have equal totals at every step, so teams that may cross find much larger "fair" totals; they catch the overlap bug.
- Tests with amounts of 10^9 make totals pass 2^31 - 1; they catch `int`.
- Tests with `n = 2 · 10^5` make the all-pairs version do about 2 · 10^10 comparisons.
- Small cases: 1 box (answer 0), 2 equal boxes, a very rich box in the front or in the middle.

Common mistakes (the tool comes from the S4 chapter "Two pointers: O(n) with two fingers"):

- Letting the teams cross (`while front < n and back < n`).
- Checking for equality only before a move, and missing the meeting state.
- Keeping the totals in `int` (overflow, mistake 1 of this stage's list).
- Reading the back box before moving the pointer: with `bsum += a[n - back]` before `back++`, the first back box read is `a[n]`, 1 past the end of a 0-based array.
- Thinking the answer must use every box, and printing `total / 2` when the total is even.

Related problems in this chapter: `staircase-gift-sets` (a stretch that grows and shrinks under a budget), `three-tents-close` (a left end that follows a right end along a sorted line), and `march-past-house-pattern` (a fixed-length stretch with a count that slides).

Interview follow-ups:

- **What if amounts can be 0?** The totals are then only non-decreasing, and a total can repeat. The same walk still works: for every total that appears on both sides, it reaches the smallest `x` and the smallest `y` that give it, and if any allowed split has that total, this smallest pair is allowed too. Check it on `0 1 0 1` before you trust it.
- **What if amounts can be negative?** The totals are no longer sorted, and the walk breaks. Use a map from each prefix total to the smallest `x` that reaches it, then for each `y` look up `back(y)` and check `x + y ≤ n`. That is O(n log n) or O(n) with hashing.
- **What if we want the split that uses the fewest boxes for the largest total?** The walk finds each fair total at its smallest `x + y`, since both lists are strictly increasing; there is only 1 pair per total.
- **What if there are 3 teams: front, middle and back, and all 3 must be equal?** Then the middle piece is fixed by `x` and `y`; with prefix sums you can test each fair `(x, y)` from the walk in O(1).
- **Can you do it without storing the array?** No for a stream from one side only, since the back team needs the last boxes first. With random access, the walk needs only O(1) extra memory.

**Revision card:** both sums start at 0; the smaller one takes its next item; record the sum whenever they are equal; stop when `front + back == n`, after the last check; 64-bit sums; O(n).

**When the values are positive and the pieces come from both ends, let the side that is behind move: the 2 pointers walk past every equal pair, and the place where they meet is part of the answer.**
