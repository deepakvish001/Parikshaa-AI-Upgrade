## Problem

**A lift starts at level `s`, moving up. Requests come in `b` batches. For each batch it stops at its own level first (if asked), then serves every level in the direction it is moving, nearest first, then turns round once and serves the rest. The direction carries over to the next batch. Print the total distance and all the stops in order.**

```
Input:
5 2
3
8 2 6
4
3 1 3 7

Output:
16
6 8 2 1 3 7
```

From level 5 going up, the lift stops at 6 and 8, turns, and stops at 2: distance 9. It is now moving down, so in batch 2 it goes down to 1 first, turns, and stops at 3 and 7: distance 7. Level 3 is asked twice but is 1 stop. Total 16.

## Understand The Problem

The story: Meera tests a lift controller on a simulator in Chennai. The shaft is long (levels up to 10^9) because it is a simulator, not a real building. The controller has a fixed rule, and our job is to replay it and report what the lift did. As in every simulation problem, the hard part is not an algorithm. It is following each sentence of the rule exactly.

**Checklist from the statement.** We go through the statement and write each rule as a numbered step:

1. At the very start the lift is at level `s` and its direction is **up**.
2. Batches are served 1 after another. A batch starts only when the previous 1 is fully served.
3. Inside a batch, if the lift's own level is asked, it stops there **first**. That stop adds 0 to the distance but is printed.
4. While some unserved level of the batch lies in the direction of travel, the lift goes to the **nearest** such level and stops.
5. When nothing unserved lies that way, it turns round, and rule 4 goes on in the new direction.
6. A level asked several times in 1 batch gets **1** stop.
7. The direction is **not** reset between batches. It changes only in rule 5.
8. The distance is the sum of the level differences of all moves, and it can pass 2^31 - 1.

The words that matter most are "nearest" in rule 4, "keeps its direction from 1 batch to the next" in rule 7, and "needs only 1 stop" in rule 6. Each of these hides a wrong solution in our tests.

**What lives between batches?** Only 2 things: the level where the lift stands, and its direction. The distance and the list of stops grow, but they never change how the lift moves. So when we write the code, the "state" of the simulation is tiny.

**How long can 1 batch take?** Rule 5 says "turns round", but can the lift turn twice inside 1 batch? No. After the turn it moves in the new direction, and every unserved level now lies ahead of it. Why? All the levels on the old side were served before the turn, so only levels on the other side remain, and moving away from the old side never passes them. So in 1 batch the lift turns **at most once**. This little fact is the key to the fast solution.

**The limits.** The sum of all `k` is at most 8·10^4, and levels go up to 10^9. 1 move can be almost 10^9 levels. With 8·10^4 stops, the total distance can be about 8·10^4 · 10^9 = 8·10^13. A 32-bit `int` stops at 2147483647, about 2.1·10^9. So 3 long trips are enough to overflow it, and our second sample does exactly that.

> **Note:** When a sum of many values can grow past 2·10^9, use `long long` in C++ and `long` in Java from the start. Do not wait to "see if it is needed". A quick estimate, number of terms times the largest term, tells you before you write a single line.

The shape of the solution:

```
read s, b -> for each batch: order its stops by the rules, walk them -> print distance, stops
```

## Coming Up With The Solution

**State.** Before we write anything, we name what the program keeps:

- `pos`: the level where the lift stands now.
- `direction`: `+1` for up, `-1` for down.
- `dist`: the total distance so far, a 64-bit number.
- `stops`: the list of stops so far, for printing.

Inside 1 batch we also need the batch's levels, but they are forgotten when the batch ends.

Let's work the examples by hand.

**Example 1:** the sample above.

**Why this example?** It tests the direction carry-over and the repeats. Batch 1 starts at 5, going up. Rule 3: level 5 is not asked. Rule 4: above 5 we have 6 and 8; nearest first, the lift stops at 6, then 8. Nothing is left above, so rule 5 turns it round. Rule 4 again, going down: level 2. The distance is 1 + 2 + 6 = 9. The batch ends with the lift at 2, **moving down**. Batch 2 asks for 3, 1, 3 and 7. Rule 6: that is 3 distinct levels, 1, 3 and 7. The lift is moving down, and level 1 is below 2, so it stops at 1 first. Then it turns and stops at 3 and 7. The distance is 1 + 2 + 4 = 7. Total 16. If the lift had "forgotten" its direction and started batch 2 going up, it would go 2 → 3 → 7 → 1, a distance of 1 + 4 + 6 = 11, and the total would be 20.

**Example 2:** `s = 1`, batches `[1]`, `[1000000000]`, `[1]`, `[1000000000, 1000000000]` → distance `2999999997`, stops `1 1000000000 1 1000000000`.

**Why this example?** It has a stop at the lift's own level and a distance that does not fit in an `int`. Batch 1 asks for level 1, where the lift stands: a stop with distance 0 (rule 3). Then 3 trips of 999999999 levels each. 3 · 999999999 = 2999999997, which is larger than 2147483647. An `int` would wrap round and print -1294967299. The last batch also asks for 10^9 twice: still 1 stop.

