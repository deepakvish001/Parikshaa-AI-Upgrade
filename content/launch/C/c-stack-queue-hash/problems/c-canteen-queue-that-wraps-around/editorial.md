## Problem

**How do you keep a waiting line in a fixed array without ever moving anyone?**

```text
Input   Output
3 5     0
1 21    1
1 22    21
3       2
1 23    0
2 24    0 3
        24 22 23
```

21 and 22 take chairs 0 and 1. Serving 21 moves head to 1. Student 23 sits on (1 + 1) % 3 = 2, and the sick student 24 on the chair before the head, 0, which becomes the new head.

## Understand The Problem

- The answer to a join is a chair number, so the ring itself is part of the output.
- A full queue refuses joins at both ends.

> **Note:** an emptied queue does not go back to chair 0; head stays where the last serve left it.

## Coming Up With The Solution

### Example 1: a ring of four chairs

Start empty with head 0. A front join goes to chair 3 and head becomes 3. A back join goes to (3 + 1) % 4 = 0. Serve once: head moves to (3 + 1) % 4 = 0 and one student waits. Another back join takes chair 1.

**Why this example?** both kinds of wrapping happen: below 0 on the front join and above 3 on the back join.

### Brute force

Keep the line in order from index 0 and shift everyone on each serve or front join. The order is right, but each step costs as many moves as students.

### Optimal

Store only head and count. The student i places behind the front is on (head + i) % cap. Back join writes at i = count. Front join moves head one step back, adding cap first so the remainder stays non-negative. Serve reads at head and moves it one step on. Keeping count makes full and empty easy to tell apart, which head and tail alone cannot do.

## Writing The Solution

Read the input, call `queue_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per operation and the extra space is O(cap).

Common mistake: writing (head - 1) % cap, which gives -1 in C when head is 0.

**Move the marks, not the people, and wrap with the remainder.**
