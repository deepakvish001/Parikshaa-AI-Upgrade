A school hall has a row of 62 exam seats, numbered from 0 (the seat at the door) to 61. A seating plan is 1 number x: **bit i of x is 1 when seat i is taken**, and bits are numbered from 0, the lowest bit. The rule of the exam is that no 2 neighbouring seats may both be taken.

You get q plans. **For each plan, print `OK` if no 2 neighbouring seats are both taken. Otherwise print `CLASH i`, where i is the smallest seat number such that seats i and i + 1 are both taken.**

The input is q on the first line, then q lines with 1 number x each. 1 ≤ q ≤ 10^4 and 0 ≤ x < 2^62. Print q lines.

For the plans `5 6 0 42` print `OK`, `CLASH 1`, `OK` and `OK`. 5 = `101` takes seats 0 and 2, with seat 1 free between them. 6 = `110` takes seats 1 and 2, so the clash starts at seat 1. 0 is an empty hall. 42 = `101010` takes seats 1, 3 and 5. For 3072 = 2^11 + 2^10 print `CLASH 10`.

Do it with the lesson's tools, in O(1) per plan. Shift x right by 1: then bit i of `x >> 1` is seat i + 1. So `x & (x >> 1)` has bit i set exactly when seats i and i + 1 are both taken. If it is 0, print `OK`. If not, the smallest such i is its lowest set bit: `__builtin_ctzll`. x can be above 2^31, so keep everything in `long long` and use the `ll` builtin. The starter reads the input; replace the line that prints `OK`.
