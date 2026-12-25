## Problem

**Pick one room each evening, never the same room twice in a row, with the smallest total noise.**

```text
Input   Output
3 3     6
2 5 9
8 1 4
6 7 3
```

Rooms 0, 1 and 2 cost 2, 1 and 3, which adds up to 6. No other allowed choice is smaller.

## Understand The Problem

- `noise[i][j]` is the noise of room `j` on evening `i`.
- Only neighbouring evenings must use different rooms.
- The total can reach about `5 · 10^10`, so use a 64-bit number.

> **Note:** Taking the quietest room each evening is not safe, because it can block a very quiet room tomorrow.

## Coming Up With The Solution

### Example 1: two evenings and three rooms

Take the evenings 3 1 8 and 9 2 7. After the first evening the best total is 1 in room 1, and the second best is 3. On the second evening room 0 gets 9 + 1 = 10, room 1 gets 2 + 3 = 5 because it owns the best, and room 2 gets 7 + 1 = 8. The answer is 5.

**Why this example?** The quietest room of the first evening is also the quietest of the second, so the rule matters here.

### Brute force

Try every list of rooms and drop the lists that repeat a room on neighbouring evenings. With 2 rooms per step the number of lists doubles each evening, so even 100 evenings are far too many.

### Optimal

The smallest total ending in room `j` is tonight's noise plus the smallest total of yesterday over the other rooms. That smallest is the best total of yesterday for every room except one, the room that holds it. That one room takes the second best. So keep three things per evening: the best, its room and the second best. Each cell then costs constant time.

## Writing The Solution

Read the input, call `leastNoise`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-quiet-study-room-each-run]]

The time complexity is O(n · m) and the extra space is O(1) extra.

Common mistake: scanning all of yesterday for every room. It is correct, but with 50000 rooms it needs billions of steps.

**When only one choice is forbidden, the best two answers are enough.**
