## Problem

**How do you write an iterable range of roll numbers by hand, so that each reader has its own place?**

```text
Input    Output
5 4 13   5 false
5        9 false
make 0   13 false
next 0   - true
next 0
next 0
next 0
```

The list is 5, 9, 13. Three calls return them with `done` false, and the fourth returns no value with `done` true.

## Understand The Problem

- The object is the list; an iterator is one reading of the list.
- Only the numbers that are asked for may be made, because the list can be huge.

> **Note:** `take` and `rest` use `for...of`, which calls `[Symbol.iterator]()` and then `next()` again and again.

## Coming Up With The Solution

### Example 1: two readers

Take `first` 2, `step` 3, `last` 8. Iterator A is made and gives 2, then 5. Iterator B is made now; it has its own place, so it gives 2. A gives 8, and its next call reports `done`. B is still at 5.

**Why this example?** it shows that the place belongs to the iterator and not to the list.

### Brute force

Fill an array with every roll number and return `array[Symbol.iterator]()`. It is right for short lists, but a list with trillions of numbers never fits in memory.

### Optimal

In `[Symbol.iterator]()` copy `first` into a local variable and return an object with two methods. `next()` checks whether the variable is already past `last`; if so it returns `{ value: undefined, done: true }` without changing anything, so every later call says the same. Otherwise it hands out the number and adds `step`. The second method, `[Symbol.iterator]()`, returns `this`, so `for...of` can continue a half-read iterator.

## Writing The Solution

Make one `RollCall`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per number and the extra space is O(1).

Common mistake: keeping the current number on the `RollCall` object. The first test with two iterators then shows one eating the numbers of the other.

**The iterable makes iterators; the iterator remembers the place.**
