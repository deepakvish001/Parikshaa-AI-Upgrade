Split a line of students into rooms of 2 or 3 neighbours with the smallest total trouble.

- There are `n` students in one line, and the order cannot change.
- Each room takes **2 or 3 students standing next to each other**, and every student gets exactly one room.
- Student `i` likes to sleep at time `a[i]` (minutes after 8 pm).
- The **trouble** of a room is its latest time minus its earliest time.
- The number of rooms is free.

**Return the smallest total trouble. If the rooms cannot be given at all, the answer is `-1`.**

Write the function `tripRooms(a)` (in Python and C: `trip_rooms`) that returns this total.
