## Problem

**Say what every shed holds, and how much every belt has carried, after `s` rounds of passing pieces round a ring.**

```text
Input                         Output
1                             1.000000 2.000000 3.000000 404.000000
3 4 1                         11.000000 20.000000 30.000000 40.000000
1 2 1                         100.000000 220.000000 330.000000 400.000000
1.00 2.00 3.00 4.00           1 2 1
10.00 20.00 30.00 40.00
100.00 200.00 300.00 400.00
```

After one round each shed has added one foreign piece. Shed 0 received the last place from shed 2, so 4 becomes 404; its other places are as before.

## Understand The Problem

- The sender keeps its copy, so half-made sums stay behind in the buffers until they are replaced.
- Adding stops after `k - 1` rounds. One more would count a shed twice.
- The counts differ between belts, because the pieces differ in size.

> **Note:** Over the full run a belt carries less than two buffers, however many sheds there are. That is why the ring suits large tables.

## Coming Up With The Solution

### Example 1: two sheds

The buffers are (1, 5) and (2, 7), with pieces of one place. Round 1 adds: shed 1 gets 1 and has (3, 7); shed 0 gets 7 and has (1, 12). Round 2 replaces: shed 0 sends 12, shed 1 sends 3. Both hold (3, 12).

**Why this example?** It shows both halves, and that each shed first completes one piece, not all.

### Brute force

Let each shed remember the piece it received last, copy all parcels, then deliver them number by number. In the largest case that is 198 · 600 numbers and 198 · 100 parcels in plain loops.

### Optimal

Follow the piece numbers. What shed `i` sends in round `r` is what shed `i - 1` sent in round `r - 1`, and so back to round 0: piece `(i - r) mod k`. The rule does not change between the halves. So each round is `k` slice operations: `+=` while `r < k - 1`, `=` afterwards. Running sums of `sizes` give the slices.

## Writing The Solution

Read the input, call `ring_state`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s · (k + n)) and the extra space is O(k · n).

Common mistake: Starting the second half again with piece `i`. At that moment shed `i` has the full piece `i + 1`, and piece `i` is only half made.

**First make one full piece in each shed, then let the full pieces travel.**
