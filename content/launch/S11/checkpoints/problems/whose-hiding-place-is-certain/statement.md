For every gang member, find the locker that holds his packet in every possible way of hiding all the packets.

- `s` packets are hidden in `n` lockers, numbered `1` to `n`.
- Member `i` hid exactly one packet, in locker `a_i` or `b_i` (these two can be the same).
- No locker holds more than one packet.

If his packet can be in either of two lockers, report `0` for him. If there is **no** way to hide all the packets like this, report that instead.

Write the function `certainLockers(n, pairs)` (in Python and C: `certain_lockers`). **Return one number for each member, or say that the facts are impossible.**
