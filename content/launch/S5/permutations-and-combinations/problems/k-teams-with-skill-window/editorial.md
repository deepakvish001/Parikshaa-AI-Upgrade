## Problem

**Mishra sir has `n ≤ 40` players with skill points. Count the teams of exactly `k ≤ 8` players whose skill total is from `L` to `R`. Write it as a recursive combination search `countTeams(a, pre, start, need, total, low, high)` on the sorted skills, with three checks that stop hopeless branches early.**

```text
Input          Output
5 2 100 120    2
10 30 80 40 50
```

Sorted, the skills are `10 30 40 50 80`. Of the 10 pairs, two have a total from 100 to 120: `30 + 80 = 110` and `40 + 80 = 120`. The pair `50 + 80 = 130` is too strong, and `10 + 80 = 90` is too weak.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask "do you want the teams or only how many?" (only how many) and "can I sort the players?" (yes, a team is a set, so order does not matter). Sorting is what makes every check in this problem possible, so it is worth saying out loud.

Let's break the statement into its **key parts**:

- A team is a **set** of **exactly** `k` players: order does not matter.
- Players are **different people**: equal skills still make different teams.
- The team total must be in the **window** `[L, R]`, both ends included.
- We **count** teams; we do not print them.
- `n` is up to 40 and `k` up to 8: there can be `C(40, 8) = 76,904,685` teams.
- The tests promise that the pruned search makes at most 300000 calls.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countTeams(const vector<long long>& a, const vector<long long>& pre, int start, int need,
                     long long total, long long low, long long high) {
    // base case: need == 0: count 1 if low <= total <= high
    // too few:    fewer than need players left -> 0
    // too weak:   total + strongest `need` left < low -> 0
    // loop i from start to n - need:
    //   too strong: total + weakest `need` from i > high -> break
    //   count += countTeams(..., i + 1, need - 1, total + a[i], ...)
}
```

We don't know every line yet. But we know its promise: "**count the ways to pick `need` more players from `a[start..]` so that the final total lands in the window.**" The first call is `countTeams(a, pre, 0, k, 0, L, R)`.

### Questions about the input

- Can skills repeat? **Yes.** The players are still different.
- Is the input sorted? **No.** We sort it, which does not change the answer, because a team is a set.
- Can `k` equal `n`? **Yes.** Then there is one team, everybody.
- How big can a total be? At most `8 · 10^6`. It fits in an `int`, but we use 64-bit sums anyway.
- What does "at most 300000 calls" promise? That the window is never so wide that most of the 77 million teams fit. If they did, any method that **looks at** teams one by one would be too slow.

### Questions about the output

- Can the answer be 0? **Yes.**
- Is a total exactly `L` or exactly `R` counted? **Yes.**
- How big is the answer? At most 300000 here, because every counted team ends in its own call.
- One number? **Yes**, on one line.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, count by hand, and watch which teams could be thrown away early.

```text
skills 10 30 40 50 80, k = 2, window [100, 120]   ->  2
```

**Why this example?** It is the first sample, and it shows both kinds of hopeless branch. Any pair that starts with `10` is too weak, because even the strongest partner, 80, gives only 90. And any pair that starts with `50` is too strong, because even the weakest partner after it, 80, gives 130.

```text
skills 50 60 70 80 90 100, k = 3, window [150, 210]   ->  7
```

**Why this example?** It is the second sample. The window starts below the weakest team (180), so the "too weak" check never fires, and only the "too strong" check cuts. It also shows that the answer counts teams, not totals: two different teams with the same total both count.

```text
40 players of skill 1, k = 8, window [1, 7]   ->  0
```

**Why this example?** Every team has total exactly 8, just above the window. A plain search would build all `C(40, 8) ≈ 7.7 · 10^7` teams to find none. With the "too strong" check, the very first call sees that the 8 weakest players already give 8 > 7, and stops.

Some observations:

- After sorting, the **weakest** way to finish a team from position `i` is to take the next `need` players, `a[i] … a[i + need − 1]`. The **strongest** way is to take the last `need` players, `a[n − need] … a[n − 1]`.
- If even the weakest way passes `R`, nothing from position `i` fits. And nothing from a later position fits either, because those players are even stronger.
- If even the strongest way stays below `L`, nothing from this call fits at all.
- With **prefix sums**, both bounds cost one subtraction: `pre[i + need] − pre[i]` and `pre[n] − pre[n − need]`.

### Brute force

The most direct idea: the combination search from the lesson. Pick players with a start index, and when the team is full, check the total.

```python
def count_all(a, start, need, total):
    if need == 0:
        return 1 if L <= total <= R else 0
    count = 0
    for i in range(start, len(a) - need + 1):
        count += count_all(a, i + 1, need - 1, total + a[i])
    return count
