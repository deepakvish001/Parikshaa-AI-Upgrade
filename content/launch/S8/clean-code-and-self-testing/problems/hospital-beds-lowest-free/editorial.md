## Problem

**Find the bed that every arriving patient finally got.**

```text
Input   Output
2 6     1 2 0 1
A 1
A 2
A 3
A 4
L 3
L 1
```

Patients 1 and 2 take beds 1 and 2. Patients 3 and 4 wait. Patient 3 gives up. Patient 1 leaves, so patient 4 takes bed 1.

## Understand The Problem

- A free bed exists only when the line is empty.
- A leaver is either in a bed or in the line.
- The answer lists arrivals, not beds.

> **Note:** When someone is waiting, a freed bed never enters the free set: it goes straight to the line.

## Coming Up With The Solution

### Example 1: two beds, used out of order

With 3 beds, patients 1, 2 and 3 fill them. Patient 3 leaves, then patient 1. Beds 3 and 1 are free. The next patient takes bed 1, not bed 3, and the one after takes bed 3.

**Why this example?** It separates lowest number from latest freed.

### Brute force

Search every bed for an empty one and delete leavers from the middle of the line. With 50000 beds and 50000 more events this is billions of steps.

### Optimal

Never used beds are handed out by a counter, and freed beds wait in a min-heap; a freed bed is always smaller than the counter. A queue holds waiting patients. A leaver without a bed is only marked. When a bed frees, pop marked patients from the front, then give the bed to the next one or push it into the heap.

## Writing The Solution

Read the input, call `assignBeds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-beds-lowest-free-run]]

The time complexity is O(q log k) and the extra space is O(k + q).

Common mistake: giving a bed to a patient who already left the line.

**Delete lazily: mark now, skip when you meet it.**
