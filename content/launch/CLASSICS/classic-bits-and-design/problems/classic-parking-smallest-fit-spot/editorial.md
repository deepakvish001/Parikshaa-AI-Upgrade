## Problem

**Park each arriving vehicle in the best free spot and free spots when vehicles leave.**

```text
Input   Output
3 6     1
1 2 3   2
1 7 1   3
1 8 1   2
1 9 3   2
2 8     -1
1 5 2
1 6 1
```

The first bike gets the bike spot 1. The second bike finds it full and goes to the car spot 2. Spot 3 goes to the ambulance.

## Understand The Problem

- A vehicle fits its own size or a larger one.
- Size decides first, the spot number second.
- A leave of a vehicle that is not inside changes nothing and prints `-1`.

> **Note:** A turned-away vehicle is not parked, so its later leave prints `-1`.

## Coming Up With The Solution

### Example 1: a freed spot comes back

Take 4 car spots. Cars 1 and 2 take spots 1 and 2. Car 1 leaves, so spot 1 is free again. Car 3 takes spot 1, not spot 3. Car 4 then takes spot 3.

**Why this example?** A freed number must jump ahead of the higher numbers, so a plain queue is not enough.

### Brute force

For every arrival, look at all spots and keep the best one. With 100000 spots and 100000 events this is about 10 billion steps.

### Optimal

Only two things matter: the size and the lowest number inside that size. So keep one min-heap of free numbers per size. On arrival, try size `s`, then the larger ones, and pop from the first non-empty heap. Remember the spot of each vehicle. On leave, push the spot back into the heap of its size and forget the vehicle.

## Writing The Solution

Read the input, call `parking`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-parking-smallest-fit-s-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: forgetting to remove the vehicle from the map, so it can leave twice and one spot is handed out to two vehicles.

**One ordered pool per category gives the best free item fast.**
