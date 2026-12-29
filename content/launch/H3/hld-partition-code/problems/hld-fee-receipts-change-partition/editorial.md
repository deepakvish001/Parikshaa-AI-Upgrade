## Problem

**Keep each receipt on the partition that its code and the present count give, and list who moves when the count changes.**

```text
Input      Output
11         f1 1
3          f2 1
put f1     f3 0
put f2     f4 0
put f3     f5 2
put f4     loads 2 2 1
put f5     f1 1 -> 3
loads      f3 0 -> 2
resize 4   f4 0 -> 1
loads      f5 2 -> 3
put f6     moved 4 of 5
put f1     loads 0 2 1 2
           f6 3
           f1 3
```

`f1` has the code 1987. With 3 partitions it lives on 1, with 4 on 3. The code never changes, only the remainder does.

## Understand The Problem

- The place of a receipt is worked out, not looked up. That is why hashing needs no big table of places.
- The same rule must be used by readers and writers, from the moment of the change.
- The list that `resize` returns is work: each line is a row copied from one machine to another.

> **Note:** Going from 3 to 6 partitions is kinder. The remainder either stays or grows by 3, so about half the receipts stay.

## Coming Up With The Solution

### Example 1: one receipt, three sizes

Take a code of 25. With 4 partitions it is on 1, with 5 on 0, with 6 on 1 again. Partition 4 was added, and yet this receipt went to an old one.

**Why this example?** It shows that plain modulo mixes all partitions. Receipts do not only flow to the new one.

### Brute force

Keep a list of keys and work out both remainders whenever someone asks. It is right, but each `put` looks through up to 2000 keys to see whether the receipt is new.

### Optimal

A dict holds the present partition of each key. `put` answers at once. `resize` goes over the keys, works out the new number from the code, and notes those that differ. The dict keeps the order of the first `put` by itself.

## Writing The Solution

Make one `Partitions`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for put, O(k) for resize and the extra space is O(k).

Common mistake: Taking the old partition number modulo the new count. The old number has lost most of the code: after a growth nobody would move, and a later read by the real rule would look in an empty place.

**Plain modulo is fine while the count is fixed; a count that changes moves nearly everything.**
