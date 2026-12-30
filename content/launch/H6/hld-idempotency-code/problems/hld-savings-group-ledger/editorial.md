## Problem

**Keep a book of transfers that stays right when the server dies around a save and the member sends the transfer again.**

```text
Input                    Output
7                        ok
move t1 bank sita 500    crash
crash after              ok
move t2 sita gauri 500   sita 0
move t2 sita gauri 500   gauri 500
balance sita             short
balance gauri            entries 4 sum 0
move t3 sita gauri 10
```

`t2` is saved, then the server dies before it can answer. The repeat must not move the money a second time, so the book holds 4 entries: 2 for `t1` and 2 for `t2`.

## Understand The Problem

- The sum of all entries is always 0. If it is not, half a transfer has been written.
- After a crash the member knows nothing. A crash before the save and one after it look the same from outside.
- `short` leaves no trace, so the same `id` can succeed later.

> **Note:** The balance in memory is only a copy. The disk is the book.

## Coming Up With The Solution

### Example 1: the same crash with 2 lines

Sita has 80 and gives 50 to Lata as `t9`. Suppose the entries are saved in 2 lines and the server dies after the first. The disk says Sita 30, Lata 0. The repeat finds `t9` on the disk and says `ok`. The 50 rupees are gone.

**Why this example?** Looking for the id cannot repair this. The id is there, but the work behind it is only half done.

### Brute force

Add up all entries of the disk for each question. That is right too, but with 2000 lines each answer reads the whole book.

### Optimal

Save one line with the id and both entries. At the start read all lines once, and build a set of ids and a sum for each name. In `transfer` look at the id first, then at the balance, then append, and change the memory last.

## Writing The Solution

Make one `Ledger`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call, O(q) after a crash and the extra space is O(q).

Common mistake: Asking for the balance first. The repeat of a transfer that took the last rupee then hears `short`, and the member sends the money again under a new id.

**Put the effect and the proof of the effect into one atomic save.**
