## Problem

**For each round you get `n` and `k` with `1 ≤ k < n`. Print any order of the tiles `1..n`, each tile exactly once, such that the `n - 1` hop lengths `|p[i] - p[i + 1]|` take exactly `k` different values.**

```
Input:
2
5 2
4 3

Output:
1 3 2 4 5
1 4 2 3
```

In round 1 the hops of `1 3 2 4 5` are `2, 1, 2, 1`: the values 1 and 2, so 2 different values. In round 2 the hops of `1 4 2 3` are `3, 2, 1`: 3 different values. Many other orders are just as good, and the judge accepts any of them.

## Understand The Problem

This is a **construction** problem. Nobody asks us to count the good orders or to find the best one. We must **build one** good order and print it. A checker reads our order and tests it, so the exact numbers we print are our choice.

Let's name the pieces.

- **The order:** `p[1], p[2], ..., p[n]`, a permutation of `1..n`. Every tile appears once, no tile is skipped, no tile is repeated.
- **A hop:** the length `|p[i] - p[i + 1]|` between 2 neighbours of the order. There are `n - 1` hops.
- **The kinds of hops:** the set of different hop lengths. The order `1 3 2 4 5` has 4 hops but only 2 kinds, `{1, 2}`.

What values can a hop length take? 2 different tiles from `1..n` are at least 1 apart and at most `n - 1` apart (tiles 1 and `n`). So every hop length is in `1..n - 1`, and the number of kinds is between 1 and `n - 1`. The input promises `1 ≤ k ≤ n - 1`, so at least the count is never out of range. We will see that every such `k` really can be reached, so there is no "impossible" case and no -1.

> **Note:** The most common worry in construction problems is "my output is different from the sample output, so it must be wrong". It is not. Read the statement rule: any good order is accepted. In round 2 the order `4 1 3 2` (hops 3, 2, 1) is as correct as the sample's `1 4 2 3`. **Your job is to satisfy the property, not to copy the sample.**

The shape of the solution:

```
read t -> for each round read n, k -> build an order of 1..n -> print it on 1 line
```

### Questions about the input

- How many rounds? **From 1 to 10^4.**
- How many tiles? **From 2 to 10^5 in a round,** and **at most 10^5 tiles in all the rounds together.** So the total work and the total output are bounded.
- What is `k`? **From 1 to `n - 1`.** `k = 1` and `k = n - 1` are both allowed, and they are the 2 extreme cases.

### Questions about the output

- What exactly do we print? **1 line per round, `n` numbers, a permutation of `1..n`.**
- Can the answer be -1? **No.** Every allowed `k` has a good order. A -1 is always rejected.
- Is the answer unique? **Almost never.** Reversing a good order gives a good order (the hops are the same, read backwards), and so does replacing every tile `x` by `n + 1 - x` (every hop keeps its length). The checker accepts all of them.
- How big is the output? At most 10^5 numbers of up to 6 digits, under 600 KB. Build it in 1 string and print once.

## Coming Up With The Solution

Let's solve tiny rounds by hand, because construction problems are cracked by spotting a pattern on small cases.

**`n = 2`.** The only orders are `1 2` and `2 1`, with 1 hop of length 1. So `k = 1`, the only allowed value.

**`n = 3`.** There are 6 orders:

| order | hops | kinds |
|---|---|---|
| 1 2 3 | 1, 1 | 1 |
| 1 3 2 | 2, 1 | 2 |
| 2 1 3 | 1, 2 | 2 |
| 2 3 1 | 1, 2 | 2 |
| 3 1 2 | 2, 1 | 2 |
| 3 2 1 | 1, 1 | 1 |

For `k = 1` walk in order. For `k = 2` we need the hop 2, and the only hop of length 2 is between tiles 1 and 3. So 1 and 3 must be neighbours, and tile 2 sits at an end.

**`n = 4`.** `k = 1`: `1 2 3 4`. `k = 3`: every hop must be different, so the hops are exactly 3, 2, 1 in some order. The hop 3 only exists between tiles 1 and 4, so they are neighbours. Try `1 4`, then a hop of 2 from 4 leads to 2, then a hop of 1 from 2 leads to 3: `1 4 2 3`. `k = 2`: take the 3-tile answer `1 3 2` and add tile 4 at the end: `1 3 2 4`, hops 2, 1, 2, so 2 kinds.

