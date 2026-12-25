## Problem

**Keep planned statuses in any order and tell what each person shows at a given time.**

```text
Input      Output
6          0
S 1 50 7   0
S 1 20 4   7
Q 1 60     1
C 1 50     4
Q 1 60     0
Q 1 10
```

The entry at 50 is added first and the one at 20 second. At 60 the answer is 7, and after cancelling 50 it becomes 4.

## Understand The Problem

- An entry is identified by person and time together.
- A question takes the latest entry not after the time, even if it was added first.
- `0` means no entry yet.

> **Note:** A sorted list is small and fast to search but inserting shifts items; a tree map costs more memory per entry and keeps every operation logarithmic.

## Coming Up With The Solution

### Example 1: three entries added out of order

Plan 9 at time 40, 2 at time 10, 5 at time 25. Sorted times are 10, 25, 40. At time 30 the floor is 25, so 5. Cancel 25, and the same question gives 2.

**Why this example?** The order of adding differs from the order of time, and a delete shows that the older entry comes back.

### Brute force

Keep a plain map per person and read all its times for each question. With 20000 entries and 20000 questions that is hundreds of millions of steps.

### Optimal

Keep each person's times ordered. To answer, find the first time larger than the asked one and step back once; if there is nothing before it, answer 0. A tree map does this and both changes in logarithmic time.

## Writing The Solution

Make one `StatusPlan`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:scheduled-status-messages-run]]

The time complexity is O(q log q) with a tree map and the extra space is O(q).

Common mistake: appending new times at the end and then binary searching, or using the first time not smaller and missing an entry at the exact moment.

**When keys come in any order and you need the floor, reach for an ordered map.**
