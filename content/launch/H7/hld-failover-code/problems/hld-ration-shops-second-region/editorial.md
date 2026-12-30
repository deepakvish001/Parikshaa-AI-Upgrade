## Problem

**After every round of checks, say which region serves the shops, leaving an ill one quickly and coming back slowly.**

```text
Input          Output
11             0 home
300 20 30 60   10 home
0 120 90       20 home
10 x 90        30 second moved
20 450 95      40 second
30 x 100       70 second
40 200 90      80 second
70 210 90      90 second
80 x 90        110 second
90 180 90      120 home moved
110 190 90
120 170 90
```

`home` is left at 30 after 20 bad seconds. It is good again at 40, but the hold and one more bad check keep the shops in `second` until 120.

## Understand The Problem

- A bad check is a fact about one moment. A bad run is a reason to move.
- An answer that comes too late is as bad as none: the shopkeeper has given up.
- The two moves are not alike. An escape saves the shops, a return only tidies up.

> **Note:** With both regions bad there is no good choice. Staying costs nothing, and a move would cost a login.

## Coming Up With The Solution

### Example 1: an escape inside the hold

Take `bad_for` 4, `good_for` 10, `hold` 100. The shops moved to `second` at 50. `second` is bad at 60 and at 64, and at 64 `home` is good. The bad run has lasted 4 seconds, so the shops go to `home` at 64, though the hold ends only at 150.

**Why this example?** A hold that stops every move would leave the shops in a dead region for 86 seconds more.

### Brute force

Keep all rounds and walk back from the last one to find the start of each run. With 3000 rounds that can be 3000 steps in each round.

### Optimal

For each region keep its kind and the second that kind began; change them only when a check is of the other kind. Keep the serving region and the second of the last move. If the other region is bad now, stay: no move could be right. Otherwise test the escape, and then the return.

## Writing The Solution

Make one `Router`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per round and the extra space is O(1).

Common mistake: Writing one rule for both moves. If it is quick, a region that fails every few minutes drags the shops to and fro. If it is slow, nobody is saved in time.

**Run away from trouble quickly, come home slowly, and never run into another fire.**
