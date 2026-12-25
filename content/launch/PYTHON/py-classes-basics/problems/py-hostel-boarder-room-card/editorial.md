## Problem

**Write a class whose objects each remember a name, a room and the number of room changes.**

```text
Input      Output
2 3        asha 205 1
asha 101   asha 205 1
ravi 205   ravi 205 0
M 1 205
M 2 205
P 1
```

Asha goes from 101 to 205, which is one move. Ravi is asked to move to 205, where he lives already, so nothing changes on his card. The `P 1` line prints Asha, and then both cards are printed at the end.

## Understand The Problem

- Every boarder is a separate object with its own `name`, `room` and `moves`.
- A swap is done by the program as two calls of `move`.
- A move to the present room is not counted.

> **Note:** two boarders may have the same name, yet their cards stay separate.

## Coming Up With The Solution

### Example 1: there and back again

Make a card for Kiran in room 4. `move(6)` changes the room to 6 and `moves` to 1. `move(6)` once more finds the same room and does nothing. `move(4)` changes the room back and `moves` becomes 2, although Kiran is where she started.

**Why this example?** it shows that the count records changes, not the difference between the first and the last room.

### Brute force

Without a class you keep three lists and use the same index in all of them. It runs just as fast, but the three values of one boarder lie in three places, and it is easy to update one list and forget another.

### Optimal

A class puts the values of one boarder together. Python calls `__init__` each time the program writes `Boarder(name, room)`, and `self` is the new object. Whatever you store as `self.something` belongs to that object only. The method `move` receives the same object as `self`, so it can compare and update that card. Each operation costs constant time.

## Writing The Solution

Make one `Boarder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: writing `Boarder.room = room` instead of `self.room = room`. That makes one value shared by the whole class, and every card shows the last boarder.

**Values that differ from object to object are stored on `self`.**
