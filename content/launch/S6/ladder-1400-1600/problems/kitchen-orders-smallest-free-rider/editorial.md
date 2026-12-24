## Problem

**For every order, say which rider takes it.**

```text
Input   Output
2 4     1 2 2 1
0 10
1 3
2 5
12 1
```

Order 1 goes to rider 1 and order 2 to rider 2. Order 3 comes at minute 2 but both are busy, so it starts at minute 4 with rider 2. At minute 12 both are free and rider 1 takes order 4.

## Understand The Problem

- A rider is free again at `s + d`, and may start a new order in that same minute.
- Orders start in the order they came.
- A free rider is chosen by number, not by how long he has waited.

> **Note:** Two different orderings are needed at the same time: by rider number and by finishing minute.

## Coming Up With The Solution

### Example 1: two riders and a waiting order

Take 2 riders and orders (0, 6), (0, 2), (1, 1), (7, 3). Rider 1 and rider 2 take the first two. Order 3 finds both busy, so the clock jumps to 2 and rider 2 takes it until 3. At minute 7 both are free, and rider 1 takes order 4.

**Why this example?** It has a wait and also a moment where two riders are free together.

### Brute force

Store when each rider is free again and scan all of them for every order. With 100000 riders and 50000 orders that is 5 billion checks, too slow.

### Optimal

Keep a min-heap of free rider numbers and a min-heap of busy riders keyed by finishing minute. Keep a clock that never goes back. For each order, raise the clock to its arrival. If no rider is free, jump to the earliest finishing minute. Move every rider who has finished by the clock into the free heap. Then take the smallest free number and push it back as busy.

## Writing The Solution

Read the input, call `assignRiders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kitchen-orders-smallest-free-r-run]]

The time complexity is O((n + k) log k) and the extra space is O(k).

Common mistake: taking the rider who finished earliest. He may not have the smallest free number.

**One heap answers who is next to finish, another answers who to pick.**
