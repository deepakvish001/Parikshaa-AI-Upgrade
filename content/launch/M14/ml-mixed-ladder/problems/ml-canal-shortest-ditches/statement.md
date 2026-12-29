For many farms, find the shortest straight ditch to a canal that is a line segment.

**Write `shortest_ditches(a, b, farms)`.** `a`, `b` are float arrays `(2,)`, the canal's ends; `farms` `(n, 2)`, one per row, x then y. A ditch may meet the canal anywhere including its ends, but not beyond them. Length is the usual $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$.

**Return two things:**

- an `(n, 2)` array: for each farm in order, the point where its ditch meets the canal;
- the total length of all ditches.

If `a` equals `b`, the canal is just a point and every ditch goes there. A farm on the canal has length 0. There is always exactly one shortest ditch. Do not change the inputs.
