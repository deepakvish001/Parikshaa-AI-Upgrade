## Problem

**How do you read several endless sorted streams as one sorted stream?**

```text
Input         Output
2 5           0 temple
temple 0 10   5 bazaar
bazaar 5 5    10 temple
              10 bazaar
              15 bazaar
```

The temple box is due at 0, 10, 20 and the bazaar box at 5, 10, 15. At minute 10 both are due, and the temple box was listed first.

## Understand The Problem

- Every stream rises on its own, so its smallest unused pair is always its next one.
- Only the first `m` pairs are taken, so nothing may be read to the end.
- A shared minute follows the list, not the alphabet.

> **Note:** you return an iterable; a generator or a merge object is fine.

## Coming Up With The Solution

### Example 1: two paces with a tie

Take `pin` every 3 minutes and `oak` every 2, both from 0, with `pin` listed first. The heads are 0 and 0, so pin goes, then oak. The heads are now 3 and 2, so oak at 2, then pin at 3, then oak at 4. At minute 6 both are due again and pin goes first, although oak comes earlier in the alphabet.

**Why this example?** it shows that the tie is settled by the place in the list.

### Brute force

Hold the next pair of every stream and scan all `k` of them for each output line. With 1000 boxes and 20000 lines that is 20 million looks.

### Optimal

`heapq.merge` keeps one pair from each stream in a heap. It gives the smallest, then reads just one more pair from that stream. So endless streams are no problem and each line costs about `log k`. Without a `key` it would compare whole pairs, so names would settle ties. With `key=lambda pair: pair[0]` only the minute is compared, and equal minutes keep the order of the arguments.

## Writing The Solution

Read the input, call `timetable`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log k) and the extra space is O(k).

Common mistake: calling `sorted` or `list` on a stream, which never returns.

**Sorted inputs do not need sorting again, only merging.**
