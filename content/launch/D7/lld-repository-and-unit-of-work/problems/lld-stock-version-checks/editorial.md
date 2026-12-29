## Problem

**Let several people change one item without locks, and never lose a change silently.**

```text
Input            Output
8                added
add soap 10      10 1
open ravi soap   10 1
open asha soap   saved
save ravi 8      conflict
save asha 7      8 2
show soap        done
take soap 3      5 3
show soap
```

Ravi and Asha start from the same version. The first write wins, the second is told, and Asha has to read again.

## Understand The Problem

- A snapshot is a memory of one moment: the amount and the version that it had then.
- `write` does not trust the caller; it compares versions itself.
- A conflict is a normal answer, not an accident. The caller decides whether to try again.

> **Note:** This is optimistic locking: assume that nobody interferes, and check at the moment of writing.

## Coming Up With The Solution

### Example 1: two sellers and one shelf of 20 bandages

The editor reads 20 at version 1 and wants to take 5. Before it writes, another seller sets 12, version 2. The write with version 1 fails. The second try reads 12, the step says 7, and version 3 is written.

**Why this example?** Writing 15 after the conflict would bring back bandages that are already sold.

### Brute force

Lock the item from reading to writing. Nobody loses work, but one person who goes for tea stops the whole shop.

### Optimal

The store keeps a version for each item and compares it in one place, `write`. The editor knows only the interface `Store` and repeats read, step, write as one block. The step is an object, so it can be asked again on a fresh amount. The number of tries is limited, so a busy item gives an answer and not an endless loop.

```text
   StockEditor -----------> «interface» Store
   change(name, step)         add, read, write
       |                        ^          ^
       v                        |          |
   «interface» Step        StockStore <-- BusyStore
     next(amount)            |            (the program's)
        ^     ^              | hands out
        |     |              v
      Take  Double         Snapshot
   (the program's)         name, amount, version
```

## Writing The Solution

Make one `StockEditor`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t) for a change with t tries and the extra space is O(n) for n items.

Common mistake: Comparing the amounts, or writing the first answer again after a conflict. The first misses a change that came back to the same number, the second loses the other person's work.

**After a conflict an old answer is worth nothing: read again and think again.**
