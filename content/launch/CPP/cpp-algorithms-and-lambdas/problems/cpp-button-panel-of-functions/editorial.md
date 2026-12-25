## Problem

**How can one table hold many different actions, some with their own memory, and copy them safely?**

```text
Input      Output
2 7 5      9
add 1 4    10
press 1    12
count 2    14
press 2    final 14
copy 2 1
press 1
press 2
```

Button 2 holds a counter. After its first press it remembers one. The copy on button 1 starts from that memory and adds 2, and button 2, unchanged by that, also adds 2.

## Understand The Problem

- A button can be empty, and pressing it must not fail.
- A copy takes the counter as it is now, and then goes its own way.
- `restore` puts back every button, empty ones included.

> **Note:** `v` is never part of a save.

## Coming Up With The Solution

### Example 1: two counters drift apart

Let button 1 count, and press it twice from 0: the value becomes 1, then 3. Copy it to button 2. Press 2 once: it adds 3, giving 6. Press 1 once: it also adds 3, giving 9. Each counter moved on its own.

**Why this example?** a shared counter would have added 4 the second time.

### Brute force

A copy can be built as a new lambda that calls the old action. The answers are right, but copying back and forth makes chains thousands of calls deep, and each further copy duplicates the whole chain: about `q * q` work.

### Optimal

`std::function<long long(long long)>` can hold any callable with that signature: a lambda capturing `x` for add and multiply, a function pointer for negate, a struct with `operator()` and a counter member for the counting button. An empty one tests as `false`, so check it before calling. Assigning one `std::function` to another copies the stored object, counter included. So `copyButton` is one assignment, and `save` and `restore` assign the whole vector.

## Writing The Solution

Make one `Panel`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: making the counter `static` or global, so that every counting button shares it.

**A `std::function` is a value: copy it and you copy what it remembers.**
