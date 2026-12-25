## Problem

**How do lamps and batteries work together when lamps share a battery?**

```text
Input     Output
1 2 3     yes 12
20        no 12
1 2       20
1 3
1 1 4
1 2 5
3 1 100
```

Both lamps are on the one battery of 20 units. The first takes 8. The second asks for 15, finds 12 and takes nothing. The charge would make 112, so it stops at the capacity, 20.

## Understand The Problem

- A battery alone knows how many units it has.
- A lamp keeps a reference to a battery and may change it.
- A shot is all or nothing.

> **Note:** `draw × minutes` reaches 10 billion, far past `int`.

## Coming Up With The Solution

### Example 1: one battery, two lamps

Take a battery of 9 units and two lamps with draw 2. Both lamp objects hold a reference to that one battery. Lamp A shoots 3 minutes and the battery drops to 3. Lamp B then asks for 2 minutes, which is 4 units, and is refused. It did not have to be told anything about lamp A.

**Why this example?** the second lamp sees the first one's use only because there is one battery object.

### Brute force

Keep an array of units and an array of battery numbers per lamp, and do all the work in `main`. It is correct, but the rules of a battery are then spread over the program.

### Optimal

`Battery` keeps `capacity` and `units` private and offers `take` and `charge`, which keep the units between 0 and the capacity. `Lamp` stores a `Battery` reference and its draw; `shoot` multiplies in `long` and passes the amount to `take`. Moving a lamp is one assignment.

## Writing The Solution

Make one `Lamp`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + n + q) and the extra space is O(m + n).

Common mistake: giving the lamp its own field for the units, copied when it is plugged in; the other lamps never see what it used.

**Share the object, not a copy of its number.**