```

It is correct, and it already uses one small check: the loop stops at `n − need`, so it never starts a team that cannot be filled. But it builds **every** team: `C(n, k)` leaves, whatever the window is. For `n = 40` and `k = 8` that is about 77 million leaves and about 96 million calls. In Python, on our heaviest test, it runs for about 10 seconds. We need to cut whole branches.

### Optimal

We keep the same combination search and add **three checks**. Each check answers one question: "can this branch still produce a team in the window?" If the answer is a sure **no**, we stop.

**Check 1: too few players left.** If `n − start < need`, we cannot fill the team. Return 0. The loop bound `i ≤ n − need` already makes sure we never **start** such a branch; the explicit check makes the promise of the function hold for any call.

**Check 2: too weak.** The strongest possible finish uses the last `need` players. If `total + (pre[n] − pre[n − need]) < low`, then **every** finish of this call stays below `low`. Return 0 for the whole call. Note that this bound does not depend on which player we pick next; that is why it is checked once, before the loop.

**Check 3: too strong.** In the loop, before picking `a[i]`, look at the weakest finish that starts at `i`: `a[i] … a[i + need − 1]`. If `total + (pre[i + need] − pre[i]) > high`, then picking `a[i]` cannot fit. And for any later `j > i`, the weakest finish from `j` is at least as strong (the list is sorted), so it cannot fit either. So we **break** the loop, not just skip this `i`.

Here is the whole function, with the plan:

- **Promise.** `count(start, need, total)` counts the ways to pick `need` more players from `a[start..]` so that the final total is in `[low, high]`.
- **Base case.** `need == 0`: the team is full; count 1 if the total is in the window.
- **Cut.** Too few, or too weak: return 0. Too strong from `i`: break.
- **Trust.** For each allowed `i`, trust `count(i + 1, need − 1, total + a[i])` to count every team that continues with `a[i]`, and add it up.

```python
def count_teams(a, pre, start, need, total, low, high):
    n = len(a)
    if need == 0:
        return 1 if low <= total <= high else 0
    if n - start < need:
        return 0
    if total + pre[n] - pre[n - need] < low:
        return 0
    count = 0
    for i in range(start, n - need + 1):
        if total + pre[i + need] - pre[i] > high:
            break
        count += count_teams(a, pre, i + 1, need - 1, total + a[i], low, high)
    return count
```

Why is it correct? Each check only removes branches in which **no** team can land in the window, so no counted team is lost. The base case still checks the window exactly, so no wrong team is counted. And each team is counted once, because the start index makes us pick its players in sorted order, in exactly one way.

Why is it fast? Every call we make is a partial team whose weakest possible finish is still within `high` (check 3 let us in). On the tests, the promise says there are at most 300000 such calls. The plain search, in contrast, makes a call for every partial team, about `9.6 · 10^7` of them for `n = 40, k = 8`, however narrow the window is.

Let's run it by hand on the first sample: sorted `a = 10 30 40 50 80`, `pre = 0 10 40 80 130 210`, `k = 2`, window `[100, 120]`.

```text
count(start 0, need 2, total 0)
  too weak?  0 + (50 + 80) = 130 >= 100: no
  i=0 (10): weakest finish 10 + 30 = 40 <= 120: go
    count(1, 1, 10)
      too weak?  10 + 80 = 90 < 100: yes -> return 0      (the whole 10-branch at once)
  i=1 (30): weakest finish 30 + 40 = 70 <= 120: go
    count(2, 1, 30)
      too weak?  30 + 80 = 110 >= 100: no
      i=2 (40): 30 + 40 = 70 <= 120: go -> count(3, 0, 70): 70 not in window: 0
      i=3 (50): 30 + 50 = 80: go        -> count(4, 0, 80): 0
      i=4 (80): 30 + 80 = 110: go       -> count(5, 0, 110): in window: 1
  i=2 (40): weakest finish 40 + 50 = 90 <= 120: go
    count(3, 1, 40)
      too weak?  40 + 80 = 120 >= 100: no
      i=3 (50): 90: go -> count(4, 0, 90): 0
      i=4 (80): 120: go -> count(5, 0, 120): 1
  i=3 (50): weakest finish 50 + 80 = 130 > 120: break    (50 + 80 is the only pair left)
