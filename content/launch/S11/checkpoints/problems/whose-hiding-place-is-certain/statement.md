A gang stole `s` packets of jewels from a museum. There are `n` lockers in the club where the gang meets, numbered `1` to `n`. Inspector Zoya has learnt this:

- gang member `i` hid exactly one packet, in locker `a_i` or in locker `b_i` (these two can be the same locker),
- no locker holds more than one packet.

Zoya may open a locker only with a warrant, and she wants a warrant only where she is sure. **For every member, find the locker that holds his packet in every possible way of hiding all the packets. If it can be either of two lockers, report `0` for him.**

If there is **no** way to hide all the packets so that the facts above are true, someone has lied: report that instead.

Write the function `certainLockers(n, pairs)` (in Python and C: `certain_lockers`). It returns one number for each member, or says that the facts are impossible.
