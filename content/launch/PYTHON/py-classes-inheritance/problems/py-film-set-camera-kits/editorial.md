## Problem

**How do you build a camera out of a battery and a card that belong to it alone and can still be moved?**

```text
Input        Output
2 5          ok
10 5         100 10
10 2         ok
shoot 1 8    card full
status 2     100 2
swap 1 2     40 0
shoot 2 10
shoot 1 4
```

The first shot uses 40 units of battery number one. The swap moves that battery to camera 2, which spends 20 more. Camera 1 then has 2 free minutes, so a 4 minute shot says `card full`.

## Understand The Problem

- The charge belongs to the battery object, not to the camera slot.
- A failed shot must leave both parts exactly as they were.

> **Note:** the program assigns to `camera.battery` itself, so the camera must not keep its own copy of the level.

## Coming Up With The Solution

### Example 1: moving a half empty battery

Take two cameras with drain 3. Camera 1 shoots 10 minutes, so its battery drops to 70. A swap gives camera 2 the battery with 70 and camera 1 the full one. `charge 2 50` now reaches the 70 battery and stops at 100. If camera 2 had stored the number itself, the swap would have changed nothing.

**Why this example?** it shows that the state travels with the part.

### Brute force

Parallel lists for size, drain, level and used work in the same time, but every command has to know all the lists, and a swap is easy to get wrong once there are more numbers per battery.

### Optimal

This is composition: a `Camera` has a `Battery` and a `Card`. Each part looks after its own number, and the camera delegates: `charge` calls the battery, `status` asks both. Build the parts inside `__init__`. A default argument such as `battery=Battery()` is evaluated once, so all cameras would share one battery. In `shoot`, make both checks first and change the parts only after both passed.

## Writing The Solution

Make one `Camera`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + n) and the extra space is O(n).

Common mistake: using up the battery before looking at the card, so a refused shot still costs charge.

**Make parts inside `__init__`, and ask the part instead of copying its data.**