**Example 3:** `s = 10`, batches `[12, 9, 15, 11]` and `[20, 5]` → distance `30`, stops `11 12 15 9 5 20`.

**Why this example?** It shows "nearest first" on both sides. Going up from 10, the levels above are 11, 12 and 15, served in that order; then the lift turns and serves 9. Distance 1 + 1 + 3 + 6 = 11. The lift ends batch 1 at 9, moving down. Batch 2 has 5 below and 20 above. Moving down, it serves 5 first, then turns for 20: 4 + 15 = 19. Total 30.

**Corner cases**, listed before any code:

- A batch that only asks for the current level: 1 stop, distance 0, direction unchanged.
- The same level in several batches: 1 stop **per batch**, because each batch is served on its own.
- A batch entirely behind the lift: it turns at once, at the first move.
- A batch entirely ahead: no turn at all, the direction stays.
- The lift at level 10^9 going up: nothing can be above it, so it turns at the first move down.
- Repeats on both sides: remove them before you plan the stops.

### Brute force

The most literal program follows rules 3 to 5 1 step at a time. It keeps the batch's unserved levels in a set. At every step it checks: is the current level in the set? If so, stop. Otherwise, look at every unserved level, keep the ones ahead, and go to the nearest. If none is ahead, turn round.

```
pending = set of the batch's levels
while pending is not empty:
    if pos in pending: stop at pos; remove it
    else:
        ahead = levels in pending in the direction of travel
        if ahead is empty: direction = -direction
        else: v = nearest in ahead; dist += |v - pos|; pos = v; stop; remove v
```

This is correct, because it is the checklist word for word, and a set takes care of repeats. But each step scans the whole set. A batch with `k` levels costs about `k^2 / 2` steps. For 1 batch of 8·10^4 levels that is about 3·10^9 steps, far too slow. We keep it only as a checker for small tests.

### Optimal

Look at the order of the stops that the brute force produces. We showed that the lift turns at most once per batch. So the stops of 1 batch always come in 3 groups:

1. The current level, if it is asked.
2. Every asked level on the side the lift is moving towards, **nearest first**.
3. Every asked level on the other side, **nearest first**.

If we sort the batch's levels and remove the repeats, all 3 groups are easy to read off. With `direction = +1`, group 2 is the levels above `pos` in increasing order, and group 3 is the levels below `pos` in decreasing order. With `direction = -1` the 2 groups swap places.

Then we walk the stops in this order. For every stop `v`:

```
if (v - pos) * direction < 0: direction = -direction     # the 1 turn of rule 5
dist += |v - pos|
pos = v
stops.append(v)
```

Why is the turn test `(v - pos) * direction < 0`? The product is negative exactly when the move goes against the current direction. That happens only at the first stop of group 3, which is exactly when rule 5 turns the lift. A stop at the current level has `v - pos = 0`, so the product is 0 and nothing turns. That matches rule 3. And when group 3 is empty, the direction is never touched, which matches rule 7: the lift keeps moving the way it was.

Is this really the same as the brute force? Rule 4 says "the nearest unserved level ahead". After the lift stops at the nearest level ahead, the next nearest level ahead is the next 1 in sorted order. So walking group 2 in sorted order is exactly "nearest first, again and again". After the turn the same argument works for group 3.

**Wrong turn 1: start every batch going up.** It is tempting to write the batch as a separate function that "starts fresh": `direction = 1` at the top. Each batch then looks like a small copy of the whole problem. **But this gives the wrong answer!** The statement says the direction carries over. In Example 1 the lift ends batch 1 moving down at level 2. The real lift goes down to 1 first; the wrong program goes up to 3 and 7 first and comes back to 1. It prints 20 instead of 16. The fix is to keep `direction` outside the batch loop and never reset it.

**Wrong turn 2: an `int` distance.** Example 2 already breaks it: 2999999997 does not fit, and the `int` prints -1294967299. The level values themselves fit in an `int`, which makes the bug easy to miss: every single move is fine, only the sum overflows. In C++, `long long dist = 0;` and `llabs(v - pos)`. In Java, `long dist = 0;`. Careful in C++: if `v` and `pos` are `int`, then `v - pos` is computed in `int`. Here that is safe (the difference is below 10^9), but it is a habit worth keeping to store levels as `long long` too.

**Wrong turn 3: a stop for every request.** If you sort the requests but forget rule 6, a level asked twice gives 2 stops. In Example 1 the output becomes `6 8 2 1 3 3 7`. The distance is still right (the second stop at 3 is a move of 0), which is why this bug is sneaky: only the list of stops is wrong. Remove repeats right after sorting: `unique` plus `erase` in C++, a check against the previous element in Java, `set` in Python.

