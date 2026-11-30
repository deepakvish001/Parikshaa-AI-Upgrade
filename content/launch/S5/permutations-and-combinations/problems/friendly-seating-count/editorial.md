## Problem

**Count the ways to seat `n ≤ 11` friends in a row so that every two neighbours differ in height by at most `d`. Write it as a recursive function `countSeatings(h, d, used, last, placed)` that fills the seats from left to right and checks each new neighbour the moment a friend sits down.**

```text
Input          Output
3 15           2
150 170 155
```

The friends of height 150 and 170 differ by 20, more than 15, so they can never sit side by side. The friend of height 155 must sit between them: `150 155 170` or `170 155 150`. That is 2 seatings.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, three quick questions settle this problem: "is it a row or a circle?" (a row), "are two friends of the same height interchangeable?" (no, they are different people), and "is a difference of exactly `d` allowed?" (yes). Each answer is a line of code; each wrong guess is a wrong answer.

Let's break the statement into its **key parts**:

- We seat **all** `n` friends, one per seat, in a **row**.
- Only **neighbours** matter: seat `j` and seat `j + 1`.
- The rule is `|h[a] − h[b]| ≤ d` for every neighbour pair.
- Friends are **people**, not heights: equal heights still give different seatings.
- We **count** the seatings; we do not print them.
- The tests promise at most 300000 **friendly partial rows**: rows of the first few seats where the rule holds so far.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countSeatings(const vector<int>& h, int d, vector<bool>& used, int last, int placed) {
    // base case: all n seats are filled: one seating, return 1
    // try every unused friend i in the next seat
    //   if someone sits before (last != -1) and |h[i] - h[last]| > d: skip i
    //   mark i, add countSeatings(..., i, placed + 1), unmark i
}
```

We don't know every line yet. But we know its promise: "**return how many ways there are to fill the remaining seats, given who is already seated and who sits in the last filled seat.**" The first call is `countSeatings(h, d, all false, −1, 0)`.

### Questions about the input

- Can heights repeat? **Yes.** The people are still different.
- Can `d` be 0? **Yes.** Then neighbours must have equal heights.
- Can `n` be 1? **Yes.** One friend alone is one seating.
- How big is `n`? **At most 11**, so `11! = 39,916,800` orders exist.
- What does the promise of 300000 mean? It bounds the number of calls a search makes **if it checks each pair when it is made**. A search that checks only at the end is not bounded by it.

A quick estimate helps before writing any code. `10!` is about 3.6 million and `11!` about 40 million. Python makes roughly 10 to 30 million simple steps per second, so building every row is already slow at 10 friends and hopeless at 11 once each row also needs 10 checks. A search must never touch most of those rows, and the promise in the statement tells us that the good search touches at most 300000 partial rows.

### Questions about the output

- Is the answer `0` possible? **Yes**, when some friend fits next to nobody, for example.
- Is the reverse of a seating a different seating? **Yes**: `150 155 170` and `170 155 150` are both counted.
- Can the answer be large? **At most 300000** here, so even an `int` holds it; our code uses 64-bit anyway.
- Do the two end seats count as neighbours? **No.** It is a bench, not a round table.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, count by hand, and also think about how much work a search does.

```text
n = 3, d = 15, h = 150 170 155   ->  2
```

**Why this example?** It is the first sample and it shows a **forbidden pair**: 150 and 170. Every seating that puts them side by side is dead. Of the `3! = 6` orders, only the two with 155 in the middle survive.

```text
n = 4, d = 0, h = 160 160 160 160   ->  24
```

**Why this example?** It is the second sample. Every pair is fine, so **every** order counts, and since the friends are different people, the answer is `4! = 24`, not 1. Here no check ever fails: the search must visit everything, and that is fine because every visit leads to an answer.

```text
n = 11, d = 1, h = 100 101 102 ... 110 (shuffled)   ->  2
```

**Why this example?** Each friend can sit only next to the friends 1 cm taller or shorter. So the row must be the chain `100, 101, …, 110` or its reverse. There are `11! ≈ 4 · 10^7` orders, and only 2 are friendly. This is where **when** you check makes all the difference.

Some observations:

- A seating is a **permutation** of the friends, so the search is the `used[]` permutation search from the lesson: each level fills the next seat with an unused friend.
- The rule is about neighbours only. When we put friend `i` into seat `placed`, the **only** new pair is (friend in seat `placed − 1`, friend `i`). All older pairs were already checked.
- If that new pair breaks the rule, **every** full row that starts this way is unfriendly. So we can stop right there, without building the rest. That is **pruning**: cutting a whole subtree with one check.
- The first seat has **no** left neighbour, so it needs no check at all.

### Brute force

The most direct idea: build every order of the friends, and when a row is full, check its `n − 1` neighbour pairs.

```python
def count_all(used, row):
    if len(row) == n:
        return 1 if all(abs(h[row[j]] - h[row[j + 1]]) <= d for j in range(n - 1)) else 0
    total = 0
    for i in range(n):
        if not used[i]:
            used[i] = True
            row.append(i)
            total += count_all(used, row)
            row.pop()
            used[i] = False
    return total
