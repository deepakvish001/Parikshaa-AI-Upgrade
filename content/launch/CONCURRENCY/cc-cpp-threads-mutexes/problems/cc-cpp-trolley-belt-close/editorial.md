## Problem

**How do you build a belt of limited size that can be closed while threads are waiting on it?**

```text
Input           Output
1               3 24 ok 2 2 1
2 1 1 3 7 8 9
```

One loader and one porter carry 7, 8 and 9 in order, sum 24. With no porter the belt takes only two, the third loader call returns `false` after the close, and two parcels are still taken out. The one waiting porter gets `false`.

## Understand The Problem

- The first two numbers and the word come from the normal day.
- The next two come from the closed full belt, and the last from the empty belt.

> **Note:** with several loaders, which parcels get in is open, but how many is not.

## Coming Up With The Solution

### Example 1: closing a full belt

Take room for one and two loaders. Loader A puts a parcel on and returns. Loader B finds the belt full and sleeps. Now `close` runs and wakes B, who sees the flag and returns `false`. Later a porter calls `pop`: the belt is closed but not empty, so the porter gets the parcel. The next call finds it empty and returns `false`.

**Why this example?** it needs both rules, refusing new parcels and keeping old ones.

### Brute force

Guard a plain queue with a mutex and let threads loop until something changes. It burns the processor and still needs an answer for when the day ends.

### Optimal

Keep the queue, a `closed` flag, one mutex and two condition variables, one for room and one for goods. `push` waits for room or the close, and refuses if closed. `pop` waits for goods or the close, and gives up only if the queue is empty. Each success wakes one thread on the other side. `close` changes the answer for everyone, so it calls `notify_all` on both.

## Writing The Solution

Make one `ParcelBelt`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(cap).

Common mistake: returning `false` from `pop` as soon as `closed` is set, which throws away what is on the belt.

**Close means no new work, not no work.**
