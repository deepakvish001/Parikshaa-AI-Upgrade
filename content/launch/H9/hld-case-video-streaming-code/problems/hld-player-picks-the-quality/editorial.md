## Problem

**Choose a quality for each piece from the video still in hand, the speed measured lately and the qualities that are ready.**

```text
Input            Output
10               0 0
4 3000 10000 2   320 0
400 1000 2500    640 1
net 0 5000       1440 1
piece 0 2        2240 2
piece 0 2        4240 1
piece 0 2        5040 1
piece 0 2
piece 0 2
piece 0 1
piece 0 2
```

The network always carries 5000, so quality 2 fits from the start. The player still climbs one step for every two counted picks, and comes down at 4240 only because that piece is not ready in 2.

## Understand The Problem

- The network never tells its speed. The player knows only sizes and times of pieces that came.
- The reserve is time: how long the network may fail before the student sees a stop.
- A lesson uploaded just before class has pieces that are not ready in every quality.

> **Note:** The last answer is what `pick` really returned, also when `top` held it down.

## Coming Up With The Solution

### Example 1: one stop

Pieces hold 4000 ms. The reserve is 3000 when a piece is picked, and the piece takes 5000 ms. After 3000 ms the reserve is 0 and the video stands still for 2000 ms. When the piece arrives, the reserve is 4000.

**Why this example?** The time of standing still is gone. It is no debt that the next piece must pay.

### Brute force

Keep all arrivals and answers and work everything out again at each pick. With 2000 pieces that is up to 2000 steps for one answer.

### Optimal

Store the reserve with the moment it was right, and bring it up to date at the start of both methods. Keep three pieces for the speed. In `pick`, take the count out and set it to 0 first; only the rule for going up puts it back. Then no other rule can forget to clear it.

## Writing The Solution

Make one `Player`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(number of qualities) per call and the extra space is O(number of qualities).

Common mistake: Following the speed alone. Speed on a phone jumps all the time, so the quality would jump with it. The reserve is there to swallow short dips; only when it runs low must the player hurry.

**Go up slowly, go down when you must, and let the reserve hide the rest.**
