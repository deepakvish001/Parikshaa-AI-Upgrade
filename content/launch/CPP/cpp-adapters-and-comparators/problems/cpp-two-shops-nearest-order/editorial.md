## Problem

**How do you build a heap whose order depends on a value that is known only while the program runs?**

```text
Input     Output
10 50 7   7
1 1 13    45
1 1 7     13
1 2 45    -1000000
2 1
2 2
2 1
2 2
```

Shop 1 at 10 has orders 13 and 7, both 3 away, so it delivers 7 first and 13 later. Shop 2 delivers 45 and then has nothing, which prints `-1000000`.

## Understand The Problem

- Each shop measures distance from its own position.
- Both queues live at the same time, so one global position is not enough.
- Equal distance is settled by the smaller position.

> **Note:** the distance is at most 200000, so `int` is enough.

## Coming Up With The Solution

### Example 1: a tie on two sides

A shop stands at 4 and gets orders 9, 1 and 7. The distances are 5, 3 and 3. Orders 1 and 7 tie, and 1 is smaller, so the deliveries are 1, then 7, then 9.

**Why this example?** the smallest position alone would not be enough: 7 goes before 9 because it is nearer.

### Brute force

Keep each shop's orders in a `vector` and look for the nearest one at each delivery, which walks the whole list every time.

### Optimal

A lambda can capture `home` by value, so every queue carries its own position. A lambda has a type with no name, so write `decltype(later)` as the third template argument. A lambda type cannot be built from nothing in C++17, so also pass the object to the constructor: `(later)`. The function returns the queue with `auto`. Inside the lambda return `true` when `a` is farther than `b`, or equally far with a larger position.

## Writing The Solution

Read the input, call `nearestFirst`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: putting `home` in one shared variable; the second shop then changes or misses the order of the first.

**Capture what the order needs, name the type with `decltype`, and pass the lambda in.**
