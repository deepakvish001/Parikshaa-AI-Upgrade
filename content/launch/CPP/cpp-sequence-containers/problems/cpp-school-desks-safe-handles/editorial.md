## Problem

**Which container lets the teacher keep a pointer to a student's marks while the row changes at both ends?**

```text
Input    Output
7        55
2 50     80
1 70     1
5 1 5    55
7 2
6 1 10
8 2
3
```

Slip 1 was taken before student 2 sat in front, yet it still reaches student 1, who is now at position 2. The change made by position is seen through slip 2 in the same way.

## Understand The Problem

- A slip is a pointer into your own storage, so your storage must not move the marks.
- Positions change when the front changes; a slip does not follow a position, it follows a student.

> **Note:** type 7 asks by position, type 8 by student.

## Coming Up With The Solution

### Example 1: two newcomers in front

Seat A at the back, take slip A. Seat B and then C at the front. A is now at position 3. Writing through slip A changes exactly what `seat(2)` reads, because the `int` itself never moved; only its index did.

**Why this example?** the index changes while the address does not, and that is the whole point.

### Brute force

A `list<int>` also keeps every pointer good, but to reach position `p` it walks `p` nodes. With 40000 students and 40000 questions about the middle that is about 800 million steps.

### Optimal

Think about what each container promises. A `vector` may copy all its elements to a bigger block on `push_back`, and every old pointer then points at freed memory. A `deque` stores its elements in fixed blocks: pushing at either end never moves an element, and popping at an end removes only that element. So pointers and references to the others stay valid, and `d[i]` is still constant time. Iterators of a deque are a different matter: a push makes them invalid, so keep pointers, not iterators.

## Writing The Solution

Make one `Row`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: handing out a pointer to a second copy of the marks; the copy and the seat then tell different stories.

**Before you keep a pointer into a container, know which operations leave it alive.**
