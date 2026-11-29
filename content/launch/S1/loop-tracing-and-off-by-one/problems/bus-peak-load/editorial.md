## Problem

**A bus starts empty and makes `n` stops. At stop `i`, first `a_i` people get off, then `b_i` people get on. Print the largest number of people on the bus at any moment.**

```text
Input:  4
        0 6
        3 5
        2 1
        4 0
Output: 8
```

This problem has 2 running values in one loop: the number of people on board right now, and the largest number seen so far. Each is easy alone. The skill is in the order of the lines inside the loop. People get off before others get on, so the code must take away first and add second. And the largest value can only appear at one moment of each stop, so the check must sit exactly there. Put a line one step too early or too late, and the answer changes. A trace table is the tool that shows you where each line belongs.

## Understand The Problem

**Input.** Line 1 has `n`. Then `n` lines follow, one per stop, each with `a_i` and `b_i`. The starter reads `n`, and inside its loop it reads `a` and `b` for each stop.

- Does the bus start empty? **Yes.** Before stop 1 there are 0 people, so at stop 1 nobody can get off: `a_1` is always 0.
- Can more people get off than are on board? **No.** The input never asks for that. The count never goes below 0.
- Can the bus become empty in the middle of the trip? **Yes.** At some stop everyone may get off, and then new people get on.
- Can nobody ever get on? **Yes.** Then the bus is empty the whole time, and the answer is 0.
- How many moments are there? At each stop the count changes twice: once when people get off, and once when people get on. Together with the empty start, that is `2n + 1` moments.
- How big can the count get? Up to 10^5 stops with up to 10^9 people boarding at each, so up to about 10^14. That is far more than 2^31 - 1, which is about 2.1 × 10^9.

**A picture to keep in mind.** Draw the count as a line on squared paper, one small step to the right for each moment. At every stop the line first steps down (or stays), then steps up (or stays). The answer is the highest point of the line. A high point can only be the top of an "up" step, never the bottom of a "down" step.

**Output.** 1 whole number: the largest count over all moments.

**Process.** Keep `onBoard`, the count right now, and `best`, the largest count so far. At each stop, take away `a_i`, add `b_i`, and compare.

> **Note:** "At any moment" includes the moment in the middle of a stop, after the people get off and before the others get on. You do not need a special check for it, but you should know why: at that moment the count has just gone down, so it can never be a new largest value.

## Coming Up With The Solution

Let us trace the first sample by hand. For each stop we write the count when the bus arrives, after the people get off, and after the people get on.

| Stop | Arrives with | Off | After off | On | After on | best |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0 | 6 | 6 | 6 |
| 2 | 6 | 3 | 3 | 5 | 8 | 8 |
| 3 | 8 | 2 | 6 | 1 | 7 | 8 |
| 4 | 7 | 4 | 3 | 0 | 3 | 8 |

**Example 1:** the first sample → `8`

Why this example? It shows a full trip with a peak in the middle. The count goes up to 8 at stop 2 and then falls. `best` keeps the 8 even when `onBoard` drops to 7 and then 3. It also shows that the bus arrives at each stop with the count the last stop left behind: the "Arrives with" column is the "After on" column moved down by 1 row.

**Example 2:** `3` / `0 2` / `2 4` / `1 0` → `4`

| Stop | Arrives with | After off | After on | best |
|---|---|---|---|---|
| 1 | 0 | 0 | 2 | 2 |
| 2 | 2 | 0 | 4 | 4 |
| 3 | 4 | 3 | 3 | 4 |

Why this example? It is the second sample, and it shows why the order matters. At stop 2 both people get off, the bus is empty for a moment, and then 4 get on. The real peak is 4. If you add the 4 before you take away the 2, you count 2 + 4 = 6 people for a moment. But those 6 were never on the bus together: the 2 were already on the platform when the 4 climbed in.

**Example 3:** `1` / `0 7` → `7`

Why this example? It is the smallest trip that has people. The only peak is after the boarding at the last stop. A loop that checks `best` before the boarding never sees the 7, because there is no next stop where the check would catch up. It prints 0.

