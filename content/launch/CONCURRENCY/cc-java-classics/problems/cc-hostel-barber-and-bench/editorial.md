## Problem

**How do a sleeping barber and students with a small bench hand work to each other so that each student leaves only after his own cut?**

```text
Input   Output
3 6     chair 4
C 4     chair 4
C 9     chair 9 done 4
D       chair 9
C 2     chair 2 done 9
D       chair - done 2
D       served 3
```

In sample 1 student 4 is in the chair while 9 waits on the bench. The first `D` releases 4 only, and 9 moves to the chair. Student 2 then waits behind 9 and is cut last.

## Understand The Problem

- The chair is separate from the bench, so `k + 1` students can be in the shop.
- `visit` returns `false` without waiting, and `true` only after `done()` for that id.

> **Note:** "Longest waiting first" means a queue, not a stack.

## Coming Up With The Solution

### Example 1: one bench seat, three students

Student 7 arrives, sits, and the barber takes him. Student 8 sits on the bench. Student 9 sees one person on the bench, which equals `k`, and leaves. `done()` puts 7 in the finished set; 7 wakes, finds his id and returns `true`, while 8 wakes, does not find his id and sleeps again.

**Why this example?** Every sleeper is woken, but only the right one goes on.

### Brute force

Students check a flag in an empty loop. The answer is right, but the loop burns a processor core for every waiting student.

### Optimal

Use one monitor. The bench is a queue of ids, the chair holds one id, and a set holds finished ids. `visit` refuses when the queue has `k` ids, else joins the queue, wakes the barber and loops until its id is finished. `call` loops while the queue is empty and the shop is open. `done` adds the chair's id to the set and wakes all. `close` sets a flag and wakes the barber, who drains the queue first.

## Writing The Solution

Make one `BarberShop`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(k).

Common mistake: Waking one thread with `notify()` and hoping it is the right student. It may be another one, who goes back to sleep while the right one never wakes.

**Each waiter needs a condition that only his own event makes true.**
