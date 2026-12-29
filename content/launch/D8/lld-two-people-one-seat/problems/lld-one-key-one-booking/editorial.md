## Problem

**Make a repeated request harmless while different requests run side by side.**

```text
Input             Output
6                 1
desk 5            1
book k1 meera 2   3
book k1 meera 2   0
left              2
book k2 ravi 4
book k2 ravi 3
```

`k1` is booked once and answers 1 both times. `k2` fails with 4 places and works with 3, because a failure is not kept.

## Understand The Problem

- The key says which request it is, and person and count show that it really is the same one.
- An old booking is answered from the entry, so a full hall does not matter to it.
- Places are taken before the payment and given back when it fails.

> **Note:** A request that may be sent again without a second effect is called idempotent.

## Coming Up With The Solution

### Example 1: key `m7`, sent twice for anu, with 2 places left

Both copies look up `m7` and get the same entry. The first locks it, takes 2 places and pays. The second waits at the entry. Meanwhile dev asks with `m8`, finds 0 places and hears 0 at once. Then the first writes receipt 9, and the second reads 9.

**Why this example?** It shows a copy that has to wait and a stranger who does not.

### Brute force

Hold one lock for all of `book`. It is right, but the whole town waits for one slow card.

### Optimal

The desk has a short lock for the table and the places. Each `Request` has a lock of its own, held during the payment. The table hands out a `shared_ptr`, so the entry stays the same for all copies.

```text
  phone 1 --+
  phone 2 --+--> BookingDesk ------------> «interface» Till
  phone 3 --+    - mutex: keys, places       charge(person, count)
                 book, left                          ^
                     | 0..*, by key                  |
                     v                       CashTill (the program's)
                   Request
                     - its own mutex
                     - person, count, receipt
```

## Writing The Solution

Make one `BookingDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log k) for a request and the extra space is O(k).

Common mistake: Writing the key down after the payment. Two copies then both find nothing and both pay.

**Note the key before the work starts, and let its copies wait for the answer.**
