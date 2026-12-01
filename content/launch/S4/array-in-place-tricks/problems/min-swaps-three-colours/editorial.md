## Problem

**A shelf holds `n` jars in a row, and every jar holds kind 1, 2 or 3. 1 swap exchanges any 2 jars. Print the fewest swaps that put all the 1s first, then all the 2s, then all the 3s.**

```
Input:
8
1 2 2 3 1 3 1 1

Output:
4
```

There are 4 jars of kind 1, 2 of kind 2 and 2 of kind 3, so in the sorted shelf positions 1 to 4 hold the 1s, positions 5 to 6 the 2s and positions 7 to 8 the 3s. Swap positions 2 and 5, then positions 4 and 7: each of these swaps sends 2 jars home. The jars at positions 3, 6 and 8 then go round in a loop of 3, which costs 2 more swaps. In all 4 swaps.

## Understand The Problem

This problem looks like the three-colour sort from the lesson, and that is exactly the trap. The lesson's one-pass partition **sorts** a shelf of 3 kinds. Here we must sort it with the **fewest swaps**, and the partition does not care how many swaps it makes. So let's understand what a swap can do before we think of any loop.

First, where must every jar end up? The number of jars of each kind does not change. Let `cnt1`, `cnt2`, `cnt3` be those numbers. Then in the sorted shelf:

- positions `1 .. cnt1` hold kind 1. Call this the **zone of 1**.
- positions `cnt1 + 1 .. cnt1 + cnt2` hold kind 2, the **zone of 2**.
- the last `cnt3` positions hold kind 3, the **zone of 3**.

So we do not need to sort anything to know the target. Counting is enough.

Second, a big difference from sorting a permutation. Jars of the same kind are **interchangeable**. A laddoo jar does not care which laddoo place it gets, as long as it is inside the zone of 1. So a jar is "home" as soon as it stands anywhere inside the zone of its kind. And a jar that is already home **never has to move**.

Third, the swap itself. A swap takes any 2 jars, near or far. How many jars can 1 swap send home? At most 2, the 2 it moves. It sends 2 home only when each jar goes into the other's zone: for example a kind-2 jar standing in the zone of 1 and a kind-1 jar standing in the zone of 2. We will call such a pair a **trade**.

Here is Sample 1 with every jar labelled by its kind and its zone:

| position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| kind | 1 | 2 | 2 | 3 | 1 | 3 | 1 | 1 |
| zone | 1 | 1 | 1 | 1 | 2 | 2 | 3 | 3 |
| home? | yes | no | no | no | no | no | no | no |

7 jars are misplaced. Only position 1 is home.

> **Note:** In an interview, ask early "do equal elements count as the same?". Here they do, and that changes everything: there is no single correct place for each jar, only a correct zone. With distinct values (a permutation) the answer is `n - cycles`; with only 3 values we will count small loops in a table instead.

The shape of the solution, before we know it:

```
read n and a[1..n] -> count the kinds -> describe every jar by (kind, zone) -> 1 number from a few counts
```

### Questions about the input

- How many jars? **From 1 to 4 · 10^5.**
- Which values appear? **Only 1, 2 and 3.** Any of them may be missing; then its zone is empty.
- Can all jars be of 1 kind? **Yes,** and then the answer is 0.

### Questions about the output

- What is printed? **1 integer**, the fewest swaps.
- How big can it be? A useful swap sends at least 1 jar home, so the answer is at most the number of misplaced jars, below `n`. In fact the worst case is `2n / 3`, about 266666 for our largest shelves. It fits in an `int`.
- Is 0 possible? **Yes,** when the shelf is already sorted.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few shelves by hand.

**Example 1:** Sample 1, `1 2 2 3 1 3 1 1` → `4`.

**Why this example?** It has both kinds of fixes. 2 trades (1 swap sends 2 jars home) and 1 loop of 3 jars that no trade can fix. Any formula that only knows 1 of the 2 kinds fails here.

**Example 2:** `2 2 3 3 1 1` → `4`.

**Why this example?** Every jar is misplaced, but not 1 trade exists: the zone of 1 holds only 2s, while the zone of 2 holds no 1s. It is made only of 3-way loops. The idea "every swap fixes 2 jars, so the answer is misplaced / 2" says 3 here, and the truth is 4.

