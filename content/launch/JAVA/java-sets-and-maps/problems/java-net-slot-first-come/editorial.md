## Problem

**How can a book give every slot to its first player, answer `free` for the rest, and free a slot again?**

```text
Input           Output
4               asha 1
1 book 5 asha   asha 1
1 book 5 ravi   asha 1
1 who 5         true 0
1 cancel 5
```

asha books slot 5 first. The call for ravi changes nothing and still answers asha. After the cancel no slot is held, so the count is 0.

## Understand The Problem

- The key is the slot number and the value is the holder.
- A free slot is a slot with no key in the map.
- The two grounds are two objects with two maps.

> **Note:** `book` returns the holder after the call, which may be the new name or the old one.

## Coming Up With The Solution

### Example 1: cancel and book again

Book slot 8 for kiran: the key is missing, so it is written and the answer is kiran. Book slot 8 for dev: the key is there, nothing changes, the answer is kiran. Cancel slot 8: `remove` returns kiran, which is not `null`, so the answer is `true`. Now book slot 8 for dev: the key is missing again, so dev gets it.

**Why this example?** it shows that a cancel must remove the key, or dev could never get the slot.

### Brute force

Keep a list of pairs and walk through it for every command. With 20000 bookings and 20000 commands this reads hundreds of millions of pairs.

### Optimal

A `HashMap<Integer, String>` finds a slot in about constant time. `putIfAbsent` writes the name only when the slot has no holder, so the first booking stays. Then `get` reads the holder. Note that `putIfAbsent` itself returns the old value, which is `null` for a fresh slot, so do not return it directly. `getOrDefault` answers `free` without adding anything. `remove` returns the old value or `null`, and `size` is the number of held slots.

## Writing The Solution

Make one `SlotBook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: using `put` in `book`; the second player then silently replaces the first one.

**Let `putIfAbsent` protect the first owner, and `remove` the key to free it.**
