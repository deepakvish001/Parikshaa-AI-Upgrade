## Problem

**How do you tell every member of a line when members leave and join during the telling?**

```text
Input       Output
5           1
in loyal    2
in temp 1   2 33
call        1 1
call        no
out 2
```

The loyal member and the temp both hear call 1. The temp has had its one call and leaves.

## Understand The Problem

- A call goes to the line as it was when the call started.
- Numbers are never used again, and a replacement stands at the end.

> **Note:** sleeping is a state of one member, not of the board.

## Coming Up With The Solution

### Example 1: a relay in front

Join `relay 1` and then `loyal`: numbers 1 and 2. Call: both hear, member 1 leaves and member 3 joins behind 2. The next call reaches 2 and then 3, and member 4 joins behind 2.

**Why this example?** the line changes during every call, yet nobody is skipped or told twice.

### Brute force

Keep a list and search it for the number on every `out`. With 55000 members and 55000 such requests that is billions of comparisons.

### Optimal

Give each member an object with its own state: calls left and asleep or awake. The board holds them in a `LinkedHashMap`, which keeps joining order and removes by number in constant time. `call` first copies the values into an `ArrayList` and walks the copy, so removing and joining touch only the real line. That is at most 20 copies.

## Writing The Solution

Make one `Board`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) plus 20 walks over the line and the extra space is O(q).

Common mistake: removing from the list being walked; Java throws `ConcurrentModificationException`, or an index loop silently skips the next member.

**Never change the list you are notifying from; notify from a snapshot.**
