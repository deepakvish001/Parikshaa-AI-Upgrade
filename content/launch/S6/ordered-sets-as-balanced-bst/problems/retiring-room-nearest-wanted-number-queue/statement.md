A railway junction has `m` retiring rooms in one row, numbered `1` to `m`. All are free at the start. `n` passengers come to the desk, in order of arrival. Passenger `i` arrives at minute `t_i`, would like room `p_i`, and will stay `d_i` minutes.

Passengers are served **strictly in the order of arrival**: nobody gets a room before someone who came earlier. A passenger gets a room at the first minute, not before `t_i`, when all earlier passengers have their rooms and at least one room is free. From the free rooms he takes **the one with the number closest to `p_i`; if two are equally close, the smaller number**.

A passenger who gets a room at minute `s` leaves it at minute `s + d_i`, and the room is free for someone else from that same minute.

**For every passenger, give the minute he gets a room and the room number.**

Write the function `giveRooms(m, guests)` (in Python and C: `give_rooms`) that returns one pair for each passenger.