```

It is correct. For `n ≤ 8` it is fast (`8! = 40320` rows). But for `n = 11` it always builds all `11! = 39,916,800` rows and makes over `10^8` calls, even for the chain example where only 2 rows survive. In Python that takes many seconds; on our machine, more than 20. The problem is not the check itself, it is **when** it happens: a row whose first two friends already clash is built to the very end before anyone looks at it.

### Optimal

Move the check to the moment of placement. That is the whole change, and it is a big one.

- **Promise.** `count(used, last, placed)` returns the number of ways to fill seats `placed … n − 1` with the unused friends so that every pair is friendly, given that friend `last` sits in seat `placed − 1` (or `last = −1` if no one sits yet).
- **Base case.** `placed == n`: every seat is filled, and every pair was checked when it was made. This is one friendly seating: return **1**.
- **Choices.** For each unused friend `i`: if `last != −1` and `|h[i] − h[last]| > d`, skip `i`. Otherwise seat `i`, add `count(used, i, placed + 1)`, unseat `i`.
- **Trust.** The recursive call counts everything that can follow; we only add up the counts of the allowed choices.

```python
def count_seatings(h, d, used, last, placed):
    n = len(h)
    if placed == n:
        return 1
    total = 0
    for i in range(n):
        if used[i]:
            continue
        if last != -1 and abs(h[i] - h[last]) > d:
            continue
        used[i] = True
        total += count_seatings(h, d, used, i, placed + 1)
        used[i] = False
    return total
```

Why is it correct? Every friendly seating is a sequence of choices where each new pair is friendly, so none of its choices is ever skipped: the search reaches it, exactly once, and counts 1. Every unfriendly seating has a **first** bad pair, at some seat; the search skips that choice at that seat, so it never reaches the full row. And no seating is counted twice, because each path of choices is a different order of people.

Why is it fast? Each call of this search is a **friendly partial row**: a row of the first `placed` seats in which every pair so far is friendly. So the number of calls is exactly the number of such rows, which the statement bounds by 300000. For the chain of 11 heights with `d = 1` there are only 122 of them, against more than `10^8` calls for the check-at-the-end search. For the all-equal example, every partial row is friendly, but then every one of them also leads to answers, so the work matches the answer.

Let's run it by hand on the first sample, `h = 150 170 155` (friends 0, 1, 2), `d = 15`. Here is every call:

```text
count(placed 0, last -1)
├── i=0 (150): no one before: seat it
│   count(placed 1, last 0)
│   ├── i=1 (170): |170 - 150| = 20 > 15: cut
│   └── i=2 (155): |155 - 150| = 5: seat it
│       count(placed 2, last 2)
│       └── i=1 (170): |170 - 155| = 15 <= 15: seat it
│           count(placed 3)  full: return 1        row 150 155 170
├── i=1 (170): seat it
│   count(placed 1, last 1)
│   ├── i=0 (150): |150 - 170| = 20: cut
│   └── i=2 (155): 15: seat it
│       count(placed 2, last 2)
│       └── i=0 (150): 5: seat it
│           count(placed 3)  full: return 1        row 170 155 150
└── i=2 (155): seat it
    count(placed 1, last 2)
    ├── i=0 (150): 5: seat it
    │   count(placed 2, last 0)
    │   └── i=1 (170): |170 - 150| = 20: cut       (dead end: returns 0)
    └── i=1 (170): 15: seat it
        count(placed 2, last 1)
        └── i=0 (150): 20: cut                     (dead end: returns 0)
