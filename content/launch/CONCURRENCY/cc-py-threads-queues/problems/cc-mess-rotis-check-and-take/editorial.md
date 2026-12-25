## Problem

**How do you stop two threads from taking the same rotis?**

```text
Input   Output
7 3     yes
3 5 4   no
        yes
        0
```

With 7 rotis, the request for 3 is served and 4 remain. The request for 5 is too big. The request for 4 takes everything, so 0 are left.

## Understand The Problem

- The count lives in the store, and you may only read and write it.
- A second request can arrive while the first one is in the middle of `take`.

> **Note:** the lock must be the same object for every call, so it belongs to the counter.

## Coming Up With The Solution

### Example 1: two windows, five rotis

There are 5 rotis and two requests for 3. Without a lock, the first reads 5 and passes the check. Before it writes, the second also reads 5 and passes. Both write 2, both say yes, and six rotis left a pot of five. With a lock the second waits, then reads 2 and says no.

**Why this example?** each request alone looks fine, and only the gap between reading and writing breaks it.

### Brute force

Serve requests one at a time in a single thread. It is correct and cheap, but the mess has several windows, so the calls really do come from several threads.

### Optimal

Create one `threading.Lock` in `__init__`. In `take`, enter `with self.lock:` before reading the store, and leave only after writing. The `with` block also releases the lock when you return `False` early. Now reading, checking and writing form one step that no other call can split.

## Writing The Solution

Make one `RotiCounter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: locking only the write, so the check is made on an old number; or writing `with threading.Lock():` inside the method, which builds a new lock that nobody else ever holds.

**Whatever you checked must still be true when you act, so check and act under one lock.**
