## Problem

**How can three threads place engine, coaches and guard van in exactly the right order?**

```text
Input   Output
2       E1 C1 G1
1 1     E2 C2 G2
```

Both trains have one coach. So the order is `E1 C1 G1` and then `E2 C2 G2`, whichever thread starts first.

## Understand The Problem

- A thread cannot choose when the others run, so it must wait by itself.
- The number of coaches changes from train to train, and may be `0`.

> **Note:** fixed turns of one, two, three are not enough here.

## Coming Up With The Solution

### Example 1: an empty train

Take `c = [0, 2]`. The state says engine, so the guard and coach threads sleep. The engine is placed, train 1 has no coach, and the state says guard van. After the van the state says engine again. For train 2 the state says coach with `left = 2`; after two coaches it says guard van.

**Why this example?** it shows that the state after an engine must look at the coach count.

### Brute force

Each thread could spin on a `volatile` state until it sees its turn. The order is right, but a waiting thread keeps a processor busy for nothing.

### Optimal

Keep `next` (engine, coach or van), `train` and `left` under one `ReentrantLock`. Every method locks, waits in `while (next != mine) turnChanged.await();`, places its piece, moves the state and calls `signalAll()`. The engine sets `left = coaches[train]` and picks coach or van. A coach lowers `left` and hands over to the van at zero. The van moves to the next train.

## Writing The Solution

Make one `Shunting`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t + C) and the extra space is O(1).

Common mistake: waiting with `if`, using `signal()` on one shared condition so the wrong thread wakes, or forgetting the train with no coach.

**Write the order as a small state machine, then let each thread wait for its state.**