```

Now the frames step by step:

1. The first call has no one seated, so `last = −1` and every friend may take seat 0. It tries friend 0 (150).
2. Seat 1, after 150. Friend 1 (170) would make the pair (150, 170), difference 20: **cut**. The rows `150 170 …` are never built. Friend 2 (155) is fine.
3. Seat 2, after 155. Friend 1 (170): difference exactly 15, allowed. All seats are full: return 1. That 1 travels up: seat 1 returns 1, the first frame adds 1.
4. Friend 1 (170) in seat 0: the mirror image, giving the row `170 155 150` and another 1.
5. Friend 2 (155) in seat 0: both other friends fit next to it, but then the last one sits next to the other end of the forbidden pair: two **cuts** at seat 2. These frames return 0.
6. The first frame returns `1 + 1 + 0 = 2`.

The search made **10 calls**, and 4 cuts. The check-at-the-end search makes 16 calls and builds all 6 full rows to find the same 2.

> **Note:** Look at step 3: the difference is exactly 15 and the pair is **allowed**. The statement says "at most `d`", which is `<= d` in code, and the cut condition is its opposite, `> d`. Writing the cut as `>= d` throws away every pair that is exactly `d` apart, and this sample's answer becomes 0.

For the second sample, four friends of height 160 and `d = 0`, no cut ever fires, and the counts add up level by level. The last seat has one friend left: each such call returns 1. A call at seat 2 has two friends left and adds two 1s: 2. A call at seat 1 adds three 2s: 6. The first call adds four 6s: 24. The sum of the counts of the children is exactly `4 · 3 · 2 · 1`. This is a good way to see that a counting recursion is "the number of leaves below me": cuts remove leaves, and nothing else changes.

Why is it enough to compare friend `i` only with friend `last`? Because the rule is about **neighbours**, and the only seat next to the new seat that is already filled is the previous one. The pairs further left were checked when their right member sat down. So when the row is full, every one of its `n − 1` pairs has been checked exactly once, at the moment its right friend was seated. That is the same total amount of checking as the brute force does for one row, just spread out over the levels, and that spreading is what lets a single failed check stop everything below it.

Let's also look at the chain example from the other side, to feel the size of the cut. With heights `100 … 110` and `d = 1`, a friend in the middle has only 2 friendly neighbours, and the friends at the ends have 1. So after the first seat, each level offers at most 2 choices, and very soon only 1. The search makes 122 calls in total. The brute force builds every one of the `11!` rows, about 40 million, and checks 10 pairs in each.

Here is the stack for one path of that chain, starting with height 103:

```text
seat 0: 103  (no check)
seat 1: 102 or 104                  every other friend is cut at once
seat 2: after 102 -> 101 (104 is free but 104 - 102 = 2 > 1: cut)
...     walking down to 100, the row is stuck: 104 .. 110 can never join
        -> the whole branch returns 0 after a handful of calls
