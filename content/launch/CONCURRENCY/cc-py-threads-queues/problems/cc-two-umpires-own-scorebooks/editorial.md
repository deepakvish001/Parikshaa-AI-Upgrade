## Problem

**How can many threads use one object while each sees only its own data?**

```text
Input     Output
1 4       1 4
a 1 1 4   2 10
a 1 1 6   1 4
u 1 1     1 4
s 1 1
```

There is one umpire. The book grows to two balls with 10 runs, `undo` takes away the 6, and showing it again changes nothing.

## Understand The Problem

- What a thread sees depends on the thread, the book and nothing else.
- A seat number or a thread name does not identify an umpire for good.
- `undo` on an empty book does nothing.

> **Note:** two scorebooks need two separate local objects.

## Coming Up With The Solution

### Example 1: a change on seat 1

The umpire of seat 1 writes a 4. They leave and their thread ends; a new thread named `umpire-0` starts. It asks the book for its list, finds no attribute in its own space, and makes an empty one.

**Why this example?** the data died with the thread, although the name lives on.

### Brute force

Keep a dict from seat and book to a list and delete entries when an umpire changes. It works only because the program tells you about the change; inside the class you are never told.

### Optimal

`threading.local()` returns an object whose attributes are stored per thread. Put one in every `Scorebook` in `__init__`. A helper checks `hasattr(self.mine, "balls")` and makes the list on first use, so every thread gets its own. When a thread ends its values go with it, and a later thread starts clean.

## Writing The Solution

Make one `Scorebook`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * q) and the extra space is O(q).

Common mistake: setting `self.mine.balls = []` only in `__init__`, which gives the list to the creating thread alone; the umpires then get `AttributeError`.

**Thread-local data belongs to the thread, not to its name.**
