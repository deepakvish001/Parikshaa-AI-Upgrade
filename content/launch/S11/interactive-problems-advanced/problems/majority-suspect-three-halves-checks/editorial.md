## Problem

**Find the suspect named by more than half of the tips with at most 3n/2 comparisons.**

```text
Input         Output
6             4
4 4 7 4 9 4
```

Suspect 4 appears four times among six tips, so it is the main suspect and the program prints 4.

## Understand The Problem

- `same(i, j)` says only equal or not equal; names cannot be ordered.
- There may be no main suspect, and then -1 is needed.
- The limit is half a test per tip less than the usual vote and recount.

> **Note:** Exactly half is not enough.

## Coming Up With The Solution

### Example 1: a line and a spare box

Take names A A B A C in order. Tip 1 starts the line. Tip 2 equals it and goes to the spare box. Tip 3 differs, so it joins and the spare A follows: the line is A B A. Tip 4 equals the last and is spare. Tip 5 differs, so it joins and the spare follows: A B A C A. Going back, A matches the candidate and removes C with it, then the same for A and B, and the last A goes to the box. The box is not empty, so A wins.

**Why this example?** It shows both kinds of tests, joining and going back.

### Brute force

Compare every tip with every other and count. That is about n^2 / 2 tests, billions for 100000 tips.

### Optimal

Keep a line in which neighbours always differ, and a box of spare tips equal to the last one of the line. A tip equal to the last goes into the box; otherwise it joins the line, followed by one spare. This costs n - 1 tests, and only the last suspect of the line can be the main one. Then take the last tip of the line. If it matches the candidate, remove it and the tip before it, which differs. If not, remove it with one spare. Each test removes two tips, so about n / 2 more tests. The candidate wins only if spares remain.

## Writing The Solution

Read the input, call `findTip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:majority-suspect-three-halves-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: the one-counter vote followed by a recount, which uses about 2n tests.

**Throw away unequal pairs, and arrange the tips so that you know some pairs differ without asking.**
