## Problem

**How do you build a queue of limited size that makes threads wait?**

```text
Input   Output
3 3     put 2 took 0 waiting 0
P 2 5   put 1 took 0 waiting 0
P 1 9   put 0 took 2 waiting 0 : 5 5
T 2
```

The room is `3`, so three sacks go on without waiting. The two loaders take the two oldest sacks.

## Understand The Problem

- Several threads can sleep on the trolley at once, and all of them can wake together.
- The program counts who finished, so an extra or a missing thread shows.

> **Note:** `notifyAll` wakes everyone, so everyone must test again.

## Coming Up With The Solution

### Example 1: two loaders and one sack

Two loaders sleep at an empty trolley. One porter adds a sack and calls `notifyAll`, so both wake. They take the lock one after the other. The first finds a sack and takes it. The second finds the trolley empty, and because its test is a `while`, it sleeps again.

**Why this example?** with an `if`, the second loader would try to take from an empty queue.

### Brute force

Each thread checks the queue, sleeps a little and checks again. No signalling is needed, but threads wake hundreds of times for nothing.

### Optimal

Keep an `ArrayDeque`. `put` waits while its size equals `c`, adds at the back and calls `notifyAll`. `take` waits while it is empty, removes from the front and calls `notifyAll`. The methods are `synchronized`, so the test and the change happen under one lock, and `wait` releases that lock while sleeping.

## Writing The Solution

Make one `Trolley`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * m * m) and the extra space is O(c).

Common mistake: signalling only when adding; porters waiting for room then never learn that a loader made some.

**One lock, two conditions, a loop around each wait.**
