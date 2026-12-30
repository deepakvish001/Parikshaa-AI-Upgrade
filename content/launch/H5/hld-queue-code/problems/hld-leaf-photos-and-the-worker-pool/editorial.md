## Problem

**At each tick choose the pool's size, hand out photos by urgency and age, and let spare workers go without disturbing busy ones.**

```text
Input         Output
13            2 b c
10 2 1 3 20   2 -
add 0 a 1     2 a
add 0 b 5     1 c
add 1 c 4
tick 1
add 30 d 3
tick 30
done 31 1
tick 31
done 32 2
crash 33 1
tick 33
done 34 1
```

The first tick has 3 photos for `per` 2, so the pool grows to 2. Photo `a` with urgency 1 loses at first, but by 31 it has gained 3 for its age and beats the newer `d`. The crash at 33 costs `c` its worker, not its age.

## Understand The Problem

- Growing is quick, because people wait. Shrinking is slow, because the next wave may be near.
- The size counts busy and idle workers together. A crash lowers it, and only a tick can raise it.
- A photo that comes back from a crash is the same old photo.

> **Note:** Right after a crash the size can be below `low`. The next tick mends that, and it counts as a growth.

## Coming Up With The Solution

### Example 1: a pool that may not shrink yet

Take `per` 1, `low` 1, `rest` 10. At 0, 2 photos wait: the size becomes 2. Both are done at 3. A tick at 5 wants 1, but the growth is only 5 seconds old: size 2. At 7, 2 new photos come and find 2 workers ready. Without the rest a new worker would have been needed again.

**Why this example?** Starting a worker costs time in real life. The rest keeps the pool from paying that price for each small wave.

### Brute force

Give every worker a slot in a list and sort all waiting photos at each tick. It is easy to believe, but with 2000 photos it sorts the same line again and again.

### Optimal

Keep the size, the time of the last growth, and 2 dictionaries: waiting and held. Work out `want` once at the start of the tick. Take the highest score while someone is idle. In step 3 the new size is the larger of `want` and the number of held photos: that one line keeps every busy worker.

## Writing The Solution

Make one `LeafDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(waiting photos) for each photo handed out and the extra space is O(photos in the system).

Common mistake: Shrinking before the hand-out. With 3 idle workers, 2 photos and `per` 2, `want` is 1. Shrinking first leaves 1 worker, and 1 photo waits although somebody was free. Handing out first uses 2 workers, and only the third leaves.

**Let age lift the forgotten, grow at once, shrink with patience, and never take a worker from its work.**
