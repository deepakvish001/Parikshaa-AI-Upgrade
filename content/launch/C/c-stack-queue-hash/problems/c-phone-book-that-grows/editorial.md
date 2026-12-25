## Problem

**How do you keep a chained phone book quick while ids keep coming?**

```text
Input      Output
5          555 2
1 10 555   999 2
1 7 222    ids 2 buckets 1
2 10
1 10 999
2 10
```

Both ids fall into the single bucket, and 7 was added last, so it is at the head and 10 is second.

## Understand The Problem

- Only a new id changes the count, so only a new id can grow the table.
- The place of a node depends on the order of insertion and of moving.

> **Note:** the bucket of an id changes when `m` changes.

## Coming Up With The Solution

### Example 1: the first growth

Store 5, then 8, then 2 with one bucket. The third id makes the count 3, more than 2, so we build 3 buckets. The old list is 2, 8, 5. Moving 2 puts it in bucket 2. Moving 8 puts it at the head of bucket 2, before 2. Moving 5 puts it before 8. All three are in bucket 2 as 5, 8, 2.

**Why this example?** moving a list by pushing at the head turns its order around.

### Brute force

One list for everything is correct but slow. With 35000 ids, a single look-up may walk 35000 nodes, and many look-ups add up to hundreds of millions of steps.

### Optimal

Keep the bucket array on the heap. After a new node, compare the count with `2 * m`. To grow, allocate `2 * m + 1` empty heads, unhook each node in order, and push it at the head of its new list. Nodes are reused; only the old array is freed. Growth costs the number of ids, but it happens rarely, so the average cost stays small.

## Writing The Solution

Read the input, call `putNumber`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) on average and the extra space is O(n).

Common mistake: losing `next` by changing `p->next` before saving it.

**A hash table is fast only while its lists are short.**
