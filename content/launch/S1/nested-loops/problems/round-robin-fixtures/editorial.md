## Problem

**There are `n` teams (2 ≤ n ≤ 200). Print every match `i vs j` with `i < j` in order, then the count. Then team `k` pulls out: print the list again without any match of team `k`, then the new count.**

```text
Input:  4 3
Output: 1 vs 2
        1 vs 3
        1 vs 4
        2 vs 3
        2 vs 4
        3 vs 4
        6
        1 vs 2
        1 vs 4
        2 vs 4
        3
```

The first part is the triangle of pairs from the lesson, printed instead of counted. The second part runs the same loops with a `continue`. The traps are small but real: team `k` can be on either side of a match, and the second count must start from 0.

## Understand The Problem

**Input.** 2 whole numbers `n` and `k`, already read for you.

A round robin means every team meets every other team once. With 4 teams, team 1 plays 2, 3 and 4, team 2 plays 3 and 4 (it already met 1), and team 3 plays 4. That is `3 + 2 + 1 = 6` matches.

- Why `i < j`? Because `1 vs 2` and `2 vs 1` are the same match. Writing the smaller number first prints each match once.
- What does "in order" mean? Sorted by the first team, then by the second. The triangle loops make exactly this order with no extra work.
- When is a match cancelled? When team `k` is in it: as `i` (like `3 vs 4` for `k = 3`) **or** as `j` (like `1 vs 3`).

**Output.** The first list, its count, the second list, its count. When the second list is empty, only its count `0` is printed for it.

> **Note:** The 2 counts have formulas: `n(n − 1)/2` matches at first, and `(n − 1)(n − 2)/2` after one team leaves, because the league then has `n − 1` teams. For `n = 4`: 6 and 3. Use them to check your counters.

## Coming Up With The Solution

The first part is the lesson's triangle loop with a print inside:

- `i = 1`: `j = 2, 3, 4`, so `1 vs 2`, `1 vs 3`, `1 vs 4`.
- `i = 2`: `j = 3, 4`, so `2 vs 3`, `2 vs 4`.
- `i = 3`: `j = 4`, so `3 vs 4`.
- `i = 4`: `j` would start at 5, so nothing.

For the second part, run the same loops, and as the first thing inside, skip the match if team `k` is on either side. `continue` jumps to the next `j`, so nothing is printed and nothing is counted.

**Example 1:** `4 3` → 6 matches, then 3

Why this example? It is the first sample. Team 3 is the second team in `1 vs 3` and `2 vs 3`, and the first team in `3 vs 4`. Both kinds of skip are needed.

**Example 2:** `2 1` → `1 vs 2`, `1`, `0`

Why this example? It is the second sample. The only match is cancelled, so the second list is empty. The program must still print the count 0.

**Example 3:** `5 5` → 10 matches, then 6

Why this example? Team 5 is the last team, so it is always the second team. A program that only checks `i == k` cancels nothing here and prints all 10 matches again.

**Example 4:** `5 1` → 10 matches, then 6

Why this example? Team 1 is always the first team. Here `i == k` alone happens to work, which is why the tests also need a big `k`.

| n k | First count | Matches with k | Second count |
|---|---|---|---|
| 4 3 | 6 | 1 vs 3, 2 vs 3, 3 vs 4 | 3 |
| 2 1 | 1 | 1 vs 2 | 0 |
| 5 5 | 10 | 4 matches, k always second | 6 |
| 5 1 | 10 | 4 matches, k always first | 6 |

**Observations.**

- Team `k` plays `n − 1` matches: `k − 1` of them as the second team (against 1 to `k − 1`) and `n − k` as the first team.
- So `i == k` alone misses `k − 1` matches. It is right only for `k = 1`.
- For `n = 200` the output has about 39700 lines, less than 0.5 MB. Printing is the main cost.

### Brute force

Use one flat loop over all `n × n` ordered slots. Slot number `idx` stands for `a = idx / n + 1` and `b = idx % n + 1`. Keep only `a < b`. Do it again while also dropping slots with `a == k` or `b == k`. Take the 2 counts from the formulas.

