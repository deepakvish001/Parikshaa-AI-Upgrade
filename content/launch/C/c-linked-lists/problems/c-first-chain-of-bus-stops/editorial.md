## Problem

**How do you grow a chain of nodes at its end and count it?**

```text
Input   Output
4       2: 12 15
1 12    2: 40 41
2 40
1 15
2 41
```

Route 1 receives 12 and then 15, so its chain is 12 then 15. Route 2 receives 40 and 41 in the same way. Each line starts with the count.

## Understand The Problem

- The two routes are two separate chains with two head pointers.
- A new code is always the last one of its route.

> **Note:** `add_stop` returns the head because the first insertion changes it.

## Coming Up With The Solution

### Example 1: three stops on one route

Start with `head = NULL`. Adding 8 makes a node and returns it as the head. Adding 3 makes a second node; the walk stops at 8, whose `next` is `NULL`, and links 3 there. Adding 6 walks past 8, stops at 3 and links 6 after it. Counting visits 8, 3 and 6, so it returns 3.

**Why this example?** it shows both cases, the empty chain and the chain with a last node to find.

### Brute force

Walk from the head to the last node for every new code. With at most 2000 codes that is about two million steps in the worst case, which is fine.

### Optimal

Ask `malloc` for one `struct Stop`, fill `code`, and set `next` to `NULL`. If the chain is empty, the new node is the answer. Otherwise move a pointer while `p->next != NULL`, write `p->next = fresh`, and return the old head. Counting is the same walk with a counter that moves while `p != NULL`. Keep no global or static tail: there are two chains, and each must be found from its own head.

## Writing The Solution

Read the input, call `add_stop`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: forgetting to set `next` of the new node, so the walk runs into a random address.

**A list is just a head pointer and nodes that each point to the next, ending in `NULL`.**
