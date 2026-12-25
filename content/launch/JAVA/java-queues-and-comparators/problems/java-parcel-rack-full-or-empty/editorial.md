## Problem

**How do the two families of queue methods differ when a rack is full or empty?**

```text
Input           Output
1 2 4           true
add 1 book      false
offer 1 shoes   book
peek 1          NoSuchElementException
remove 2        1 0
```

Rack 1 has room for one parcel, so the second one is refused with `false`. Rack 2 has nothing, so `remove` cannot give a parcel and throws.

## Understand The Problem

- `add`, `remove` and `element` report a failure by throwing.
- `offer`, `poll` and `peek` report it by the value they return.

> **Note:** a refused parcel never enters the rack.

## Coming Up With The Solution

### Example 1: one small rack

A rack with `cap` 1 gets `add soap`, which returns `true`. `add rope` throws `IllegalStateException`. `poll` returns `soap`. A second `poll` returns `null`, but `remove` at the same moment would throw `NoSuchElementException`.

**Why this example?** the same situation gets two different answers, depending only on the method.

### Brute force

Keep an `ArrayList`, compare its size with `cap` and write each empty case with `if`. It works, but `remove(0)` shifts every parcel that stays, and it is easy to mix up which method throws.

### Optimal

An `ArrayDeque` already has `remove`, `poll`, `element` and `peek` with exactly these behaviours, so each of them is one line. It has no size limit, so `offer` checks `size() >= cap` and returns `false`. `add` calls `offer` and throws `IllegalStateException` when the answer is `false`, so the capacity rule is written once.

## Writing The Solution

Make one `Rack`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(cap).

Common mistake: using `peek` where `element` is meant, or `remove` where `poll` is meant: they look the same until the rack is empty.

**add, remove, element throw; offer, poll, peek answer.**
