## Problem

**How do you always find the next job while jobs are added, changed and cancelled by name?**

```text
Input          Output
6              yes
add sow 2      yes
add mow 5      yes
change sow 5   sow
run            1 sow
done 1         mow
run
```

`sow` moves up to 5 and, having come before `mow`, runs first. The list taken at the start shows it.

## Understand The Problem

- Priority decides first, arrival order second.
- Changing a priority is not a new arrival.

> **Note:** The done list is read through the same object all the time.

## Coming Up With The Solution

### Example 1: a job moved up

Add `dig` with 3 as job 1 and `cut` with 8 as job 2. The order is cut, dig. Change `dig` to 8. It is removed and put back as 8 with number 1, so the order is dig, cut. A run takes `dig`, and the done list now has one name.

**Why this example?** the old arrival number decides the tie.

### Brute force

Keep one list and look through it for a name, and again for the best job. With 30000 waiting jobs and 30000 commands that is hundreds of millions of steps.

### Optimal

A `HashMap` from name to job finds any job at once. A `TreeSet` of jobs ordered by priority and arrival number gives the next job with `pollFirst()`. A job is never edited inside the set: remove it and add a new one. Return `Collections.unmodifiableList(finished)` so the caller sees new jobs but cannot edit them.

## Writing The Solution

Make one `Dispatcher`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: using a `PriorityQueue` and dropping only the name on cancel, so a stale job runs later.

**One collection to find, one to order, and keep them in step.**
