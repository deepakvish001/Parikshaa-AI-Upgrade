## Problem

**Keep scans that many groups read, each from its own place, and let a group go back after a crash.**

```text
Input            Output
11               1 0
2                0 0
join track old   1 1
add a s1         s1 s3
add b s2         -
add a s3         1 2
join bill new    s4
read track 1 5   s4
read bill 1 5
add a s4
read bill 1 5
read track 1 5
```

`track` reads `s1` and `s3`, yet nothing leaves the log. `bill` joined later with `new`, so its place in partition 1 was 2 from the start, and `s4` is its first scan.

## Understand The Problem

- A partition is a list that only grows. The offset is simply the index in it.
- A group is nothing but numbers: where it reads, and what it has surely finished.
- Order holds inside one partition only. That is why all scans of one key go to one partition.

> **Note:** The read position lives in the memory of the group's program. The saved position is what is left when that program dies.

## Coming Up With The Solution

### Example 1: a group that crashes early

One partition holds 3 scans when `sms` joins with `new`: read 3, saved 3. Two more scans come, and `sms` reads one: read 4, saved 3. It crashes: read is 3 again, and the lag is 5 - 3 = 2.

**Why this example?** If `join` had saved nothing, the restart would have to choose a place anew. The end of that moment is 5, and 2 scans would be lost.

### Brute force

One flat list and sets of finished scans give the same answers. Each call walks all scans, and each group remembers every scan it ever read.

### Optimal

Keep one list for each partition and two lists of offsets for each group. `read` cuts a piece out of the partition from the read position and moves it by the number of scans it found, not by `limit`. `commit` and `restart` copy one list of offsets over the other. Copy the list itself: with two names for one list, a read would save by accident.

## Writing The Solution

Make one `Log`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) to append, O(limit) to read, O(parts) for the rest and the extra space is O(scans + groups · parts).

Common mistake: Saving the position while reading. It looks safe as long as nothing breaks, but after a crash the scans that were in work are skipped, and nobody notices.

**A log keeps the messages, a group keeps only its place in them.**