```

Starting in the middle of the chain is always a dead end, because the row can only grow in one direction. The search finds that out after a few calls per branch, while the brute force would build millions of rows for each start.

Here are the call counts of the two methods on some of our tests, to see the size of the difference:

```text
test                                   answer   calls (check on placement)   calls (check at the end)
sample 1: 150 170 155, d = 15              2        10                           16
sample 2: four of 160, d = 0              24        65                           65
chain 100..110, d = 1                      2       122                  108,505,112
eight of 155, d = 0                    40320   109,601                      109,601
11 friends, d = 15 (near the limit)    42624   297,438                  108,505,112
```

When every pair is friendly (the rows with equal heights), the two methods do the same work, because there is nothing to cut. When pairs often clash, checking on placement wins by a factor of hundreds of thousands. Our tests with 11 friends are all of the second kind, except that the most crowded one still stays under the promised 300000.

How deep does the recursion go? One frame per seat plus the base: at most 12 frames. Nothing special is needed in any language.

Now some wrong turns worth seeing.

**Wrong turn 1: check at the end.** This is the brute force. It is correct, and it is what many people write first, because "build everything, then filter" feels natural. With 11 friends it builds 40 million rows. **Lesson: check a rule as soon as it can be checked. A rule about neighbours can be checked when the neighbour arrives, and a failed check then cuts a whole subtree.**

**Wrong turn 2: `< d` instead of `<= d`.**

```python
if last != -1 and abs(h[i] - h[last]) >= d:
    continue
