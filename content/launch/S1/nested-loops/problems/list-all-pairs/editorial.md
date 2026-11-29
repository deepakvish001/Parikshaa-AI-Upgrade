## Problem

**Imtiaz's carrom club has `n` players (1 ≤ n ≤ 300). Every 2 players meet exactly once. Print every game as `i j` with `i < j`, sorted by `i` and then by `j`. For 1 player, print nothing.**

```text
Input:  4
Output: 1 2
        1 3
        1 4
        2 3
        2 4
        3 4
```

This is the triangle loop from the lesson. The grid problems used every pair `(i, j)`. Here we want only the pairs above the diagonal, and the trick is in one place: where the inner loop starts.

## Understand The Problem

**Input.** 1 whole number `n`, already read for you.

- Does a player play himself? **No.** So `3 3` is never printed.
- Are `2 5` and `5 2` different games? **No.** It is the same game, printed once, as `2 5`.
- What order? All games of 1 first, then the rest of 2, and so on. Inside one `i`, `j` goes up.
- What if `n = 1`? There is nobody to play, so the output is empty. That is a right answer, not an error.
- How many lines? Each of the `n` players meets the other `n − 1`, which gives `n × (n − 1)` meetings, but each game was counted from both sides. So there are `n × (n − 1) / 2` lines: 6 for 4 players, 44850 for 300.

**Output.** One game per line.

> **Note:** Count your lines before you look at them. If the count is `n × n` or `n × (n + 1) / 2` instead of `n × (n − 1) / 2`, the inner loop starts in the wrong place.

## Coming Up With The Solution

Write down the games of player 1: `1 2`, `1 3`, ..., `1 n`. That is a loop over `j` from 2 to `n`. Player 2 has already met player 1, so his new games are `2 3`, ..., `2 n`: `j` from 3. Player `i` starts at `j = i + 1`. So the inner loop's start depends on the outer variable.

**Example 1:** `4` → 6 games

Why this example? It is the first sample. The rows of the triangle have 3, 2, 1 and 0 games, which shows how the inner loop gets shorter each time.

**Example 2:** `2` → `1 2`

Why this example? It is the second sample. For `i = 2` the inner loop starts at `j = 3`, which is already past `n`, so it runs 0 times. A loop that runs 0 times is normal and needs no special `if`.

**Example 3:** `1` → nothing

Why this example? It is the smallest input. The inner loop for `i = 1` starts at 2 and never runs. The program prints nothing, and that is the right output.

**Example 4:** `7` → 21 games

Why this example? It is the anti test. With `j` from 1 you would print 49 lines, and with `j` from `i` you would print 28. An outer loop that stops early loses the last game, `6 7`.

| n | Games per player | Lines |
|---|---|---|
| 1 | 0 | 0 |
| 2 | 1, 0 | 1 |
| 4 | 3, 2, 1, 0 | 6 |
| 7 | 6, 5, 4, 3, 2, 1, 0 | 21 |

**Observations.**

- Row `i` of the triangle has `n − i` games.
- The first number goes up slowly and the second fast, like minutes and seconds.
- The last line is always `n − 1` and `n`, when `n ≥ 2`.

### Brute force

The most literal plan: walk the whole `n × n` grid, and print a pair only if `i < j`.

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM 1 TO n:
        IF i < j THEN PRINT i, j
```

The lines come out in the same order, because for each `i` the `j` values that pass the test are `i + 1, i + 2, ..., n`. It is correct, but it checks `n × n` pairs to print about half of them. The `if` is doing the job that the loop start should do.

### Optimal

```text
READ n
FOR i FROM 1 TO n:
    FOR j FROM i + 1 TO n:          (only partners after i)
        PRINT i, j
```

Every pair that the inner loop visits is a real game, so nothing is checked for nothing.

**A wrong turn: `j` from 1.** This prints the full grid. You get `1 1` (a player against himself) and every game 2 times: `1 2` near the top and `2 1` lower down. For 4 players that is 16 lines.

**Another wrong turn: `j` from `i`.** This removes the double games but keeps `1 1`, `2 2` and so on. That is `n × (n + 1) / 2` lines, 10 for 4 players. It is the right loop for pairs with `i ≤ j`, but not here, because no player plays himself.

> **Note:** The lesson's rule of thumb: for 2 different items from the same list, use `j = i + 1`. For pairs where both may be the same item, use `j = i`. For 2 items from 2 different lists, use `j = 1`.

## Writing The Solution

Check these before you submit:

- Does the outer loop run `i` from 1 to `n`, with `<=`?
- Does the inner loop start at `i + 1` and stop at `n`, with `<=`?
- Is each line `i`, a space, `j`, in that order?
- For `n = 1`, does the program print nothing and end without an error?
- For `4`, are there exactly 6 lines?

[[code-tabs]]

Up to 44850 lines is a lot for one print per line in Java, so the Java code collects them in a `StringBuilder` and prints once. C++ uses `"\n"` instead of `endl` for the same reason.

## Testing / Reflection

Let us dry-run the code on the first sample, `4`.

[[visual:pairs-dry-run]]

| i | j goes over | Lines printed |
|---|---|---|
| 1 | 2, 3, 4 | 1 2, 1 3, 1 4 |
| 2 | 3, 4 | 2 3, 2 4 |
| 3 | 4 | 3 4 |
| 4 | nothing (starts at 5) | none |

The total is 3 + 2 + 1 + 0 = 6, which is `4 × 3 / 2`.

**What is the time complexity?** The print runs `n × (n − 1) / 2` times, so O(n²). For `n = 300` that is 44850 lines, quick for every language.

**What is the space complexity?** O(1) if you print as you go. Collecting the output first takes space for the lines.

**Interesting observations.**

- The numbers 1, 3, 6, 10, 15, ... (the line counts for `n` = 2, 3, 4, 5, 6) are the triangle numbers. Each one adds the next whole number.
- A new player adds `n − 1` games, but not at the end of the list. His game with each older player `i` goes at the end of the block of `i`, so every block grows by 1 line. Compare the outputs for 3 and 4 to see it.

**Common mistakes.**

- `j` from 1, which prints `i i` and every game twice.
- `j` from `i`, which still prints `i i`.
- An outer loop that stops at `n − 2`, which loses the last game.
- Printing `j i` instead of `i j`, which puts the bigger number first.

> **Note:** Small inputs catch these mistakes fast. Run `1`, `2` and `3` by hand, count the lines (0, 1, 3), and compare with your program.

**Related problems.** `pairs-sum-divisible` uses the same triangle loop but counts the pairs with a property instead of printing them. `pythagorean-triples-up-to` also keeps `a < b`. `product-grid-print` is the full grid for comparison.

**Interview follow-up.** How would you print every group of 3 different players, `i < j < k`? Add a third loop inside, `k` from `j + 1` to `n`. The count is then `n × (n − 1) × (n − 2) / 6`.

**For pairs of 2 different players, start the inner loop at `j = i + 1`: every game then comes out exactly once, smaller number first, and the loop that runs 0 times needs no special case.**
