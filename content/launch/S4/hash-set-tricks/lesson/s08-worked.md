Worked examples 1 to 3 are in sections 3 to 5. Here they stand side by side with **worked example 4**, which reads its input, so you can try your own.

| example | question | key in the set or map | the trap it shows |
|---|---|---|---|
| 1: Jhansi berths | blocks of consecutive berths | the value | walking from every value: 23 steps instead of 8 |
| 2: Indore cinema | double bookings and booked neighbours | (row, col), packed | `r * 100 + c`: a false double, 6 seats instead of 7 |
| 3: Nashik cold store | a repeat or a close reading within k hours | the value, the bucket | plain division puts -4 in bucket -1, not -2 |
| 4: Kochi wires | parallel wires | (dx, dy) / gcd, sign fixed | without the sign fix, (2, 4) and (-2, -4) split |

**Worked example 4.** An electrician in Kochi draws 8 straight wires on a wall plan, each from (x1, y1) to (x2, y2). **How many pairs of wires are parallel?**

2 wires are parallel when their directions are the same as lines. So each wire becomes a key: (dx, dy) divided by its gcd, with the sign fixed. A map counts the wires per key.

The steps of the 8 wires are (2, 4), (-2, -4), (3, 0), (8, 0), (0, 5), (0, -7), (3, 6) and (-2, 4). After the division and the sign fix they are (1, 2), (1, 2), (1, 0), (1, 0), (0, 1), (0, 1), (1, 2) and (1, -2). So there are 4 directions, with 3, 2, 2 and 1 wires.

A group of c wires gives c(c - 1)/2 pairs: 3 + 1 + 1 + 0 = 5 parallel pairs. With 2·10^5 wires in 1 group that is about 2·10^10, so keep the total in 64 bits. Note that (-2, 4) is not parallel to (2, 4): it becomes (1, -2).

Try your own input: the first line has n, then n lines of x1 y1 x2 y2, with the 2 ends different and every coordinate from -10^6 to 10^6. For the 3 wires `0 0 1 1`, `2 2 5 5` and `0 0 -3 -3`, it prints 1 direction, (1, 1), with count 3, and 3 parallel pairs.

> **Note:** The program prints the groups in the order they first appear. A `LinkedHashMap` in Java and a separate `order` list in C++ keep that order, so both languages print the same lines.
