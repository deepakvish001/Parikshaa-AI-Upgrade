## Problem

**After each question, give the cheapest price among contracts whose numbers rise over time.**

```text
Input      Output
5          150
1 100 10   190
3 5
2 5 20
1 90 20
3 5
```

The first answer is 150. The rise makes that contract cost 195, and the new contract costs 190, so the second answer is 190.

## Understand The Problem

- A rise changes only contracts that are already on the board.
- Rises add up, so an old contract can carry many of them.
- With no contract on the board the answer is `-1`.

> **Note:** Updating all contracts one by one is what makes the simple program slow.

## Coming Up With The Solution

### Example 1: a new contract beside an old one

Pin (10, 2). Rise by d = 1, e = 5, so it is (15, 3). Pin (16, 2). For 4 hours the old one costs 27 and the new one 24.

**Why this example?** The two contracts have different histories, and one common shift must still work.

### Brute force

Keep a list, add `d` and `e` to each entry at a rise, and scan the list at a question. With 20000 contracts and 20000 questions that is 4·10^8 steps.

### Optimal

Let `R` and `F` be the total rises so far. A contract pinned at totals `R0` and `F0` costs `(r + R - R0) h + f + F - F0` later. Store the line with slope `r - R0` and height `f - F0`. Then every stored line needs the same extra `R h + F`, so the cheapest stored line is also the cheapest contract. Slopes now arrive in any order, and `h` is any value, so use a Li Chao tree over the sorted distinct `h` of the questions.

## Writing The Solution

Read the input, call `cheapestQuotes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:diesel-hike-hits-old-contracts-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: Applying a rise to contracts that are pinned later, by adding `R h + F` without shifting the new line.

**When one change hits every item present, move the change into a global tag and shift newcomers backwards.**
