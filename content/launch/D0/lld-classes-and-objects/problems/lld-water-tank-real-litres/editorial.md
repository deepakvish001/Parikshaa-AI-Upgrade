## Problem

**Make a tank object that never overflows and reports what really moved.**

```text
Input           Output
6               70
tank roof 100   30
fill roof 70    100
fill roof 50    40
level roof      40
drain roof 40
space roof
```

70 litres go in. Then only 30 of the 50 fit, so `fill` returns 30 and the level is 100. After 40 are drained the space is 40.

## Understand The Problem

- `capacity` comes in through the constructor and never changes. `level` changes with every call.
- `space()` is not a third number to remember. It is always `capacity - level`.
- Each object has its own two numbers. Filling one tank leaves the others alone.

> **Note:** A class is the plan; each `new` tank is one object with its own state.

## Coming Up With The Solution

### Example 1: two buckets in a hostel bathroom

Bucket A can hold 10 and has 8, bucket B can hold 5 and has 2. Pour 6 from A: `drain` returns 6, `fill` returns 3, and 3 go back. A has 5, B has 5, together still 10.

**Why this example?** The sum stays the same only because both calls return the truth.

### Brute force

Keep the levels as plain numbers in the program and write the checks wherever water moves. Every new place needs the same two checks, and one is forgotten sooner or later.

### Optimal

Put the level inside the class and let only `fill` and `drain` change it. Both first work out `moved` with a minimum, then change the level by it, then return it. The rule "from 0 to capacity" now lives in one place, and no caller can break it.

```text
   the program ------------> WaterTank   (one object for each tank)
   keeps tanks by name  0..* - capacity   fixed at the start
                             - level      0 .. capacity
                             + fill(litres)   -> litres moved
                             + drain(litres)  -> litres moved
                             + level()
                             + space()
```

## Writing The Solution

Make one `WaterTank`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Changing the level correctly but returning the number asked for. A single tank looks right; the first pour between two tanks invents water.

**Let the object guard its numbers, and let it tell what it really did.**
