## Problem

**How do you write a subject whose observers may leave while they are being told?**

```text
Input   Output
4 5     no
1 2     90 1 2 1
1 1     91 1 2
1 2
3 90
3 91
```

Riders 2 and 1 joined in that order, and the second join of 2 did nothing. Both hear train 90; rider 1 is odd and leaves, so train 91 reaches only rider 2.

## Understand The Problem

- The board knows its riders only as `Watcher`; it never asks who is odd.
- Joining order must be kept, and a rider who leaves and joins again goes to the end.

> **Note:** `hear` calls `leave` while `announce` is still running.

## Coming Up With The Solution

### Example 1: three odd riders and one even

Riders 3, 4 and 5 join. The board copies its list to `3 4 5` and walks the copy. Rider 3 hears and leaves; the board shrinks but the copy does not. Rider 4 hears and stays. Rider 5 hears and leaves. The next train reaches only rider 4.

**Why this example?** the board changed twice during one announcement, and nobody was skipped.

### Brute force

Keep the riders in a list. It works, but every join and leave searches it, and a copy-on-write list also copies it; with 45000 riders and as many changes that is billions of steps.

### Optimal

A `LinkedHashSet` remembers the order of insertion and still adds, finds and removes in constant time. Adding a member again changes neither the set nor the order, which is what `join` needs. For `announce`, make a copy first and loop over the copy, so a rider may leave safely. The copy costs one step per message, and the messages are limited.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + messages) and the extra space is O(n).

Common mistake: looping over the set itself. The first rider who leaves makes the next step of the loop throw.

**Tell a snapshot, change the real list.**
