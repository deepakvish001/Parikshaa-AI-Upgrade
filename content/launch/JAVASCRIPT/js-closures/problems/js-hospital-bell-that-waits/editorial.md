## Problem

**How do you ring once for a burst of presses of each bed, but never later than a fixed time after its first press?**

```text
Input     Output
10 25 7   15 1 2
0 p 1     55 1 4
5 p 1     0
30 p 1    end 2
38 p 1
46 p 1
54 p 1
60 n
```

Presses at 0 and 5 make one burst; 10 quiet ms later it rings at 15. Presses at 30, 38, 46 and 54 are too close to go quiet, so the burst ends at its limit, 55.

## Understand The Problem

- `count` belongs to one burst and starts again from zero.
- The time is the program's own; your code only asks for timers.
- A timer due exactly now has already run when a press arrives.

> **Note:** two different deadlines can end a burst, and the earlier one wins.

## Coming Up With The Solution

### Example 1: a burst near both deadlines

Let `wait` be 6 and `maxWait` be 14, with presses at 0, 4, 8 and 12. The quiet deadline moves to 6, 10, 14 and 18. The limit stays at 14 all along. So the bell rings at 14 with a count of 4.

**Why this example?** the quiet deadline alone would have said 18.

### Brute force

Store the first press, last press and count of each bed. Before every line, compute each deadline and ring the beds that are due. It works, but your own code must be called on every tick, which a real program does not do.

### Optimal

The closure holds a `Map` from bed to its burst. The first press sets the limit timer with `maxWait`. Every press clears the old quiet timer and sets a new one with `wait`. Both timers call the same function, which clears both, removes the bed and rings. Because the old timers are cleared, a later burst cannot be cut by an earlier one. `pending()` is the size of the map.

## Writing The Solution

Read the input, call `makeBell`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * beds) and the extra space is O(beds).

Common mistake: keeping one timer variable for the whole bell, so beds stop each other's timers.

**Every burst owns its timers, and whoever ends the burst cleans up all of them.**
