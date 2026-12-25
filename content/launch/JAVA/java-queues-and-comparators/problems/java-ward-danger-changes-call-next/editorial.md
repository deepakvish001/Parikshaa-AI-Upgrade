## Problem

**How do you always call the patient with the highest score while scores keep changing?**

```text
Input         Output
5             7
arrive 7 10   3
arrive 3 20
change 7 15
call
call
```

Patient 7 moves from 10 to 25 and passes patient 3, who has 20.

## Understand The Problem

- A change keeps the arrival time, so it affects ties only through the score.
- An id that was called or left can come again; that is a new visit with a new arrival time.

> **Note:** scores can pass the range of `int`.

## Coming Up With The Solution

### Example 1: an entry that looks right but is old

Patient 1 arrives with 5 and leaves. Patient 2 arrives with 5, then patient 1 arrives again with 5. The heap still holds the first entry of patient 1, older than everything. The map points to the new entry, so the old one is skipped and patient 2 is called.

**Why this example?** comparing scores alone would accept the old entry and call patient 1.

### Brute force

Keep the waiting patients in a map and search all of them at each call. That is quadratic.

### Optimal

A heap only compares items while it moves them in or out. If you edit a field of an item already inside, the heap does not know, and later answers are wrong. `remove` followed by `offer` is correct, but `remove` searches the whole array. Lazy entries are cheaper: every arrive and change offers a new object, and a `HashMap` stores the current object of each id. `call` polls, and accepts an entry only if it is the same object the map holds. `leave` just deletes from the map. Every entry is polled at most once, so the total work is small.

## Writing The Solution

Make one `Ward`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: updating the score inside the queued object and expecting the queue to sort itself again.

**Do not move what is in the heap; add the new truth and ignore the old.**