**Example 4:** `3` / `0 1000000000` / `0 1000000000` / `0 1000000000` → `3000000000`

Why this example? It breaks a 32-bit `int`. After stop 2 the count is 2000000000, which still fits. After stop 3 it is 3000000000, which does not. In Java an `int` wraps around to a negative number, so the `int` program keeps 2000000000 as its best and prints the wrong answer. With `long long` or `long` the count is exact.

**Observations.**

- The count changes in only 2 places: it goes down by `a_i`, then up by `b_i`.
- Going down can never create a new peak. Only going up can. So the only moment worth checking is right after the boarding.
- The bus starts empty, and the count is never negative. So `best = 0` is a correct start: 0 is a real moment of the trip, the moment before stop 1.
- After the check at stop `i`, `best` is the largest count over all moments up to and including stop `i`. This is the invariant of the loop. It is true after stop 1, and each round keeps it true. When the loop ends, it is true for the whole trip.
- `onBoard` must be set to 0 once, before the loop. If it is set to 0 inside the loop, the bus "forgets" its passengers at every stop.

**Why not just look at the end?** The count when the trip ends is easy to find, but it is not the answer. In the first sample the bus ends with 3 people, while the peak was 8. The peak is a fact about the middle of the loop, so the loop itself must remember it. That is the job of `best`: it carries a fact from an earlier round to the end.

> **Note:** For a running maximum, ask 2 questions. When can the value go up? Check right after that line. What is the smallest value the maximum can ever be? Start `best` there. Here the answers are "after the boarding" and "0, the empty bus".

### Brute force

A slower but very literal way does not keep a running count at all. For each stop `k`, it works out the count from scratch: everyone who got on at stops 1 to `k - 1`, minus everyone who got off at stops 1 to `k`, is the count after the people get off at stop `k`. Add `b_k` for the count after the boarding.

```text
READ n and all pairs (a, b)
best ← 0
FOR k FROM 1 TO n:
    gotOn ← b_1 + ... + b_(k-1)
    gotOff ← a_1 + ... + a_k
    afterOff ← gotOn - gotOff
    afterOn ← afterOff + b_k
    best ← max(best, afterOff, afterOn)
PRINT best
```

It checks every one of the `2n + 1` moments, so it is a good second opinion. But for each stop it adds up to `n` numbers again, so it does about `n^2` additions. For `n` = 10^5 that is 10^10 additions, which is far too slow. It is useful only on small tests, to check the fast program.

### Optimal

Keep the count running, so each stop costs only 2 updates and 1 comparison.

```text
READ n
onBoard ← 0
best ← 0
FOR i FROM 1 TO n:
    READ a, b
    onBoard ← onBoard - a          (people get off)
    onBoard ← onBoard + b          (people get on)
    IF onBoard > best: best ← onBoard
PRINT best
```

**A wrong turn: boarding first.** It is tempting to write `onBoard = onBoard + b` first, because adding "feels" like the main job. Then the check sees a moment that never happened, with the leavers and the new riders on the bus together. For `2` / `0 4` / `4 4`, the real counts are 4 and then 4 again, but boarding first counts 4 + 4 = 8 at stop 2. The answer is too big whenever the peak stop also has people getting off.

**Another wrong turn: checking too early.** Some write the 3 lines as "take away `a`, check, add `b`". This looks harmless, because the check still runs once per stop. But it checks the count after the leaving, which is never a new peak. The count after the boarding at stop `i` is checked only at stop `i + 1`, after some people have already left. And the count after the last boarding is never checked at all. For `1` / `0 7` this prints 0. The trace table makes the mistake plain: the check is in the "After off" column, but the peaks live in the "After on" column.

**A third wrong turn: an `int` count.** The values of `b_i` fit in an `int`, so it looks safe. But the count is a sum, and sums grow. Three stops of 10^9 people already pass 2^31 - 1. Use `long long` in C and C++ and `long` in Java for both `onBoard` and `best`.

> **Note:** When a loop has several lines that change the same variable, number them in the order of the story before you write any code. Here the story is "off, on, look". The code should read in the same order.