**Example 3:** `1 1 3 3 3` → `0`.

**Why this example?** Kind 2 is missing, so the zone of 2 is empty and the zone of 3 starts right after the 1s. The shelf is already sorted. A method that assumes all 3 kinds are present can break on an empty zone.

**Example 4:** `3 3 2 2 1 1` → `2`.

**Why this example?** The reversed shelf looks badly messed up, but it is only trades: the 3s in the zone of 1 trade with the 1s in the zone of 3. The 2s are already home in the middle. It needs 2 swaps, while 4 jars are misplaced.

Let's start from position 1 and solve Example 1 by hand. We write each misplaced jar as **"kind in zone"**:

- Position 2: a 2 in zone 1. Position 3: a 2 in zone 1.
- Position 4: a 3 in zone 1.
- Position 5: a 1 in zone 2. Position 6: a 3 in zone 2.
- Positions 7 and 8: a 1 in zone 3, twice.

Now look for trades. "A 2 in zone 1" and "a 1 in zone 2" trade: swap positions 2 and 5. "A 3 in zone 1" and "a 1 in zone 3" trade: swap positions 4 and 7. After these 2 swaps the shelf is `1 1 2 1 2 3 3 1`, and 3 jars are still misplaced: a 2 in zone 1 (position 3), a 3 in zone 2 (position 6), a 1 in zone 3 (position 8).

No trade is left among these 3: the 2 in zone 1 would need a 1 in zone 2, and there is none. They form a **loop**: the 2 wants zone 2, where the 3 stands; the 3 wants zone 3, where the 1 stands; the 1 wants zone 1, where the 2 stands. Swap positions 3 and 8: the 1 goes home to zone 1, and the 2 lands in zone 3. Now "a 2 in zone 3" and "a 3 in zone 2" form a trade: swap positions 6 and 8. Both go home. That loop cost 2 swaps for 3 jars.

In all: 2 trades + 2 swaps for the loop = 4. The sorted shelf is `1 1 1 1 2 2 3 3`.

Observations:

- **Only (kind, zone) matters.** 2 jars with the same kind in the same zone behave exactly the same. So the whole shelf can be summed up in a 3 × 3 table: `c[x][y]` = the number of jars of kind `x` standing in zone `y`. The diagonal `c[x][x]` holds the jars already home.
- **A trade fixes 2 jars with 1 swap.** It needs a kind-`x` jar in zone `y` and a kind-`y` jar in zone `x`. The number of trades between kinds `x` and `y` is at most `min(c[x][y], c[y][x])`.
- **No swap fixes more than 2 jars.** It moves only 2 jars.
- **What no trade can fix is a loop of 3.** A loop of 3 jars needs 2 swaps: the first sends 1 jar home and turns the other 2 into a trade, the second is that trade.

**A wrong turn first.** "Every swap fixes 2 jars, so the answer is the number of misplaced jars divided by 2." On Example 2, 6 jars are misplaced, which gives 3. **But this gives the wrong answer!** The answer is 4. A swap fixes 2 jars only when it is a trade. Example 2 has no trades at all; each of its 2 loops of 3 needs 2 swaps, and 3 jars per 2 swaps is less than 2 jars per 1 swap. **Lesson: check when the best case of a step is really possible. Here the "2 jars per 1 swap" step needs a partner that may not exist.**

**A second wrong turn.** "Every misplaced jar needs 1 swap." On Example 1 that gives 7. **But this gives the wrong answer!** The answer is 4. It ignores that a trade sends 2 jars home with 1 swap. It is the opposite mistake to the first one: too pessimistic where the first was too optimistic.

**A third wrong turn, the tempting one.** "The lesson sorted 3 colours in 1 pass with the Dutch flag partition. Count its swaps." Let's run it on Example 1, counting only swaps of 2 different jars. It swaps positions 4 and 8 (a 3 to the back), then 2 and 4, 3 and 5, 6 and 7, and finally 4 and 6: 5 swaps. **But this gives the wrong answer!** The answer is 4. Look at the swap of positions 2 and 4: it moves a 2 to position 4, which is still in the zone of 1, so that 2 must move again later. The partition only cares that the shelf ends sorted; it never asks whether a swap sends both jars home. **Lesson: an algorithm that sorts is not an algorithm that sorts with the fewest moves. "Fewest" needs its own argument.**