**Example 1:** `n = 5, k = 2` → `1 3 2 4 5`.

**Why this example?** It shows the 2 parts of the idea: a short zig-zag `1 3 2` that makes the hops 2 and 1, and then a plain walk `4 5` that only repeats the hop 1. The hop from 2 to 4 is 2, which is also already used.

**Example 2:** `n = 6, k = 5` → `1 6 2 5 3 4`.

**Why this example?** `k = n - 1` is the hardest case: all 5 hops must be different, so they are exactly `5, 4, 3, 2, 1`. The order jumps from one end of the row to the other, closing in on the middle. Here the zig-zag uses every tile, and nothing is left for the plain walk.

**Example 3:** `n = 6, k = 1` → `1 2 3 4 5 6`.

**Why this example?** `k = 1` is the other extreme. Only 1 hop length is allowed. The hop 1 is the natural choice: walk the row. (Could the 1 kind be a different length, like 2? For `n = 6` no: from tile 1 a hop of 2 goes to 3, then 5, and tiles 2, 4, 6 are never reached without a different hop. The hop 1 always works.)

**Example 4:** `n = 7, k = 4` → `1 5 2 4 3 6 7`.

**Why this example?** Here the zig-zag `1 5 2 4 3` ends in the middle, at tile 3, and the jump from there to tile 6 has length 3, not 1. We must check that this "junction" hop does not create a new length. It does not: 3 is one of the zig-zag hops `4, 3, 2, 1`.

Observations from the hand runs:

- **A hop of length `d` needs 2 tiles `d` apart.** The longest hop, `n - 1`, exists only between tiles 1 and `n`.
- **Walking the row in order gives only the hop 1.** So extra tiles can be added at the end without new kinds, as long as each new hop is a length we already have.
- **Jumping from one end to the other and closing in gives every length once.** On the tiles `1..m` the order `1, m, 2, m - 1, 3, ...` has the hops `m - 1, m - 2, ..., 1`.
- **So: use the zig-zag on exactly `k + 1` tiles** to make the `k` lengths `k, k - 1, ..., 1`, then walk the remaining tiles in order.

**A wrong turn first.** A natural first idea is to make the hops `1, 2, 3, ..., k` directly by going right each time: `1, 2, 4, 7, 11, ...`, adding 1, then 2, then 3. It makes `k` different hops, but the tiles run away fast: after `k` hops we stand on tile `1 + k(k + 1)/2`. For `n = 6, k = 5` that is tile 16, and the row ends at 6. **But this gives the wrong answer!** Even when it fits, the tiles we skipped still need to be visited, and visiting them makes new hops. **Lesson: when you need many different lengths in a small space, go back and forth instead of always forward. The zig-zag reuses the same short row.**

**A second wrong turn.** After the zig-zag, someone visits the leftover tiles from the far end: `n, n - 1, ..., k + 2`. For `n = 8, k = 2` the zig-zag is `1 3 2`, then `8 7 6 5 4`. The hops are `2, 1, 6, 1, 1, 1, 1`: the jump from 2 to 8 is a new length 6, and we get 3 kinds. **But this gives the wrong answer!** **Lesson: the junction between 2 parts of a construction is where it breaks. Always check the hop where one part ends and the next begins.**

### Brute force

The simplest correct program tries orders one by one: generate the permutations of `1..n`, compute the `n - 1` hops of each, count the kinds with a set, and stop at the first order with exactly `k` kinds.

```
for each permutation p of 1..n:
    kinds = size of { |p[i] - p[i+1]| : i = 1..n-1 }
    if kinds == k: print p, stop
```

It is clearly correct: it looks at every possible order, and we know a good one exists. But there are `n!` permutations. For `n = 10` that is 3,628,800 orders, each with 9 hops to check, already slow in Python. For `n = 12` it is about `4.8 · 10^8` orders. For `n = 10^5` the number has more than 450,000 digits. The brute force is only good as a helper: it checks our construction on every round with `n ≤ 8` and finds the order that comes first in sorted order.

