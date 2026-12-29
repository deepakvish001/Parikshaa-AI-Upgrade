Give rooms to `n` passengers in arrival order, and report when each gets a room and which one.

There are `m` rooms, numbered `1` to `m`, all free at the start. Passenger `i` arrives at minute `t_i`, wants room `p_i` and stays `d_i` minutes.

- Passengers are served **strictly in arrival order**.
- A passenger gets a room at the first minute, not before `t_i`, when all earlier passengers have rooms and at least one room is free.
- He takes the free room **closest in number to `p_i`; if two are equally close, the smaller number**.
- A passenger who gets a room at minute `s` leaves at minute `s + d_i`, and the room is free from that same minute.

**For every passenger, give the minute he gets a room and the room number.**

Write the function `giveRooms(m, guests)` (in Python and C: `give_rooms`) that returns one pair for each passenger.
