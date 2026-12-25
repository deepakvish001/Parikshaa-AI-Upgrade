Your hostel is going on a trip. The `n` students stand in one line, and this order cannot change. The warden gives out rooms along the line: each room takes **2 or 3 students who stand next to each other**, and every student gets exactly one room.

Student `i` likes to sleep at time `a[i]` (in minutes after 8 pm). The **trouble** of a room is the latest time in it minus the earliest time in it.

**Find the smallest possible total trouble of all rooms.** The number of rooms is free. If the rooms cannot be given at all, the answer is `-1`.

Write the function `tripRooms(a)` (in Python and C: `trip_rooms`) that returns this total.