Where is the waste? The brute force searches, while the problem only asks us to build. We already know from the small cases what a good order looks like, so we can write it down directly.

### Optimal

**The construction.** For a round `(n, k)`:

1. **Zig-zag over the tiles `1..k + 1`:** take tiles alternately from the low end and the high end: `1, k + 1, 2, k, 3, k - 1, ...` until the 2 ends meet.
2. **Then the rest in order:** `k + 2, k + 3, ..., n`.

Written with 2 pointers, `lo = 1` and `hi = k + 1`:

```
lo = 1, hi = k + 1
while lo <= hi:
    append lo, lo += 1
    if lo <= hi: append hi, hi -= 1
for v = k + 2 .. n: append v
```

**Why it is a permutation.** The zig-zag takes every tile from `1` to `k + 1` exactly once: the 2 pointers move toward each other and stop when they cross, and each step takes the tile under one pointer. The second part takes every tile from `k + 2` to `n` once. The 2 ranges do not overlap and together cover `1..n`. Since `k ≤ n - 1`, we have `k + 1 ≤ n`, so the zig-zag never needs a tile beyond `n`.

**Why the zig-zag makes exactly the hops `k, k - 1, ..., 1`.** Look at the first few hops: from 1 to `k + 1` is `k`; from `k + 1` to 2 is `k - 1`; from 2 to `k` is `k - 2`; from `k` to 3 is `k - 3`. Each hop goes between the 2 pointers, and after each hop one pointer moves 1 step inward, so the distance between them drops by exactly 1. The zig-zag places `k + 1` tiles, so it makes `k` hops, and they are `k, k - 1, ..., 1`: **`k` different values, every length from 1 to `k`.**

**Why the rest adds no new kind.** The hops inside `k + 2, k + 3, ..., n` are all 1, and 1 is already in the set. There is 1 more hop to check: the junction, from the last zig-zag tile `m` to `k + 2`. The last zig-zag tile is where the pointers met, in the middle of `1..k + 1`. 2 facts bound it: `m ≤ k + 1`, so the junction hop `k + 2 - m` is at least 1; and for `k ≥ 2` the last tile is not tile 1 (tile 1 is placed first and tile `k + 1` second), so `m ≥ 2` and the junction hop is at most `k`. For `k = 1` the zig-zag is `1 2`, `m = 2`, and the junction hop to 3 is 1. **In every case the junction hop is a length between 1 and `k`, which the zig-zag already made.** So the kinds stay exactly `{1, 2, ..., k}`, which is `k` values.

**Where exactly does the zig-zag end?** It is worth knowing the exact tile, because the junction hop depends on it. When `k` is even, `k + 1` is odd, the low end places the last tile, and it is `m = k/2 + 1`; the junction hop is then `k + 2 - m = k/2 + 1`. When `k` is odd, the high end places the last tile, `m = (k + 3)/2`, and the junction hop is `(k + 1)/2`. For `k = 4` the zig-zag `1 5 2 4 3` ends at 3 and the junction hop to 6 is 3; for `k = 3` the zig-zag `1 4 2 3` ends at 3 and the hop to 5 is 2. Both formulas give a number from 1 to `k`, which is the same fact as above, now with the exact value.

**Why there is never a -1.** The construction works for every `1 ≤ k ≤ n - 1`. And `k` cannot be outside that range, because hop lengths are in `1..n - 1` and there is at least 1 hop. So every round in the input has an answer.

Let's run Example 4, `n = 7, k = 4`. The zig-zag is over `1..5`:

| step | lo | hi | placed | hop | kinds so far |
|---|---|---|---|---|---|
| 1 | 1 | 5 | 1 | - | {} |
| 2 | 2 | 5 | 5 | 4 | {4} |
| 3 | 2 | 4 | 2 | 3 | {3, 4} |
| 4 | 3 | 4 | 4 | 2 | {2, 3, 4} |
| 5 | 3 | 3 | 3 | 1 | {1, 2, 3, 4} |

Then the rest: tile 6 (hop `6 - 3 = 3`, already there) and tile 7 (hop 1, already there). The order is `1 5 2 4 3 6 7` with 4 kinds.