## Writing The Solution

Check these before you submit:

- Are `onBoard` and `best` set to 0 once, before the loop?
- Inside the loop, is `a` taken away before `b` is added?
- Is the check `onBoard > best` right after the boarding, inside the loop?
- Are `onBoard` and `best` 64-bit (`long long`, `long`)?
- Is `best` printed once, after the loop?
- In C, is the format `%lld` for a `long long`?

[[code-tabs]]

**A debug print helps here.** If your answer does not match, add one line at the end of the loop body that prints `i`, `onBoard` and `best` to the error stream (`cerr` in C++, `System.err` in Java). Run the first sample and compare the lines with the hand table above. The first row that differs tells you which line is in the wrong place. Delete the debug line before you submit.

The JavaScript tab uses a normal `Number`. The count stays below about 10^14, and a `Number` holds whole numbers exactly up to 2^53 - 1, about 9 × 10^15, so no `BigInt` is needed here. Python whole numbers never overflow. The Java tab reads every value with `nextLong`, because `a_i` can be as large as the count on board.

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:bus-peak-dry-run]]

| i | a | b | onBoard after off | onBoard after on | best |
|---|---|---|---|---|---|
| 1 | 0 | 6 | 0 | 6 | 6 |
| 2 | 3 | 5 | 3 | 8 | 8 |
| 3 | 2 | 1 | 6 | 7 | 8 |
| 4 | 4 | 0 | 3 | 3 | 8 |

`best` changes only twice, at stops 1 and 2. After that the count never passes 8, so the `if` is false and `best` stays. The program prints 8.

**What is the time complexity?** O(n): each stop does 2 updates and 1 comparison. For 10^5 stops this is instant. The brute is O(n^2).

**What is the space complexity?** O(1) for the optimal program: it keeps only 2 running values and forgets each stop after using it. The brute stores all stops, so it is O(n).

**How to test it yourself.** Run the brute and the fast program on many random small trips, say 1 to 10 stops with small numbers. Include trips where everyone gets off at a stop, trips where nobody gets on, and trips where the peak is at the last stop. If the 2 programs always agree, test the 64-bit part with a few large stops.

**Interesting observations.**

- The answer is also the largest value of the "After on" column, and 0. You could write it as one line in maths: the max over `i` of `(b_1 + ... + b_i) - (a_1 + ... + a_i)`, and 0.
- If every `a_i` is 0, nobody ever gets off, and the answer is simply the total of all `b_i`.
- If the same peak appears at 2 stops, `onBoard > best` keeps the first one. With `>=` the answer is the same number, but if you also stored the stop number, you would get the later stop instead. The choice matters only when the question asks "where".
- The 2 running values work at different speeds. `onBoard` changes at every stop. `best` changes only when a new record is set, which may be just once or twice in a long trip.

**Common mistakes.**

- Adding `b` before taking away `a`.
- Checking `best` between the 2 updates, or only after the loop.
- Setting `onBoard = 0` inside the loop, so the count restarts at every stop.
- Starting `best` at the first `b` and skipping stop 1 in the loop, which is longer and easy to get wrong.
- Using `int` for the count or for `best`.
- Printing `best` inside the loop, once per stop, instead of once at the end.

> **Note:** If your answer is too big, look for a moment that never happened, like boarding before leaving. If it is too small, look for a moment you never checked, like the last stop.

**Related problems.** `snail-climb-days` also depends on the order inside each round: the snail climbs, then the check, then the slip, and moving the check changes the answer. `running-minimum-print` keeps a running smallest value and prints it after every round, which is the mirror image of this problem.

**Interview follow-up.** The bus can hold at most `C` people. How would you report the first stop at which it is over the limit, or say that it never is? Keep the same loop, and after the boarding check `onBoard > C`. Then ask: should the check go after the boarding or after the leaving? Trace a small case in a table to be sure. A second follow-up: print the stop number of the peak as well. Store `i` together with `best`, and decide whether a tie should keep the first stop or the last.

**Follow the story inside the loop: take away, then add, then check, and keep both running values in 64 bits.**
