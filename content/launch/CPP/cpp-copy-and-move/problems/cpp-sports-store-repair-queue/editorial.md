## Problem

**Which queue grows like a careful vector and survives a copy that throws?**

```text
Input   Output
3       1 1 0 1 7
1 0 7   2 2 0 2 7
1 0 8   1 1 1 0 5
2 1 5   7 8
        5
```

The queue starts with capacity 0, grows to 1 for the first bat and to 2 for the second, which moves the first one over.

## Understand The Problem

- Copies and moves are counted by the item types, so every extra one shows.
- A net may only be copied on growth, because its move gives no promise.

> **Note:** moving a net that is already in the queue and then throwing could not be undone.

## Coming Up With The Solution

### Example 1: a failed growth

A full queue of capacity 2 holds nets 4 and 5, and a copy of net 9 is added. The new array of 4 places is built aside. First net 9 is copied into place 2, then 4 and 5 are copied into places 0 and 1. Suppose the copy of 5 throws: the new array is deleted, the old one was only read, and the queue still holds 4 and 5 with capacity 2.

**Why this example?** nothing is replaced before the last risky step.

### Brute force

Allocate one more place at each full add. It is correct, but filling 30000 items transfers about 450 million of them.

### Optimal

Keep an array, its capacity, the front index and the size. To grow, double, put the new item at place `n` of the fresh array, then transfer item `i` from `(head+i) % cap` with `std::move_if_noexcept`. Only then delete the old array and set the front to 0. Placing the new item first keeps `add(front())` safe, and for bats it means a failed copy happens before any bat has left.

## Writing The Solution

Make one `LoanQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) on average and the extra space is O(n).

Common mistake: moving the old items first and then copying the new one; `front()` is then already empty.

**Do everything that can fail before you change anything.**