### Brute force

The plain way does the swaps for real, but chooses them well. First, for every misplaced jar, look along the rest of the shelf for a trade partner and swap. When no trades are left, the remaining misplaced jars are in loops of 3: for each one, swap in any later jar of the kind its place needs.

```
want = the sorted shelf          // want[i]: the kind position i must hold
for i = 1 .. n:                   // pass 1: trades
    if a[i] != want[i]:
        find j > i with a[j] == want[i] and want[j] == a[i]
        if found: swap a[i], a[j]; swaps += 1
for i = 1 .. n:                   // pass 2: loops of 3
    if a[i] != want[i]:
        find j > i with a[j] == want[i] and a[j] != want[j]
        swap a[i], a[j]; swaps += 1
print swaps
```

Is it correct? Pass 1 makes every possible trade: if a trade partner for position `i` existed anywhere after `i`, the scan finds one, and a partner before `i` would already have taken `i` when it was scanned. In pass 2 every swap sends 1 jar home and turns the rest of its loop into a trade, which the next misplaced position picks up. We also checked it against a breadth-first search over every shelf of up to 8 jars: the counts always match.

How slow is it? Every misplaced jar can scan to the end of the shelf. On the shelf "all 2s, then all 3s, then all 1s" there is no trade at all, so in pass 1 every scan walks to the end: about `n^2 / 2` steps. With `n = 4 · 10^5` that is about `8 · 10^10` steps. The C++ version runs more than 12 seconds against a 1 second limit. As a checker for small shelves it is fine, and it needs the sorted copy `want`, O(n) extra memory.

Where is the waste? The scans look at single jars, but we showed that only the pair (kind, zone) matters. There are just 9 such pairs. We should count them, not search through them.

### Optimal

Fill the table `c[x][y]` in 1 pass, then compute the answer from 9 numbers.

**Step 1: the zones.** Count the kinds: `cnt1`, `cnt2`. Position `i` (0-based) is in zone 1 if `i < cnt1`, in zone 2 if `i < cnt1 + cnt2`, and in zone 3 otherwise.

**Step 2: the table.** For each position `i`, add 1 to `c[kind][zone]`.

**Step 3: the trades.** For each pair of kinds `(x, y)`, the trades are `t = min(c[x][y], c[y][x])`. Each costs 1 swap. After them, `c[x][y] + c[y][x] - 2t` jars of this pair are still misplaced.

**Step 4: the loops.** Add up the jars left over from step 3. Call it `left`. They form loops of 3, each costing 2 swaps, so add `2 · left / 3`.

```
answer = min(c[1][2], c[2][1]) + min(c[1][3], c[3][1]) + min(c[2][3], c[3][2]) + 2 * left / 3
```

Here is the table for Example 1 (rows are kinds, columns are zones):

| kind \ zone | 1 | 2 | 3 |
|---|---|---|---|
| 1 | 1 | 1 | 2 |
| 2 | 2 | 0 | 0 |
| 3 | 1 | 1 | 0 |

- Kinds 1 and 2: `min(c[1][2], c[2][1]) = min(1, 2) = 1` trade. Left over: `1 + 2 - 2 = 1` jar.
- Kinds 1 and 3: `min(c[1][3], c[3][1]) = min(2, 1) = 1` trade. Left over: `2 + 1 - 2 = 1` jar.
- Kinds 2 and 3: `min(c[2][3], c[3][2]) = min(0, 1) = 0` trades. Left over: `0 + 1 = 1` jar.
- `left = 3`, so 1 loop: 2 swaps.

The answer is `1 + 1 + 0 + 2 = 4`. It matches the hand run.

For Example 2, `2 2 3 3 1 1`: the zones are positions 1-2, 3-4 and 5-6. The table has `c[2][1] = 2`, `c[3][2] = 2`, `c[1][3] = 2`, and 0 everywhere else. Every `min` is 0, `left = 6`, and the answer is `2 · 6 / 3 = 4`.

**Why is this the minimum?** 3 short facts.