And Sample 1, round 1, `n = 5, k = 2`: the zig-zag over `1..3` is `1 3 2` with the hops 2 and 1; the rest is `4 5`, with the junction hop `4 - 2 = 2` and then 1. Output `1 3 2 4 5`, 2 kinds, exactly the sample.

**Other good constructions.** Because many orders work, there are other correct ideas, and it helps to know a couple:

- **Walk first, zig-zag last:** `1, 2, ..., n - k - 1`, and then the zig-zag over the top `k + 1` tiles, starting from the low end of that block: `n - k, n, n - k + 1, n - 1, ...`. The junction hop from `n - k - 1` to `n - k` is 1.
- **Mirror:** replace every tile `x` of our order by `n + 1 - x`. Every hop keeps its length, so the kinds do not change.

All of these pass the checker, and none of them is "the" answer. That is the point of a checker.

**How to write the checker.** Since many outputs are right, the judge cannot compare text. It must test the property, and the same test is how you check your own construction:

1. Read exactly `n` tokens for the round. Fewer is an error, and extra tokens after the last round are an error too.
2. Each token must be an integer from 1 to `n`.
3. Use a boolean array `seen[1..n]`: if a tile is seen twice, reject. With `n` tokens, all in range and none repeated, every tile appears exactly once.
4. Compute the `n - 1` hops and count the kinds, with another boolean array over `1..n - 1` (or a set). Reject unless the count is exactly `k`.

All of this is O(n) per round. A checker that trusts the output too much (for example, that does not test for repeated tiles) would accept a broken order like `1 3 2 3 4`, so every rule matters.

> **Note:** Our own checker is also a debugging tool. Write the construction, then run the checker on every round with `n ≤ 8` and every `k`. If it ever rejects, print the order and look at the junction: in this problem, that is where every bug we have seen lives.

**Complexity boxes.** The brute force is O(n! · n). Could sorting or a search help? There is nothing to sort and nothing to search: the construction is a formula. Each tile is placed once, in O(1), so a round costs O(n), and since the total of `n` is at most 10^5, all rounds together cost O(10^5). We cannot do better, because we must print `n` numbers.

## Writing The Solution

The code is short once the 2 parts and the junction are clear. Sanity checks first:

- Does the zig-zag run on `1..k + 1`, not `1..k` and not `1..n`?
- Do the 2 pointers stop exactly when they cross, so the middle tile is placed once?
- Does the second part start at `k + 2`, not at `k + 1`?
- Is the second part in increasing order, so the junction hop stays at most `k`?
- Is the line exactly `n` numbers long?
- Is the output built in 1 string and printed once?

**C++.**

```cpp
vector<int> p;
int lo = 1, hi = k + 1;
while (lo <= hi) {
    p.push_back(lo);
    lo++;
    if (lo <= hi) {
        p.push_back(hi);
        hi--;
    }
}
for (int v = k + 2; v <= n; v++) p.push_back(v);
```

`p` ends with exactly `n` entries: `k + 1` from the zig-zag and `n - k - 1` from the loop. The values fit in `int`, since they are at most 10^5.

**Java.**

```java
int[] p = new int[n];
int len = 0;
int lo = 1, hi = k + 1;
while (lo <= hi) {
    p[len++] = lo;
    lo++;
    if (lo <= hi) {
        p[len++] = hi;
        hi--;
    }
}
for (int v = k + 2; v <= n; v++) p[len++] = v;
```

In Java the array is sized `n` up front, and `len` counts how many tiles are placed. At the end `len` equals `n`; if it ever did not, the program would either leave zeros or throw an index error, which is a quick signal of an off-by-one.

**About the output.** Up to 10^5 numbers in all. C++ appends to a `string` and prints once; Java uses a `StringBuilder` and 1 `System.out.print`. Printing number by number with `endl` or `println` in a loop would flush every time and waste time.

**Test it with the checker.** A stress test for a construction looks a little different from the usual one. We cannot compare our output with the brute force's output, because the 2 programs may print different good orders. Instead, run our program on every round with `n ≤ 8` and every `k`, and feed each output to the checker. That covers all 28 rounds for those sizes and catches each of the bugs below at once. The brute force is still useful in another way: it confirms that an answer exists for every round, which is the claim "no -1" that the proof makes.

