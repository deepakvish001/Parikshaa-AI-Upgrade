## Problem

**How do you call patients in order and also take calls back, latest first?**

```text
Input           Output
5               om
arrive lata 2   om
arrive om 7     om
serve
undo
serve
```

om has danger 7, so he is called, returns with `undo`, and is called once more.

## Understand The Problem

- Who is next depends on danger and arrival; which call to take back depends only on the order of calls.
- A returned patient keeps the old arrival time.

> **Note:** `serve` with nobody waiting is not a call and cannot be taken back.

## Coming Up With The Solution

### Example 1: the old place

ed arrives with danger 3 and is called. Then fay arrives with danger 3. The clerk says `undo`: ed waits again with arrival number 1, while fay has number 2. The next `serve` gives ed.

**Why this example?** if ed were added as a new arrival, fay would wrongly go first.

### Brute force

Keep the waiting patients in a list and search the whole list at every serve. With 40000 waiting that is far too slow.

### Optimal

Use two containers. A `PriorityQueue` holds waiting patients, ordered by danger reversed and then by an arrival number that is given once. An `ArrayDeque` holds the called patient objects. `serve` polls the queue and pushes the object on the stack. `undo` takes the top of the stack and offers that very object back, so its keys, and therefore its place, are the same as before. `ArrayDeque.poll` and `PriorityQueue.poll` return `null` when empty, which covers both `none` cases without extra tests.

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: using `offer` to record calls, which adds at the tail, and then taking from the head: the oldest call comes back instead of the latest.

**The heap answers "who is next", the stack answers "what did I do last".**
