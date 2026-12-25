## Problem

**How do you store a room for each roll number so that you search only a few records?**

```text
Input      Output
5 5        new
1 -7 101   new
1 8 102    3 2 8 -7
4 3        101
2 -7       absent
2 13       2 0
```

For five buckets, -7 gives the remainder -2, and adding 5 gives 3, the same bucket as 8. Roll 8 came later and sits in front. Looking up 13 walks the same chain and finds nothing.

## Understand The Problem

- Two rolls may share a bucket, so the chain must compare the whole roll.
- A roll is stored once; a second put changes its room.

> **Note:** the smallest int has no positive partner, so changing the sign of a roll is not safe.

## Coming Up With The Solution

### Example 1: three rolls in one chain

Take three buckets and put 3, 6 and 9. All have remainder 0, and each goes to the front, so the chain reads 9, 6, 3. Remove 6: the link inside node 9 now points to node 3, and node 6 is given back. The chain reads 9, 3.

**Why this example?** a node in the middle leaves without losing the node behind it.

### Brute force

Keep one long list and search all of it for every operation. With 2000 records that is up to 2000 steps each time, however many buckets you could have had.

### Optimal

The hash is the non-negative remainder of the roll by m, so one roll always lands in the same bucket. Search only that chain. A pointer to the link that leads to a node works for the first node and for the others: to remove, write the next node into that link. New nodes go at the front, which takes one step. Freeing the table frees each chain node by node and then the bucket array.

## Writing The Solution

Read the input, call `reg_put`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * L), where L is the chain length and the extra space is O(m + q).

Common mistake: using roll % m directly as an index, which is negative for a negative roll.

**Hash to a bucket, then compare the key itself inside the chain.**
