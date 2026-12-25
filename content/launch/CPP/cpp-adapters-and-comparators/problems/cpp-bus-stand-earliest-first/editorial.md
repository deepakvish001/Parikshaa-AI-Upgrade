## Problem

**Which class always hands out the smallest waiting minute of one gate?**

```text
Input    Output
6        15 2
1 1 40   15
1 1 15   -1
3 1      40 1
2 1
2 2
3 1
```

Gate 1 receives 40 and then 15. The show prints `15 2`: the smallest minute and two buses. The call returns 15, gate 2 is empty and prints `-1`, and then only 40 is left at gate 1.

## Understand The Problem

- Buses arrive in any order, and calls come between the arrivals.
- Equal minutes are separate buses, so nothing may be merged.
- The two gates share nothing.

> **Note:** `top()` and `pop()` on an empty queue are not allowed, so check `empty()` first.

## Coming Up With The Solution

### Example 1: a small bus arrives late

A gate notes minute 12, then minute 30. A call returns 12. Now minute 7 is noted. The heap holds 30 and 7, and its top is 7, so the next call returns 7 and only after it 30. No sorting by hand was needed.

**Why this example?** the order had to stay right although a new value came in after a removal.

### Brute force

Keep all minutes in a `vector` and look for the smallest on every call. With 40000 lines the list can hold tens of thousands of minutes, and each call walks all of it.

### Optimal

A `priority_queue` is a heap: it keeps one extreme value on top and repairs itself after each `push` and `pop` in logarithmic time. By default the top is the largest. Giving `greater<int>` as the third argument, after the container `vector<int>`, makes it a min heap. Each board owns its own heap as a member, so two boards never mix. `call` reads `top()`, then calls `pop()`, which returns nothing.

## Writing The Solution

Make one `EarliestBoard`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: using the default `priority_queue<int>`, which calls the latest bus first.

**For the smallest first, say `greater<int>`.**
