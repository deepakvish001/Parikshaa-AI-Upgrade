## Problem

**For each read, find a live replica that surely holds the reader's own last entry, and share the reads out evenly.**

```text
Input           Output
11              asha primary
2 20            binu replica 1
report 0 1 0    asha replica 2
report 0 2 0    binu replica 1
write 1 asha    asha replica 2
read 2 asha
read 2 binu
report 3 2 1
read 4 asha
read 5 binu
report 10 1 1
read 11 asha
```

`asha` writes entry 1, and until a replica reports 1 only the primary can show it. `binu` has written nothing and is never sent there.

## Understand The Problem

- A shop needs its own last entry, not the newest entry of all.
- A number says how far a replica has copied. It can only grow.
- The time of a message says that the replica was alive. It is a separate fact.

> **Note:** The router knows only what was reported. The replica may already be further; that is harmless.

## Coming Up With The Solution

### Example 1: a late message

Let `quiet` be 4. `asha` writes entry 1. Replica 1 reports 1 at time 1, and at time 5 an old message with 0 arrives. At 9 a read of `asha` still goes to replica 1: it holds entry 1, and it was heard 4 seconds ago. At 10 it has been silent too long.

**Why this example?** One message can be old news about the entries and good news about life. Two variables keep both.

### Brute force

Search all lines so far for each read. With 2000 lines that is thousands of steps for one read.

### Optimal

Keep the last number of each shop. For each replica keep the largest number, the time of the last message and the count of reads. A read walks over the replicas once, skips the silent and the late ones, and takes the least used. A strict `<` in that comparison gives the tie to the smaller number.

## Writing The Solution

Make one `Router`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per read, O(1) for the other calls and the extra space is O(n + shops).

Common mistake: Sending a shop to the primary for some fixed seconds after a write. When the lag is longer than that, the entry disappears again; when it is shorter, the primary works for nothing. The position is exact.

**Ask how far a copy has come, not how long ago the write was.**