```text
READ n, k
FOR idx FROM 0 TO n × n − 1:
    a ← idx / n + 1, b ← idx MOD n + 1
    IF a < b THEN PRINT a "vs" b
PRINT n × (n − 1) / 2
FOR idx FROM 0 TO n × n − 1:
    a ← idx / n + 1, b ← idx MOD n + 1
    IF a < b AND a ≠ k AND b ≠ k THEN PRINT a "vs" b
PRINT (n − 1) × (n − 2) / 2
```

It is a good check, because it uses no nested loop and no counter, yet the slots come out in the same order. It does about 2 times the work, which is still tiny.

### Optimal

```text
READ n, k
total ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        PRINT i "vs" j
        total ← total + 1
PRINT total
left ← 0
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:
        IF i = k OR j = k THEN CONTINUE
        PRINT i "vs" j
        left ← left + 1
PRINT left
```

The `continue` sits inside the inner loop, so it skips one match and moves to the next `j`. It does not leave the row.

**A wrong turn: `if (i == k) continue;`.** It feels like "skip team k's row". But the row of `k` holds only its matches against bigger teams. Its matches against smaller teams sit in other rows, as `j`. For `4 3` the program still prints `1 vs 3` and `2 vs 3`.

**Another wrong turn: printing `total` again.** After the second list it is easy to print the variable you already have. But `total` still counts the cancelled matches. A new counter `left`, set to 0 before the second loops, fixes it. Reusing `total` and adding to it is wrong too: it gives `6 + 3 = 9` for `4 3`.

> **Note:** `break` would be wrong here. It would leave the whole row at the first match with team `k`, so `1 vs 4` would be lost after `1 vs 3` for `4 3`. To skip one item, use `continue`.

## Writing The Solution

Check these before you submit:

- Does `j` start at `i + 1` in both parts?
- Is each match printed as `i vs j`, with single spaces and a small `vs`?
- Is the skip test `i == k || j == k`, with both sides?
- Is it `continue`, not `break`?
- Is `left` a fresh counter set to 0 before the second part?
- Do `4 3` and `2 1` print exactly the sample outputs?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `4 3`.

[[visual:fixtures-dry-run]]

| Match | First part | Second part (k = 3) |
|---|---|---|
| 1 vs 2 | print, total 1 | print, left 1 |
| 1 vs 3 | print, total 2 | skip, j is k |
| 1 vs 4 | print, total 3 | print, left 2 |
| 2 vs 3 | print, total 4 | skip, j is k |
| 2 vs 4 | print, total 5 | print, left 3 |
| 3 vs 4 | print, total 6 | skip, i is k |

The program prints the 6 matches, `6`, the 3 kept matches and `3`.

**What is the time complexity?** Each part visits `n(n − 1)/2` pairs, so the work is O(n²). For `n = 200` that is about 2 × 19900 steps, plus printing the lines. We must print O(n²) lines anyway, so no method can be faster.

**What is the space complexity?** O(1) besides the output: just `n`, `k`, `i`, `j` and 2 counters.

**Interesting observations.**

- The second count never depends on `k`: any team that leaves takes `n − 1` matches with it.
- The number of lines in each list grows like `n²`. Doubling `n` makes the output about 4 times longer.

**Common mistakes.**

- Skipping only when `i == k`, so `k`'s matches against smaller teams stay.
- Printing the old `total`, or adding to it, as the second count.
- Using `break` instead of `continue`, which drops the rest of a row.
- `j` starting at 1, which prints `2 vs 1` and `1 vs 1`.
- Writing `VS` or `vs.`, which the exact checker will not accept.

> **Note:** When a program prints 2 sections, give each section its own counter, and set it to 0 right before that section. Then a bug in one part cannot leak into the other.

**Related problems.** `coprime-pairs-count` uses the same `j = i + 1` triangle to visit each pair once. `handshakes-big` counts the same `n(n − 1)/2` pairs with the formula.

**Interview follow-up.** How would you plan the league in rounds, so that each team plays at most once per day? That is a scheduling problem: with an even `n` you can fix team 1 and rotate the others, which gives `n − 1` rounds of `n / 2` matches each.

**Print the pairs with `j` from `i + 1`, skip a match with `continue` when `i == k || j == k`, and count the second list in a fresh counter.**
