## Problem

**Decide whose video a free worker takes next, so that waiting depends on the number of customers and not on the size of the biggest one.**

```text
Input         Output
12            t1 big v1
2             t2 tara v4
add big v1    t3 big v2
add big v2    t4 nothing
add big v3    t5 big v3
add tara v4   t6 nothing
take t1
take t2
take t3
take t4
done t1
take t5
take t6
```

`big` sent 3 videos before `tara` sent one. In a common queue `tara` would wait for all 3. Here `big` goes to the end of the circle after `v1`, so `tara` is second.

## Understand The Problem

- Turns share the workers among customers. The cap stops one customer from holding all workers with long videos.
- A place in the circle is a promise only while work is waiting. Whoever has nothing to do cannot save a place.
- A crash is not the customer's fault: the video goes back to the front of its own queue, and the slot is free.

> **Note:** A customer at its cap keeps its place. It is only passed over for this one `take`.

## Coming Up With The Solution

### Example 1: a full customer keeps its place

Take `cap` 1. `a` has `p1` running and `p2` waiting, and stands first; `b` with `p3` stands behind it. A `take` passes over `a` and gives `p3`. Then `b` sends `p4` and joins at the end. `p1` is done. The next `take` gives `p2`: `a` is still first.

**Why this example?** If `a` had been moved when it was passed over, `b` would now get a second turn before `a` got one.

### Brute force

Keep all videos in one list with a stamp for each customer, and search everything at each take. That is up to 2000 looks to give out one video.

### Optimal

Keep 3 things: the queue of each customer, its running count, and the circle of customers that have work waiting. Put the rule for joining in one method, used by `add` and `crash` alike. Then the circle and the queues can never disagree, and `take` only walks past the few customers that are full.

## Writing The Solution

Make one `FairLine`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(customers) for take, O(1) for the rest and the extra space is O(waiting videos + customers).

Common mistake: One common queue with a cap on top. The worker then has to dig through hundreds of videos of the big customer to find one it may start, and the small customer waits as before.

**Fair means equal turns for customers, not equal turns for messages.**
