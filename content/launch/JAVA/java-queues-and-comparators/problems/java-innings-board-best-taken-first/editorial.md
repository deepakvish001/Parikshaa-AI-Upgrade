## Problem

**How do you keep a changing set of innings so that the best one can be taken out quickly?**

```text
Input            Output
5                anil
add ravi 40 30   ravi
add anil 55 50
add zoya 12 9
take
take
```

In the first sample the runs are 40, 55 and 12. The two takes give the two highest, anil and then ravi.

## Understand The Problem

- More runs is better, but fewer balls is better: the two keys point in opposite directions.
- The name decides only when both numbers are equal.

> **Note:** an empty board is a normal case, `take` returns `null` there.

## Coming Up With The Solution

### Example 1: one key up, one key down

Pin `amit 20 15`, then `bala 20 10`, then `chetan 8 4`. The runs key, reversed, puts amit and bala ahead of chetan. Between amit and bala the balls key, not reversed, puts bala first. So three takes give bala, amit, chetan.

**Why this example?** it needs both directions, so a single `reversed()` in the wrong place shows up at once.

### Brute force

Keep all innings in a list and search for the best one at every take. With 80000 commands that is hundreds of millions of comparisons, too slow.

### Optimal

A `PriorityQueue` keeps the item that is smallest by its comparator at the head, so make "better" mean "smaller". Start with `Comparator.comparingInt(runs)` and call `reversed()` at once: more runs now counts as smaller. Then add `thenComparingInt(balls)` and `thenComparing(name)`, which go the natural way. `offer` and `poll` cost the logarithm of the size, and `poll` returns `null` on an empty queue, which is just what `take` needs. In a lambda that is followed by `.reversed()`, write the parameter type, `(Innings x)`, or the compiler cannot work it out.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: writing `comparingInt(runs).thenComparingInt(balls).reversed()`. It reverses the balls too, so the slower batter wins a tie.

**`reversed()` turns around the whole chain before it, not the last key.**
