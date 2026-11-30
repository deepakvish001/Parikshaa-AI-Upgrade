## Problem

**Nirali runs `T` rounds of a card game (1 ≤ T ≤ 10^4). Round `i` has `n` cards (1 ≤ n ≤ 10^5), each with a number from 1 to 10^18. The sum of `n` over all rounds is at most 10^5. A card's score is the sum of its digits. For each round, print the best score.**

```text
Input:  3
        3
        19 505 1000
        2
        99 18
        2
        7 30
Output: 10
        18
        7
```

This problem stacks 3 loops: the case loop, the loop over the cards, and the digit loop for one card. Each loop has its own variable to start fresh: `best` for each round, and `s` for each card.

## Understand The Problem

**Input.** Line 1 has `T`. Each round takes 2 lines: one with `n`, and one with the `n` card numbers. The starter is empty, so you read all of it.

- How big can a card number be? Up to 10^18. That needs `long long` (C, C++) or `long` (Java). An `int` cannot even read it.
- How big can a score be? The most digits a card can have is 19, but the only 19-digit card is 10^18 itself, whose score is 1. The best is 18 nines: 999999999999999999, with score 9 × 18 = 162. So a score fits easily in an `int`.
- Can a later round have a lower best score than an earlier one? **Yes.** In the first sample, round 3 has best 7 after round 2 had 18. That is where a missing reset shows.
- Is every number at least 1? **Yes.** So every score is at least 1, and starting `best` at 0 is safe.

**Output.** `T` lines; line `i` is the best score of round `i`.

> **Note:** The digit loop `while (v > 0) { s += v % 10; v /= 10; }` destroys `v`: it ends at 0. If you still need the number after the loop (for a dry run, or to print it), copy it first and run the loop on the copy.

## Coming Up With The Solution

Build it from the inside out:

1. **One card.** `s = 0`; while `v > 0`: add `v % 10` to `s`, then `v /= 10`. This is the digit-sum loop from the digits chapter.
2. **One round.** `best = 0`. For each of the `n` cards, find its `s`; if `s > best`, set `best = s`. Print `best` after the cards.
3. **All rounds.** Read `T` and repeat step 2 `T` times. Declare `best` inside this loop, so it is 0 at the start of every round.

**Example 1:** `19 505 1000` → `10`

Why this example? It is round 1 of the first sample. The scores are 1 + 9 = 10, 5 + 0 + 5 = 10, and 1 + 0 + 0 + 0 = 1. 2 cards tie at 10, and the answer is the score, not the card, so a tie changes nothing. The biggest number, 1000, has the smallest score.

**Example 2:** `99 18`, then `7 30` → `18`, then `7`

Why this example? These are rounds 2 and 3 of the first sample. Round 2's best is 18. Round 3's best is only 7. If `best` is not reset, round 3 prints `18`. And code that keeps only the last card's score prints `9` and `3`.

**Example 3:** `999999999999999999 1000000000000000000`, then `123456789012345678` → `162`, then `81`

Why this example? It is the second sample. 18 nines give the highest possible score, 162. 10^18 is the largest card, with score 1. These numbers need 64 bits: with `int`, the read itself fails.

| Round | Cards | Scores | Best | Not reset | Last card only |
|---|---|---|---|---|---|
| 1 | 19 505 1000 | 10 10 1 | 10 | 10 | 1 |
| 2 | 99 18 | 18 9 | 18 | 18 | 9 |
| 3 | 7 30 | 7 3 | 7 | 18 | 3 |

**Observations.**

- A bigger number does not mean a bigger score: 1000 scores 1, but 99 scores 18.
- `s` must be reset for every card, and `best` for every round. These are 2 different levels of "start again".
- Each card takes at most 19 rounds of the digit loop, so the work is about 19 × (sum of `n`).

### Brute force

Read each round as a line of text. For each word, add up its digit characters. Put all the scores of the round in a list, and print the largest with `max`.

```text
READ T
REPEAT T TIMES:
    READ the line with n
    READ the next line and split it into words
    sums ← empty list
    FOR each word w:
        total ← 0
        FOR each character ch of w: total ← total + the digit ch
        add total to sums
    PRINT the largest value in sums
```

It never needs 64-bit numbers, because it works on the text. But it keeps the scores of a whole round in a list.

### Optimal

```text
READ T
REPEAT T TIMES:
    READ n
    best ← 0                     (fresh for this round)
    REPEAT n TIMES:
        READ x                   (64-bit)
        s ← 0                    (fresh for this card)
        v ← x
        WHILE v > 0:
            s ← s + v % 10
            v ← v / 10
        IF s > best THEN best ← s
    PRINT best
```

**A wrong turn: `int best = 0;` above the `while (t--)` loop.** Rounds 1 and 2 of the first sample are right, because their best scores go up. Round 3 prints `18`, the old best, instead of `7`.

**Another wrong turn: no `best` at all.** Some code resets `s` for each card but prints `s` after the round. That is the score of the last card only: `1 9 3` for the first sample.

> **Note:** For every variable, name the level it belongs to. `t`: the whole program. `n`, `best`: one round. `x`, `s`, `v`: one card. Declare each one at the start of its level, inside the right loop.

## Writing The Solution

Check these before you submit:

- Is `best` declared inside the round loop, with `= 0`?
- Is `s` set to 0 for every card, inside the card loop?
- Is the card number 64-bit (`long long`, `long`)? In C, do you read it with `%lld`?
- In JavaScript, do you add the digits from the text, or use `BigInt`? A `Number` loses digits past 2^53.
- Do you print `best` after the card loop, once per round?
- Do the samples print `10 18 7` and `162 81`, one per line?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:best-score-dry-run]]

| tc | Card x | s | best after |
|---|---|---|---|
| 1 | 19 | 10 | 10 |
| 1 | 505 | 10 | 10 |
| 1 | 1000 | 1 | 10 |
| 2 | 99 | 18 | 18 |
| 2 | 18 | 9 | 18 |
| 3 | 7 | 7 | 7 |
| 3 | 30 | 3 | 7 |

At the first card of round 3, `best` is 0 again, so 7 becomes the new best.

**What is the time complexity?** O(T + 19 × sum of n): each card costs at most 19 rounds of the digit loop. With the bounds that is under 2 × 10^6 steps. The brute force has the same time but stores a list of scores.

**What is the space complexity?** O(1): a few numbers for the current round and card.

**Interesting observations.**

- Since every number is at least 1, `best = 0` is a safe start. If 0 could be a card, its score would be 0, and `best = 0` would still be right.
- The digit sum of a number and the number itself leave the same remainder on division by 9. That is a nice check: 505 → 10, and both leave 1.

**Common mistakes.**

- `best` declared above the round loop.
- `s` not reset for each card, so scores pile up inside a round.
- `int x` for a number up to 10^18.
- Printing the last card's score instead of the best.

> **Note:** A good hand test for "best of each case" has a later case whose best is **smaller** than an earlier case's best. If the best only goes up, a missing reset stays hidden.

**Related problems.** `sum-of-digits-big` is the digit-sum loop for one 64-bit number. `t-cases-first-bad-reading` also reads a list per case and keeps one answer per case. `t-cases-sum-of-list` resets a per-case total in the same way.

**Interview follow-up.** What if the statement asked for the card with the best score, and the smallest such card on a tie? Keep 2 per-round variables, `best` and `bestCard`. Update both when `s > best`, or when `s == best` and `x < bestCard`. The tie rule is one more condition; the loops stay the same.

**Reset `best` for every round and `s` for every card, read the numbers in 64 bits, and keep the largest digit sum.**