[[code-tabs]]

All 5 programs follow the same plan: read `t`, and for each round run the 2-pointer zig-zag over `1..k + 1`, append `k + 2..n`, and add the line to the output. The C version prints with `printf`, which is buffered and fast enough here. JavaScript joins each round's array with spaces.

## Testing / Reflection

Let's run the code on Sample 1. We watch the 2 pointers close in during the zig-zag, and then the leftover tiles follow in order.

[[visual:k-gaps-dry-run]]

Round 1 builds `1 3 2` and then adds 4 and 5. Round 2 is all zig-zag: `1 4 2 3`.

**Time complexity:** O(n) per round, because each tile is placed once with O(1) work. Over all rounds that is O(total of n), at most 10^5 steps, against `n!` orders for the brute force.

**Space complexity:** O(n) for the order of 1 round, plus the output string.

Interesting observations:

- **Construct, do not search.** The brute force searches `n!` orders; the construction writes 1 order down. Small cases by hand showed the pattern.
- **The zig-zag is a standard piece.** `1, m, 2, m - 1, ...` gives the differences `m - 1, m - 2, ..., 1`. It appears in many construction problems.
- **Every `k` is reachable.** The answer is never -1 here. Proving that is part of the solution, not a detail.
- **Joints break constructions.** Both wrong turns failed at the point where 2 parts meet.
- **Symmetry gives free answers.** Reverse and mirror keep all hop lengths, so one good order gives up to 4.

How we tested it:

- The brute force, trying orders in sorted order, checked every round with `n ≤ 8`.
- All `k` from 1 to 7 for 8 tiles, and all `k` for 4 tiles.
- `k = 1` and `k = n - 1` at `n = 10^5`, the 2 extremes at full size.
- 10^4 rounds of 10 tiles, which is many short lines and checks reading `t` rounds correctly.
- Small `k` with many leftover tiles, which catches putting the leftovers in reverse.
- Rounds with `n = 10^5`, which catch the O(n^2) recount.

Common mistakes:

- Zig-zagging over `1..k`, which gives only `k - 1` kinds.
- Putting the leftover tiles in decreasing order, which adds a long new hop at the junction.
- Starting the leftover tiles at `k + 1`, which repeats a tile and drops tile `n`.
- Recounting all hops after every new tile, which is O(n^2) and too slow at 10^5.
- Thinking the output must match the sample, and spending time to reproduce it.

Related problems in this chapter: `far-apart-neighbours` (a permutation where neighbours differ by at least 2, another rule about neighbour differences), `no-fixed-point-order` (a permutation with `p[i] ≠ i`, built by a shift) and `k-inversions-order` (a permutation with exactly `k` inversions, built greedily).

Interview follow-ups:

- **What if `k` could be `n` or more?** Then the answer is -1: there are only `n - 1` hops, and their lengths are in `1..n - 1`.
- **What if the hops must take exactly `k` values and the order must start at tile `n`?** Mirror our order: tile `x` becomes `n + 1 - x`. It starts at `n` and keeps every hop.
- **What if the tiles were in a circle, so the hop from the last tile back to the first also counts?** Then the closing hop `|p[n] - p[1]|` must also be one of the `k` lengths. With our order it is usually `n - 1`, from tile `n` back to tile 1, which is a new length unless `k = n - 1`. So the construction has to change; solving tiny circles by hand again is the right first step.
- **How many orders have exactly `n - 1` kinds?** Many more than 4 for larger `n`; counting them is a much harder problem than building one. Building is easy precisely because we only need 1.

**Revision card:** zig-zag `1, k + 1, 2, k, ...` over `1..k + 1` gives the hops `k, ..., 1`; then `k + 2..n` in order adds only hops between 1 and `k`; exactly `k` kinds; O(n); never -1; check the junction hop.

**When a problem asks you to print any valid object, solve 3 tiny cases by hand, find a pattern you can prove, and check the joints of your construction with a checker, not with the sample output.**
