## Problem

**How does a class of your own become something that can be walked, many times and at once?**

```text
Input       Output
7           mill tank depot
add depot   mill tank
add mill    mill>tank tank>depot
add tank
move 1
list
head
ahead 1
```

`move 1` makes `mill` first, so one walk gives `mill`, `tank`, `depot`. The two walks of `ahead 1` pair each stop with the next one.

## Understand The Problem

- `for...of`, spread and destructuring all call `[Symbol.iterator]()`.
- Destructuring two names stops the walk early.

> **Note:** walks may run inside other walks.

## Coming Up With The Solution

### Example 1: a walk inside a walk

Take stops `x`, `yz`. The outer walk takes `x` and starts an inner walk, which gives `x` and `yz`. Then the outer walk must still be at its second place and take `yz`.

**Why this example?** with one shared position the inner walk would use up the outer one.

### Brute force

Before every walk copy all stops into a new array and return its iterator. It is correct and only spends extra memory for each walk.

### Optimal

Write `*[Symbol.iterator]()` and `yield*` the stops. Calling a generator function makes a new generator object, so the position of each walk is its own. For the ring, keep the array in walk order: `move` cuts the first `k % n` stops and pushes them at the end, `drop` is `shift`, and `add` is `push`.

## Writing The Solution

Make one `Route`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n^2) and the extra space is O(n).

Common mistake: making the route its own iterator with a field for the position.

**The iterable holds the data, each iterator holds its own place.**
