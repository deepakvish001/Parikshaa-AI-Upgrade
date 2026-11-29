## Problem

**Read `n` (1 to 50000) and then `n` scores, each from −10^9 to 10^9. After each score, print the smallest of the scores read so far, one number per line.**

```text
Input:  5
        6 9 2 5 -3
Output: 6
        6
        2
        2
        -3
```

This problem is built around one sentence from the lesson, the loop invariant: "after `i` scores, `low` is the smallest of those `i` scores". If that sentence is true after every round, every printed line is right. Both classic bugs here, a bad start value and a wrong order of steps, are rows where the sentence is false.

## Understand The Problem

**Input.** `n`, then `n` scores on the next line. The starter has read `n`; your loop reads the scores one by one.

- Can scores be negative? **Yes.** Negative marking can push a team below 0.
- Can every score be positive? **Yes,** for example `8 5 12`. Then the lowest is never 0.
- Can `n` be 1? **Yes.** Then the output is the 1 score itself.
- Can a score equal the lowest so far? **Yes.** Then the lowest stays the same, and the same number is printed again.

**Output.** `n` lines. Line `i` holds the smallest of the first `i` scores, so the lines never go up.

**Process.** For each score: read it, update the lowest if the new score is smaller, then print the lowest.

> **Note:** The invariant tells you the start. Before any score is read, there is no "smallest". So the first score must be taken exactly as it is. Any fixed start, like 0 or 1000000, is a guess that some test will break.

## Coming Up With The Solution

Let us watch Aarav's scoreboard for a few matches.

**Example 1:** `6 9 2 5 -3` → `6 6 2 2 -3`

Why this example? It is the first sample. The lowest changes 3 times (6, 2, −3) and stays the same twice. It shows both kinds of rounds.

**Example 2:** `8 5 12` → `8 5 5`

Why this example? Every score is above 0. A program that starts `low` at 0 never finds a smaller score, so it prints `0 0 0`. The trace shows the bug in row 1.

**Example 3:** `30 20 10` → `30 20 10`

Why this example? The lowest changes in every round. A program that prints before it updates is always one round late: it prints `30 30 20`. The first line looks right, which hides the bug.

**Example 4:** `2000000 3000000 1500000 2500000` → `2000000 2000000 1500000 1500000`

Why this example? It breaks a "big enough" start such as 1000000. Every score is above it, so that program prints 1000000 on every line, a score the team never had.

**Observations.**

- The printed numbers never go up: a minimum can only stay or go down.
- Only 1 variable is needed. The new score is compared with `low`, not with all the old scores.
- The first round is special: it sets `low`. Every later round only compares.
- The order inside the loop matters: read, update, print.

### Brute force

A literal way keeps every score and, after each one, finds the smallest of all scores so far from the beginning:

```text
READ n
FOR i FROM 1 TO n:
    READ score i and keep it
    smallest ← score 1
    FOR j FROM 2 TO i:
        IF score j < smallest: smallest ← score j
    PRINT smallest
```

This needs a loop inside a loop and a way to store all scores, which come in later chapters. It is also slow: for `n` = 50000 it does about 1.25 × 10^9 comparisons, far too many. But it is a good check for small tests, because it does not depend on any invariant.

### Optimal

Let one variable carry the answer from round to round:

```text
READ n
FOR i FROM 1 TO n:
    READ x
    IF i = 1 OR x < low:
        low ← x
    PRINT low
```

The work drops from about `n²/2` to `n` steps. The trick is the invariant: if `low` is the smallest of the first `i − 1` scores, then the smallest of the first `i` scores is either `low` or the new `x`. One comparison is enough.

**A wrong turn: starting at 0.** It feels natural to start a counter at 0, and many beginners do the same for a minimum. But 0 is not one of the scores. For `8 5 12`, the check `8 < 0` is false, so `low` stays 0 and the program prints `0 0 0`. The invariant is false right after round 1.

**Another wrong turn: printing first.** Some write the print at the top of the loop, then the update. Then line `i` shows the smallest of the first `i − 1` scores. For `6 9 2 5 -3` the output is `6 6 6 2 2`. The −3 is never printed.

> **Note:** A good test for a "best so far" loop has all values positive, all values negative, and values that go down every round. Those 3 cases catch the start bug and the order bug.

## Writing The Solution

Check these before you submit:

- Does the first score set `low` directly (`i == 1`)?
- Is the comparison `x < low`, so an equal score changes nothing?
- Is the order read, update, print?
- Is each answer on its own line, `n` lines in all?
- In Java, are the lines collected in a `StringBuilder`, so 50000 lines print fast?

[[code-tabs]]

All the values fit in an `int`, because a minimum is always one of the scores. No sum or product is made, so 64-bit types are not needed here.

## Testing / Reflection

Let us dry-run the code on the first sample, `6 9 2 5 -3`.

[[visual:running-min-dry-run]]

| i | x | x < low? | low after | printed | invariant |
|---|---|---|---|---|---|
| 1 | 6 | first score | 6 | 6 | smallest of {6} |
| 2 | 9 | no | 6 | 6 | smallest of {6, 9} |
| 3 | 2 | yes | 2 | 2 | smallest of {6, 9, 2} |
| 4 | 5 | no | 2 | 2 | smallest of the first 4 |
| 5 | -3 | yes | -3 | -3 | smallest of all 5 |

The invariant holds in every row, so every printed line is right.

**What is the time complexity?** O(n): one read, one comparison and one print per score.

**What is the space complexity?** O(1) for the variables. The scores are not stored.

**Interesting observations.**

- The last line is the smallest of all `n` scores. The running version gives that answer plus every step on the way.
- The same pattern works for the largest so far: change `<` to `>`.
- If you count how often `low` changes, you get the number of new record lows. That is a common follow-up question.

**Common mistakes.**

- Starting `low` at 0, or at a fixed "big" number like 1000000.
- Printing `low` before the update.
- Printing only once, after the loop, instead of after every score.
- Using `<=` and thinking it changes the answer; it does not, but `<` says the idea more clearly.
- Printing all answers on one line when the output asks for one per line.

> **Note:** If you are unsure about a "so far" loop, write the invariant as a comment above it and check it after each row of your trace. The first row where it is false is your bug.

**Related problems.** `loop-last-value` asks for the last value inside a loop, not the value after it. `inclusive-day-span` counts a range with both ends included, the fence-post rule.

**Interview follow-up.** How would you also print, on each line, the round where the current lowest first appeared? Keep a second variable `where`, and change it only when `low` changes. Trace `6 9 2 5 2` to check that an equal score does not move it.

**For a "best so far" loop, take the first value as it is, compare each new value with the best, update before you print, and check the invariant after every row.**