> **Note:** Each wrong turn skips exactly 1 rule of the checklist: rule 7, rule 8 and rule 6. Before you submit a simulation, read the checklist again and point at the line of code that handles each rule. A rule with no line of code is a bug.

**C++.** Read with `cin` after `ios::sync_with_stdio(false)`. Sort with `sort`, remove repeats with `levels.erase(unique(levels.begin(), levels.end()), levels.end())`. Build the 3 groups into 1 vector with a small lambda `add` that appends a part. The distance is `long long`. Build the output in 1 `string`.

**Java.** Read bytes with a `DataInputStream` and a `readLong` helper. Sort a `long[]` with `Arrays.sort`, which is fast on primitives. Skip repeats while you copy: a level is new when it differs from its neighbour. Use 2 static helpers, `addAbove` and `addBelow`, so the 2 directions are written once each. The distance is `long`.

## Writing The Solution

Before typing, check:

- Is `direction` set to up once, **before** the batch loop?
- Are repeats removed inside each batch, but **not** across batches?
- Is the current level served before anything else?
- Is the distance a 64-bit variable?

[[code-tabs]]

All 5 versions do the same thing for each batch: sort, remove repeats, build the order (here, then the side ahead nearest first, then the other side nearest first), and walk it. On each step the direction flips if the move goes against it, the distance grows, and the stop is recorded. At the end the distance and the stops are printed, the stops on 1 line.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:lift-dry-run]]

In batch 1 the order is `6, 8, 2`. The stops at 6 and 8 go up, with the direction. The move to 2 goes down, so the lift turns first, and `direction` becomes -1. After batch 1, `pos = 2` and `dist = 9`. In batch 2 the order is `1, 3, 7`: the side below first, because the lift is moving down. The stop at 1 needs no turn. The move to 3 goes up, so the lift turns again. The final distance is 16.

The corner cases by hand:

- `5 1` with the batch `5 5 5 5 5`: the order is `5` only, distance 0.
- `7 2` with batches `[3]` and `[2]`: batch 1 turns down to reach 3; batch 2 keeps going down to 2; distance 4 + 1 = 5, no second turn.
- `1000000000 1` with the batch `[1, 1000000000]`: stop at 10^9 first, then turn and go all the way down: distance 999999999.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use levels from 1 to 12, so repeats and requests at the current level happen often. Our solution agreed on all 300. The "reset to up" version differed on 65 of them and the "stop per request" version on 156. The `int` version agrees on every small test; only the large tests with levels near 10^9 catch it.

> **Note:** A stress test with small numbers cannot catch an overflow. Add at least 1 big test on purpose, where the answer is clearly above 2^31: here, a lift that runs between level 1 and level 10^9 again and again.

**Time complexity:** O(sum of `k log k`). Each batch is sorted once, and every stop is walked once.

**Space complexity:** O(sum of `k`) for the stops we print.

Interesting observations:

- **Prove the shape before coding.** "The lift turns at most once per batch" turned a step-by-step search into 3 sorted groups.
- **The state is 2 numbers.** Only the level and the direction carry over between batches. Seeing that makes rule 7 hard to forget.
- **A sign test is cleaner than cases.** `(v - pos) * direction < 0` covers going up, going down and standing still in 1 line.

How we tested it:

- The brute force checked tiny batches with many repeats.
- Batches that start behind the lift catch the "reset to up" bug.
- A zigzag between level 1 and level 10^9 catches the `int` distance.
- Batches full of repeats catch the "stop per request" bug.
- 8·10^4 batches of 1 level, and 1 batch of 8·10^4 levels, check the speed.

Common mistakes:

- Resetting the direction at the start of each batch.
- Summing the distance in an `int`.
- Printing 1 stop per request instead of 1 per level.
- Skipping the stop at the lift's own level.
- Serving the other side farthest first instead of nearest first.

Related problems in this chapter: `parking-gate-log` (another simulation driven by a strict order of events) and `bus-route-load` (a vehicle that moves along a line and keeps a running total).

Interview follow-ups:

- **What if new requests can arrive while the lift is moving?** Then batches are not enough; keep 2 sorted sets (above and below the lift) and pick the nearest level ahead after every stop. A `set` in C++ or a `TreeSet` in Java gives that in O(`log n`).
- **What if the lift serves strictly in arrival order instead?** Then no sorting is needed; just walk the requests as given and add the distances. It is simpler and usually much longer.
- **What if we also need the time, with 1 second per level and 5 seconds per stop?** Add `5` for each stop to the same 64-bit total; the order of stops does not change.
- **What if there are 2 lifts?** Then a rule must say which lift takes each request, for example "the nearest lift moving towards it", and we simulate both lifts with their own state.

**Revision card:** state between batches: level and direction (start up). Per batch: sort, remove repeats, then here, the side ahead nearest first, the other side nearest first. Flip the direction on a move against it; add every move to a 64-bit distance. Traps: resetting the direction, an `int` distance, 1 stop per request.

**Find what carries over between rounds, keep it outside the loop, and let a 64-bit total add up the moves.**