returns 0 + 1 + 1 = 2
```

Now the frames step by step:

1. The first call needs 2 players. The strongest finish is `50 + 80 = 130`, at least 100, so the call is not hopeless.
2. Picking `10`: the next call needs 1 more, and the strongest player left is 80. `10 + 80 = 90 < 100`: **too weak**, and the call returns 0 without trying a single partner.
3. Picking `30`: the strongest finish `30 + 80 = 110` is fine. The call tries 40, 50 and 80 as partners. Only `110` lands in the window: 1.
4. Picking `40`: strongest finish `120`, fine. Partners 50 and 80: only `120` lands: 1.
5. Back in the first call, `i = 3`: the weakest pair from here is `50 + 80 = 130 > 120`: **too strong**, break. The loop would also stop at `i = 3` anyway (`n − need = 3`), but on a longer list this break would skip every later player at once.
6. The total is 2.

The search made **9 calls**; the plain search makes 15 (the root, 4 first picks, 10 full pairs).

> **Note:** "Too weak" returns from the whole call, but "too strong" only breaks the loop of the current call. Both stop **everything that is left to try here**, but for different reasons: the strongest finish does not depend on `i`, while the weakest finish grows with `i`. If you mix them up, you either cut too much (losing teams) or too little (losing time).

For the second sample, `50 60 70 80 90 100` with `k = 3` and window `[150, 210]`, the "too weak" check never fires (the weakest team, 180, is already above 150). The "too strong" check does the work: after picking `50` and `70`, the weakest third player from position 3 is 80, giving 200, fine; from position 5, the player 100 gives 220 > 210, so that loop breaks. After picking `60` and `80`, even `90` gives 230: break at once. Counting by hand: `50 60 70`, `50 60 80`, `50 60 90`, `50 60 100`, `50 70 80`, `50 70 90`, `60 70 80` have totals from 180 to 210. That is 7.

A good way to trust the checks is to think of every call as a **range**. A call with `need` players still to pick, from position `start`, can end with any total between its weakest finish, `total + pre[start + need] − pre[start]`, and its strongest finish, `total + pre[n] − pre[n − need]`. Not every number in between is reachable, but nothing outside it is. The window `[L, R]` is another range. If the two ranges do not touch, the call cannot contribute, and we may stop. Check 2 is "the call's range ends before `L`"; check 3, done per `i`, is "the range of the branch that starts with `a[i]` begins after `R`". Both are safe because they only use the two ends of a range that is guaranteed to contain every real finish.

Two small tests show the checks at their borders. With `2 4 6 8 10`, `k = 2` and window `[18, 30]`, only `8 + 10 = 18` fits. The first call's strongest finish is 18, so it is not too weak; picking 2, 4 or 6 first gives strongest finishes 12, 14 and 16, each too weak at once; picking 8 leaves only 10, and `18` counts. Every branch except one dies after one check. With `1 2 3 4 5 6`, `k = 3` and window `[6, 6]`, only `1 2 3` fits. Picking 1 then 2, the weakest finish is 3, total 6: fine; then 3 is taken and counts. Picking 1 then 3, the weakest finish is `1 + 3 + 4 = 8 > 6`: break, and the rest of that loop is skipped. At the top, picking 2 first, the weakest finish is `2 + 3 + 4 = 9 > 6`: the top loop breaks right there.

How much do the checks save on big tests? Here are the call counts on some of ours:

```text
test                                          answer     calls (pruned)    calls (plain)
sample 1                                           2            9                 15
40 players of skill 1, k = 8, window [1, 7]        0            1        about 9.6 * 10^7
n = 40, k = 8, our heaviest boundary test     254384      294,037        about 9.6 * 10^7
```

On the heaviest test the pruned search spends almost every call on a team that really counts, while the plain search builds about 300 teams for every one that fits.

How deep is the recursion? One frame per picked player plus the base: at most `k + 1 = 9` frames.

Now some wrong turns worth seeing.

**Wrong turn 1: no pruning.** The plain search is correct and simple, but it always builds `C(n, k)` teams. With `n = 40, k = 8` that is 77 million leaves. **Lesson: a search is only as fast as the branches it refuses to enter. Ask, at every call, "is there any way this can still work?"**

**Wrong turn 2: a bound in the wrong direction.** Someone writes one check:

```python
if total + pre[n] - pre[n - need] > high:
    return 0
