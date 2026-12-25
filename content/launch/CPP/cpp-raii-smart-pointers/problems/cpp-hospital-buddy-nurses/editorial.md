## Problem

**How can two nurses know each other without keeping each other alive?**

```text
Input      Output
2 6        1 1
join 1     2 2
join 2     1 2
pair 1 2   2 2
ask 1      0 1
leave 2    0 1
ask 1
```

Both nurses are alive while they hold their posts, and `ask 1` answers 2. After `leave 2` the last owner of nurse 2 is gone, only one nurse exists, and the answer is 0.

## Understand The Problem

- Only posts and `onCall` should own a nurse.
- A nurse held by `onCall` has left her post but still exists, so her buddy still sees her.

> **Note:** the second number catches a cycle: a leaked nurse stays in the count.

## Coming Up With The Solution

### Example 1: a change of buddies

Nurses 1, 2 and 3 take three posts, and 1 and 2 are paired. Now `pair 3 1` runs. First the old link of nurse 3 is cleared (she has none), then that of nurse 1, which also clears nurse 2. Then 3 and 1 point at each other. `ask 2` gives 0 and `ask 1` gives 3.

**Why this example?** a new pair must also free the buddy who was left behind, not only write two new links.

### Brute force

Keep a table from nurse id to buddy id and, on every `ask`, search all posts and `onCall` for that id. It is slow and repeats what the smart pointers already know.

### Optimal

If `a` holds a `shared_ptr` to `b` and `b` holds one to `a`, neither count can reach zero: this is a reference cycle, and the memory is lost. A `weak_ptr` link does not count, so a nurse dies when her post and `onCall` let go. `lock()` then returns an empty pointer to her buddy. Before pairing, lock each nurse's old buddy, reset that buddy's link and her own, and only then join the two.

## Writing The Solution

Make one `Nurse`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: writing the two new links and forgetting that an old buddy still points here.

**Links that only know, not own, must be weak_ptr.**
