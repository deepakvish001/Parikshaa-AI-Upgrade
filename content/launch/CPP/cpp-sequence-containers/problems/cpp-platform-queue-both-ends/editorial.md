## Problem

**How do you keep a limited line where people can join and leave at both ends?**

```text
Input   Output
2 6     1 1
1 1 5   1 2
1 1 6   0 2
1 1 7   6 2
1 2 8   8 1
1 3     5 0
1 4
```

The line of two fills with 5 and 6, so 7 is refused. Urgent 8 pushes out 6. Serving removes 8, and giving up removes 5.

## Understand The Problem

- `joinBack` can fail, `joinFront` never does.
- A push-out happens only when the line is full.
- Each window object owns its own line.

> **Note:** reading `front()` or `back()` of an empty deque is undefined behaviour.

## Coming Up With The Solution

### Example 1: an urgent passenger in a full line

Let `cap` be 3 and the line 1, 2, 3. `joinFront(9)` sees a full line, saves the back token 3, pops it, and pushes 9 in front. The line is 9, 1, 2 and the call returns 3. A `serve` then returns 9, and a `giveUp` returns 2.

**Why this example?** both ends change in one call.

### Brute force

Use a vector and `insert(begin())` or `erase(begin())`. It gives the right answers, but each front operation moves every element.

### Optimal

`std::deque` is made for this: adding and removing at either end takes constant time. Keep the deque and `cap` as members, so every object has its own. Each method is then a few lines: test for full or empty, read the end you need, and pop it.

## Writing The Solution

Make one `WindowQueue`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: popping an empty deque, sharing one `static` line between objects, or pushing first and then removing the wrong end.

**When both ends move, reach for a deque.**