```

"At most `d`" includes `d` itself. This cut throws away pairs that are exactly `d` apart: in the first sample, the pair (155, 170) is lost and the answer becomes 0; with `d = 0` and equal heights, everything is lost. **Lesson: translate "at most" to `<=`, then write the cut as the exact opposite, `>`. Test a pair that is exactly `d` apart.**

**Wrong turn 3: a fake neighbour before the first seat.** To avoid the `last == −1` case, someone passes the **height** of the last friend and starts it at 0, as if a friend of height 0 sat before seat 0:

```cpp
if (abs(h[i] - lastHeight) > d) continue;   // lastHeight starts at 0
```

Now the first friend must be within `d` of 0. With real heights like 150 and `d` like 15, nobody can sit in seat 0, and the answer is 0. **Lesson: "no neighbour" is not "a neighbour of height 0". Use a value that means "none" (`−1` for an index) and check for it, or handle the first seat separately.**

**Wrong turn 4: a round table.** Someone also checks the last friend against the first when the row is full. For the chain `150 155 160 165` with `d = 5`, the correct answer is 2, but the ends differ by 15, so the round-table check gives 0. **Lesson: read the shape of the seating. In a row the two ends are not neighbours.**

**Wrong turn 5: treating equal heights as the same person.** If you sort the heights and skip equal ones (as in the arrangements problem), the all-equal sample gives 1 instead of 24. **Lesson: the duplicate skip is for when equal things are interchangeable. Here they are people, so every order counts.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `placed == n`, returning 1? Yes.
- Is the first seat free of any check (`last == −1`)? Yes.
- Is the cut `|h[i] − h[last]| > d`, so a difference of exactly `d` is allowed? Yes.
- Is the check done **before** the recursive call, not at the end? Yes.
- Do we unmark `used[i]` after the call? Yes.
- Is there no check between the first and the last seat? Yes.
- Do we keep equal heights as different friends (no duplicate skip)? Yes.
- Do we read all `n` heights before the first call, and print just the one number at the end? Yes: the whole answer is a single line.
- Do we test a pair that is exactly `d` apart, a single friend, and a friend who fits next to nobody? Yes: those three inputs catch most slips in the cut and the base case.

A few language notes. In C++, `used` is passed by reference (`vector<bool>&`), and `abs` of an `int` difference is fine; the total is a `long long`, which is more than enough. In Java, `Math.abs` and a `boolean[]`; the method returns a `long`. In C, `abs` comes from `stdlib.h`, and `used` is an `int` array. In JavaScript, `Math.abs`, and plain numbers are exact here because the answer is small. In Python, the recursion is only 12 frames deep, so the default recursion limit is fine; we raise it anyway as a habit.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each cut when a new neighbour is too far in height, and each full row that counts as one seating.

[[visual:friendly-seating-dry-run]]

### What is the time complexity?

Each call is a friendly partial row, and each call loops over the `n` friends once. So the time complexity is `O(P · n)`, where `P` is the number of friendly partial rows, at most 300000 here: about 3.3 million steps. The check-at-the-end search is `O(n! · n)` in every case, about `4 · 10^8` steps for `n = 11`. In the worst case, when every pair is friendly, `P` is about `e · n!` and pruning cannot help; that is why the statement promises a bound on `P`.

### What is the space complexity?

The stack is at most `n + 1 = 12` frames, and `used` holds `n` flags: `O(n)`. We count, so we never store the seatings.

### Interesting observations

- The search is the permutation search of the lesson plus **one** `if`. Where that `if` stands decides whether the program is fast or hopeless.
- Pruning saves the most when bad pairs are common: in the chain, almost every choice is cut at once. When every pair is friendly, it saves nothing, but then every call leads to answers.
- The function returns a **count** and adds the counts of its children. It never needs the row itself, only `last`. That is why we pass `last` instead of the whole row.
- `last` and `used` together are the **state** of a call. Two different partial rows with the same `used` set and the same `last` have exactly the same number of completions. Remembering those counts gives a much faster method for bigger `n`, which you will meet later as dynamic programming over subsets.
- If friends with equal heights were interchangeable, the answer would be divided by the factorials of the group sizes, and the duplicate skip of the arrangements problem would apply.
- How were the tests made? A generator draws heights of several shapes (random, a chain with a step close to `d`, a few repeated heights, many pairs exactly `d` apart, two far-apart groups), then runs this very search with a counter and keeps the test only if the number of friendly partial rows is at most 300000. The validator repeats that count for every test, so the promise in the statement is checked, not just hoped for.
- The answer for a row and its mirror image always pair up: every friendly seating read backwards is also friendly. So with more than one friend the answer is always even, a cheap sanity check on your output.

### Common mistakes

- Checking the neighbours only when the row is full.
- Writing `>= d` in the cut, so pairs exactly `d` apart are lost.
- A fake neighbour of height 0 before seat 0.
- Checking the first and last seats as if it were a circle.
- Forgetting to unmark `used[i]` after the call.
- Checking `i` against **every** seated friend instead of only the last one: that is a different, stricter rule, and the counts come out too small.
- Skipping friends with equal heights as duplicates.

### Edge cases our tests check

One friend; two friends too far apart, and exactly `d` apart; `d = 0` with all equal heights (`5! = 120` and `8! = 40320` seatings); a chain where only the two ends-in-order rows work; one friend who fits next to nobody; pairs of equal heights exactly `d` apart; a shuffled chain of 7; `d` bigger than every difference; `d = 200` with heights 1 and 200; 11 friends with 300000 friendly partial rows, close to the limit; 11 friends with `d = 0` in two height groups; and 11 friends in a chain with `d = 1`, where checking at the end needs 40 million rows.

### Interview follow-ups

- "Print the seatings instead of counting them." Keep a `row` list, push and pop with the friend, and print it at the base case.
- "Friends of the same height are interchangeable." Sort, and add the duplicate skip `a[i] == a[i − 1] && !used[i − 1]`.
- "Seat them around a round table, and rotations are the same." Fix friend 0 in seat 0, and add the check between the last seat and friend 0 at the base case.
- "`n = 16`." Backtracking can be too slow when many pairs are friendly. Count with a table indexed by (set of seated friends, last friend): `2^16 · 16` states.
- "Count only the seatings where the tallest friend sits at one of the ends." Add the condition at the base case, or better, at seat 0 and seat `n − 1`, where it can cut early: the same habit of checking as soon as possible.
- "Every friend also has a list of friends they refuse to sit next to." Replace the height test by a lookup in a table `ok[a][b]`; the search does not change at all. The height rule is just one way to fill that table.
- "Find the seating that minimises the largest neighbour difference." Binary search on `d` with this counter (is the count above 0?), or a direct search with pruning by the best found so far.

**Reflection links a new idea to an old one: in subset sums we stopped as soon as the total passed the target; here we stop as soon as one pair breaks the rule; both are the same habit, check a rule at the earliest moment it can fail, so one failed check removes a whole subtree instead of one leaf.**
