## Problem

**Bring back the exact sums from a log whose last record may be torn.**

```text
Input             Output
10                50
add 1 ravi 120    0
add 12 meena 50   restart 4
done 12           50
owes meena        0
owes ravi
add 13 meena 30
done 13
crash 8
owes meena
owes ravi
```

After the crash the disk has four whole records and `7:done 1`. The number says 7 characters, 6 are there, so it is cut off. Bill `13` has no `done` and does not count.

## Understand The Problem

- The `done` record is the moment of truth: with it all lines of the bill count, without it none.
- A torn record can look quite healthy, so its words alone prove nothing.
- Lines of a lost bill stay in the log and do no harm.

> **Note:** The memory is only a copy. Everything in it can be made again from the disk.

## Coming Up With The Solution

### Example 1: why the torn record is cut off

The disk has `add` and `done` of bill 5, and then half a record. Suppose we only skip that half. The shop writes bill 6 behind it. At the next start we read up to the bad record and stop: bill 6 is lost, although it was written in full.

**Why this example?** One start with a torn record looks fine in both designs. The harm shows only at the second start.

### Brute force

Search the whole log for complete bills at each question. With 3000 lines this works, but a shop with years of bills would read them all for one customer.

### Optimal

Keep the totals, and the waiting lines of each open bill. One method plays a record's text: `add` lets a line wait, `done` moves the lines of its bill into the totals. A running shop appends and then plays; a start plays every whole record and cuts the rest.

## Writing The Solution

Make one `UdhaarBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, O(records) at a start and the extra space is O(records).

Common mistake: Trusting a record because it can be read. Half of `done 13` is `done 1`, a perfect order to complete another bill.

**Write first, count only what is committed, and let the length say where the truth ends.**