```

It reads "if the strongest finish is too strong, stop". But the strongest finish being too strong says nothing about the weaker finishes, which might fit. In the first sample, after picking 30, the strongest finish is 110, fine; but after picking nothing, the strongest finish of the first call is 130, and this wrong check returns 0 for the whole problem. **Lesson: pair each bound with the side it can rule out. The strongest finish can prove "too weak" (below `L`); the weakest finish can prove "too strong" (above `R`). Never the other way round.**

**Wrong turn 3: off by one in the loop.**

```cpp
for (int i = start; i < n - need; i++)
```

With 0-based indices, the last player who can still start the rest of the team is `a[n − need]`: after him there are exactly `need − 1` players for the remaining picks. Writing `<` skips him, so every team that uses the strongest possible player at some level is lost. In the first sample the pair `30 + 80` needs `i = 4 = n − 1` in the second level, and it disappears. **Lesson: check a loop bound on the smallest case. With `need = 1`, the loop must reach the last index, `n − 1`.**

**Wrong turn 4: forget to sort.** The two bounds assume that "the next `need` players" are the weakest ones left and "the last `need`" are the strongest. Without sorting, those are just some players, and the checks cut branches that still hold good teams; the `break` is wrong too, because a later player can be weaker. **Lesson: every prune here leans on the sorted order. Sort first, and say in a comment which check needs it.**

**Wrong turn 5: `continue` instead of `break`.** Writing `continue` in the too-strong check is still correct, but it keeps testing players that are only stronger. That costs time, not answers. **Lesson: when a list is sorted and a condition only gets worse as you move right, the right word is `break`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we **sort** the skills and build `pre` with `pre[0] = 0`? Yes.
- Do we read `L` and `R` before the skills, in that order, as the input gives them? Yes.
- Is the base case `need == 0`, checking `low <= total <= high`? Yes.
- Is "too weak" a `return 0` before the loop, using `pre[n] − pre[n − need]`? Yes.
- Does the loop run `i = start … n − need`, inclusive? Yes.
- Is "too strong" a `break`, using `pre[i + need] − pre[i]`? Yes.
- Do we recurse with `i + 1`, `need − 1` and `total + a[i]`? Yes.
- Is the count a 64-bit number? Yes, out of habit; here it is at most 300000.
- Do we test the three borders by hand: a team whose total is exactly `L`, one exactly `R`, and a team that must use the very last player? Yes: each of them catches one of the wrong turns above.

A few language notes. In C++, `a` and `pre` are `vector<long long>` passed by `const` reference, so nothing is copied per call. In Java, `long[]` arrays and `Arrays.sort`; note that `Arrays.sort` on a primitive array is fine here (40 numbers). In C, `a` and `pre` are global arrays and the function takes only the changing values, which keeps the calls short; `qsort` sorts with a small comparison function. In JavaScript, totals stay far below `2^53`, so normal numbers are exact; remember `sort((x, y) => x - y)`, because the default sort compares numbers as text. In Python, `sorted` and a list for `pre` are all we need.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the call that is too weak, the full teams checked against the window, and the break when even the weakest finish is too strong.

[[visual:skill-window-dry-run]]

### What is the time complexity?

Each call does `O(1)` work for its checks plus one step per loop iteration, and every loop iteration either breaks or makes a call. So the total work is proportional to the number of calls, which the tests keep at most 300000. In the worst case over all inputs, when most teams fit the window, the number of calls is about the number of partial teams, `O(C(n, k) · k)`, the same as the plain search: pruning cannot beat an answer that is itself huge. The sort costs `O(n log n)` and the prefix sums `O(n)`.

### What is the space complexity?

The prefix sums take `O(n)`, and the stack is at most `k + 1` frames: `O(n + k)`.

### Interesting observations

- The three checks are the same idea as the break in the "reach the target" combination sums, made two-sided: a lower bound and an upper bound on what a branch can still reach.
- Prefix sums turn each bound into one subtraction. Without them, each check would cost `O(k)`, which is still fine for `k ≤ 8`, but the habit pays off on bigger problems.
- The "too weak" bound is the same for every `i` in a call, which is why it sits before the loop. The "too strong" bound grows with `i`, which is why it sits inside and breaks.
- When a whole call is **inside** the window (its weakest finish is at least `L` and its strongest at most `R`), every way to finish counts, and the answer for the call is simply `C(n − start, need)`. Adding that as a fourth rule makes even very wide windows instant.
- If the team size were free (any size), this would become the subset-sum counting of the previous chapter, where meet in the middle helps for `n = 40`.
- The checks never look at **which** players were picked, only at `total`, `start` and `need`. So two partial teams with the same three values have the same count below them. That is the door to counting with a table instead of a search, which you will learn later; here the search is enough because the promise keeps it small.

### Common mistakes

- No pruning, so all `C(n, k)` teams are built.
- Using the strongest finish to test "too strong" or the weakest to test "too weak".
- `i < n − need` instead of `i <= n − need`.
- Forgetting to sort, or sorting a copy and searching the original.
- `continue` instead of `break` in the too-strong check (slow, not wrong).
- `pre` with an off-by-one: `pre[i]` must be the sum of the first `i` skills, so `pre` has `n + 1` entries.
- Counting a team only when `total == L` or `total == R`, or excluding the ends of the window.

### Edge cases our tests check

One player on the window or outside it; the only team of two; `k = n = 8` with skills `10^6` and `R = 8 · 10^6`; `k = 1` where every player fits; 40 equal players where no team fits; all-equal skills where every team fits (`C(6, 2) = 15`); a window holding every team; only the strongest team fits (it uses the last player, the off-by-one trap); only the weakest team fits; unsorted input with an exact total; `k = n`; every team too weak; repeated skills with a narrow window; `C(16, 8) = 12870` teams all fitting; and big tests with `n = 40`, `k = 8`, where building every team takes about 10 seconds in Python.

### Interview follow-ups

- "Print the teams instead of counting." Keep a `cur` list with push and pop; the same checks apply. The output size then decides the time.
- "Find the team whose total is closest to a target `T`." Search with the window `[T − best, T + best]`, shrinking `best` whenever you find a closer team.
- "Any team size from 1 to `k`." Count at every call where `need` could stop, or run the search once for each size.
- "`n = 100`, `k = 3`." Sort, fix the first two players, and find the range of valid third players with binary search: `O(n² log n)`.
- "Add the rule that two named players cannot both be picked." Carry a flag in the state, or count with and without one of them.
- "Skills can be negative (some players are a burden)." Sorting still gives the weakest and strongest finishes, so both checks stay valid; only the base values change. What breaks is any shortcut that assumes totals only grow.
- "Answer many windows `[L, R]` for the same players." Count the teams with total at most `R` and subtract those with total at most `L − 1`; each is a one-sided search with only the too-strong check.

**Reflection links a new idea to an old one: in the coin and order problems we stopped when the running total passed the target; here we stop when even the best possible finish misses the window, on either side; a good bound is just an honest answer to "what is the most and the least this branch can still become?".**