1. **Jars at home never need to move.** Moving one only creates work.
2. **Each misplaced jar is an arrow** from the zone it stands in to the zone of its kind. A zone of size `s` holds exactly `s` jars, and exactly `s` jars of its kind exist, so the number of arrows leaving each zone equals the number entering it. Arrows like this always split into closed loops, and with 3 zones every loop has 2 or 3 arrows (a longer loop would visit a zone twice and could be cut into shorter ones).
3. **A loop of `L` jars needs `L - 1` swaps,** just like a cycle of a permutation: no swap sends more than 2 jars home, and only the last swap of a loop can send 2. So the total is `misplaced - (number of loops)`, and we want **as many loops as possible**. A 2-loop uses 2 jars and a 3-loop uses 3, so we want as many 2-loops as possible. That is `min(c[x][y], c[y][x])` for each pair of kinds, and taking all of them is always allowed.

And what is left really forms 3-loops? After the trades, between any 2 kinds only 1 direction is left. Because arrows in and out of each zone balance, the leftovers must chain as "1 in zone 2, 2 in zone 3, 3 in zone 1" or the reverse, in equal numbers. So `left` is a multiple of 3, and `left / 3` loops cost 2 swaps each. The breadth-first search over all small shelves agrees with this formula on every shelf.

> **Note:** The extra memory is 9 counters (and 2 zone borders), O(1), and the input is not even changed. That is the in-place point of this chapter: once you see that only (kind, zone) matters, the whole shelf compresses into a fixed-size table. A solution that builds the sorted copy `want` and compares it with `a` uses O(n) extra memory; it passes all the tests here too, as long as it counts with the table and not with scans.

**C++.**

```cpp
int c[3][3] = {};
for (int i = 0; i < n; i++) {
    int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
    c[a[i] - 1][zone]++;
}
int swaps = 0, left = 0;
for (int x = 0; x < 3; x++)
    for (int y = x + 1; y < 3; y++) {
        int two = min(c[x][y], c[y][x]);
        swaps += two;
        left += c[x][y] + c[y][x] - 2 * two;
    }
swaps += 2 * (left / 3);
```

The table is 0-based: kind `k` is row `k - 1` and zone `z` is column `z - 1`. `end1` is the count of 1s and `end2` the count of 1s and 2s together, found in a first counting loop. `int c[3][3] = {}` starts with all 9 cells at 0.

**Java.**

```java
int[][] c = new int[3][3];
for (int i = 0; i < n; i++) {
    int zone = i < end1 ? 0 : (i < end2 ? 1 : 2);
    c[a[i] - 1][zone]++;
}
int swaps = 0, left = 0;
for (int x = 0; x < 3; x++)
    for (int y = x + 1; y < 3; y++) {
        int two = Math.min(c[x][y], c[y][x]);
        swaps += two;
        left += c[x][y] + c[y][x] - 2 * two;
    }
swaps += 2 * (left / 3);
```

`new int[3][3]` starts filled with 0. All values stay below 4 · 10^5, so `int` is enough everywhere.

**Complexity boxes.** The brute force is O(n^2). Sorting a copy with a library sort costs O(n log n) and still does not count swaps. Counting the table is O(n), with 9 counters. We cannot do better than O(n), because every jar must be read.

## Writing The Solution

Sanity checks before coding:

- Are the zones found from the counts, before the table is filled?
- Does an empty zone (a missing kind) work? With `cnt2 = 0`, `end1 == end2`, and no position falls in zone 2. That is fine.
- Are the trades counted with `min`, once per pair of kinds `(x, y)` with `x < y`?
- Is `left` added up over all 3 pairs before dividing by 3?
- Is the loop cost `2 * (left / 3)`, not `left / 2` or `left`?
- Is the input read fast? 4 · 10^5 numbers is a lot for slow readers.

2 good hand tests: `2 3 1` must give 2 (a pure loop of 3), and `2 1` must give 1 (a pure trade).

[[code-tabs]]

All 5 versions first count the kinds, then fill the table in a second pass, then do the 3 `min`s. The C version reads and counts in the same loop. The JavaScript version uses a small array of arrays for the table. None of them changes `a`; the counts are the only extra memory.

## Testing / Reflection

Let's watch the table fill up on Sample 1, then the 3 pairs of kinds, then the loops.

[[visual:sweet-jars-dry-run]]

