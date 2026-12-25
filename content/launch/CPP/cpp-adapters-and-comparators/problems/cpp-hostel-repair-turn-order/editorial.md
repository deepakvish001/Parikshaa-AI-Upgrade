## Problem

**How do you tell a `priority_queue` of your own struct which request comes out first?**

```text
Input   Output
7       3
1 2 3   2
1 4 1   1
1 4 0   -1
2
2
2
2
```

Three requests arrive. Requests 2 and 3 have the higher level, and request 3 is on the lower floor, so the calls print 3, 2 and 1. The fourth call finds an empty queue and prints `-1`.

## Understand The Problem

- `id` is the order of writing, so no two requests are fully equal.
- A new request can arrive between two calls and go straight to the top.

> **Note:** the comparator answers "is `a` served after `b`?", which reads backwards compared with `sort`.

## Coming Up With The Solution

### Example 1: each key decides once

Take requests (level 2, floor 6), (level 2, floor 1) and (level 3, floor 9) with ids 1, 2 and 3. Request 3 wins on level. Requests 1 and 2 share the level, and floor 1 beats floor 6, so the order is 3, 2, 1. A fourth request (level 2, floor 1) would follow request 2 because of its larger id.

**Why this example?** it shows that a later key matters only when all the earlier ones are equal.

### Brute force

Keep the requests in a `vector` and scan all of them for the best one at every call. It gives the right answers but walks the whole list each time.

### Optimal

`priority_queue` takes three template arguments: the element type, the container and the comparator type. The comparator is a struct with `operator()`. The top is the element for which no other is "greater", so returning `true` means `a` sinks below `b`. Write one line for each key: if the levels differ, decide by level; otherwise if the floors differ, decide by floor; otherwise decide by id. For "higher first" write `<`, for "smaller first" write `>`.

## Writing The Solution

Make one `ServeLater`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: writing the signs as for `sort`, which puts the least urgent request on top.

**In a heap comparator, `true` means "goes later".**
