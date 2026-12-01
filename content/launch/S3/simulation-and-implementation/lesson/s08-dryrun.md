Here is the cycle shortcut on a tiny machine. A display shows 1 digit x. Every tick, x becomes (x · x + 1) % 10. It starts at 3, and we want the digit at tick 10^18.

Each frame shows `x`, the tick `t`, and `firstSeen` for the 10 digits (a dash means "not seen yet"). The array fills up: 3 at tick 0, then 0, 1, 2, 5, 6 and 7. At tick 7 the digit is 0 again, and `firstSeen[0]` already holds 1. So the cycle starts at tick 1 and has length 7 − 1 = 6. Tick 0 is the tail.

The jump: (10^18 − 1) % 6 = 3, so tick 10^18 shows the same digit as tick 1 + 3 = 4, which is 5. The program did 7 steps instead of 10^18.