The 8 jars fill the table one cell at a time. Then kinds 1 and 2 give 1 trade, kinds 1 and 3 give 1 trade, and kinds 2 and 3 give none. 3 jars are left over: 1 loop, 2 swaps. The answer is 4.

**Time complexity:** O(n): 1 pass to count the kinds, 1 pass to fill the table, then constant work for the 9 cells. For `n = 4 · 10^5` that is under `10^6` simple steps, against about `8 · 10^10` for the scanning brute force.

**Space complexity:** O(1) extra: 9 counters and 2 zone borders, besides the array of jars.

Interesting observations:

- **Equal elements change the problem.** With a permutation every element has 1 home and the answer is `n - cycles`. With only 3 values, there is freedom in where each jar goes, and the best choice is to make as many 2-loops as possible.
- **A 3 × 3 table holds everything.** The order of the jars inside a zone never matters; only how many of each kind stand in each zone.
- **2-loops cost 1 swap per 2 jars, 3-loops cost 2 swaps per 3 jars.** So with `M` misplaced jars the answer is between `M / 2` and `2M / 3`.
- **The leftovers always come in balanced loops.** After the trades, the counts `c[1][2]`, `c[2][3]`, `c[3][1]` (or the reverse direction) are equal. That is why `left` is always a multiple of 3.
- **Sorting and sorting with the fewest moves are different jobs.** The one-pass partition is the best tool for the first and a wrong answer for the second.

How we tested it:

- The brute force, trades first and then loops, checked every small test, and a breadth-first search over all shelves of up to 8 jars confirmed both it and the formula.
- Shelves made only of 3-way loops (2s, then 3s, then 1s, and the reverse) catch halving the misplaced count.
- Reversed shelves and shelves with only 2 kinds are all trades; they catch charging 1 swap per misplaced jar.
- Random shelves catch counting the swaps of the Dutch flag partition, which is almost always more than the minimum.
- Shelves of 4 · 10^5 jars made only of 3-way loops make every scan of the brute force walk to the end, which catches the O(n^2) idea.
- Shelves with a missing kind, 1 kind only, and 1 jar check the empty zones.

Common mistakes:

- Printing misplaced / 2, which forgets the loops of 3.
- Printing the number of misplaced jars, which forgets the trades.
- Counting the swaps of the three-colour partition.
- Counting trades with `c[x][y]` alone instead of `min(c[x][y], c[y][x])`.
- Charging `left / 2` or `left` for the leftovers instead of `2 · left / 3`.
- Getting a zone border off by 1, so the last jar of a zone is counted in the next one.

Related problems in this chapter: `three-colour-flags` (the one-pass partition that sorts 3 kinds), `min-swaps-permutation-sort` (the fewest swaps when every value is different, `n - cycles`) and `cyclic-sort-roll-calls` (putting each value at its own index by swaps).

Interview follow-ups:

- **What if there are `k` kinds instead of 3?** The table is `k × k`, and the arrows between zones still split into loops, but now loops can have any length up to `k`. Take all 2-loops first, as here. For longer loops there is no simple formula any more, and no fast method is known for large `k`; for small `k` a search over the table works.
- **What if only neighbouring jars may be swapped?** Then count inversions: for each jar, the jars of a smaller kind to its right. With 3 kinds this is O(n) with 3 running counters, and the count needs 64 bits.
- **What if the interviewer wants the swaps themselves?** Collect the positions of each (kind, zone) group in 6 lists (the 6 cells off the diagonal). Pair up the trades from the lists, then resolve each loop of 3 with 2 swaps. O(n).
- **What if the order inside the shelf is 3, 1, 2 instead of 1, 2, 3?** Only the zone borders change. Compute the zones in the asked order; the table and the formula stay the same.
- **Where is the O(1) space here?** The table has a fixed size, whatever `n` is. Say it like this in an interview: "I compress the array into 9 counts, so the extra space is constant, and I do not modify the input."

**Revision card:** zones from the counts; table `c[x][y]` = kind `x` in zone `y`; answer = the 3 `min(c[x][y], c[y][x])` + `2 · left / 3`; O(n) time, 9 counters; the Dutch flag sorts, but not with the fewest swaps.

**When equal elements can go to any place in their zone, describe each one by (kind, zone): count the trades first, and pay 2 swaps for every loop of 3 that is left.**
