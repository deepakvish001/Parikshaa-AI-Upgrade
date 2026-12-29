## Problem

**Put an engine and a gearbox behind the methods of a car.**

```text
Input                 Output
10                    no
car red petrol 60 3   yes
up red                yes
start red             240
up red                yes
drive red 2           300
up red                on 2 540
drive red 5           1 0 2
state red             yes
calls red
stop red
```

The first `up` is refused, as the engine is off. Then 2 km in gear 1 cost 2 × 60 × 2 = 240, and 5 km in gear 2 cost 300.

## Understand The Problem

- The driver never sees the engine or the gearbox. So the rules between the two parts can only live in the car.
- "Only while the engine runs" is a question to the engine, asked at each call.
- The fuel of all drives belongs to the car, because an engine may be replaced.

> **Note:** Passing a call on to a part is called delegation.

## Coming Up With The Solution

### Example 1: a van with a small battery

The battery lasts 3 km. We start, shift up and drive 4 km: 4 is used, and the engine stops by itself. The car says `off 1 4`. Shifting up is refused, shifting down works.

**Why this example?** Nobody called `stop` on the car, and it still knows.

### Brute force

Give the car its own fields for running, gear and fuel per km. It passes with a petrol engine. With another engine the car would need a second set of rules, and its flag stays true when the engine ends.

### Optimal

The car holds one `Engine` and one `Gearbox`. Every method asks first, returns false if the rule says no, and only then tells the part. `stop` is the one place that speaks to both parts. `isRunning()` and `gear()` just pass the question on, and the other methods use them.

```text
   driver ---> Car <*>----1----> Gearbox
               start, stop       gear, up, down, neutral
               shiftUp, shiftDown
               drive             «interface»
               changeEngine      Engine
               fuelUsed <*>--1-> start, stop
                                 isRunning, pull
                                   ^          ^
                                   |          |
                           PetrolEngine   the program's
```

## Writing The Solution

Make one `Car`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: A field `running` in the car, set in `start` and cleared in `stop`. Two places now hold one fact, and only one of them is told when it changes.

**Keep each fact in the part it belongs to and ask there.**
