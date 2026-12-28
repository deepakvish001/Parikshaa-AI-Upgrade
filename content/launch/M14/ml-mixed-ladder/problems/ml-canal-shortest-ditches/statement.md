A straight canal runs from point `a` to point `b` and stops at both. Farms lie around it. Each farm digs one straight ditch to the canal, and every ditch must be as short as possible. A ditch may meet the canal anywhere, its two ends included, but nowhere beyond them.

**Write `shortest_ditches(a, b, farms)`.** `a` and `b` are float arrays of shape `(2,)`. `farms` has shape `(n, 2)`, one farm a row, x first and then y. Return two things:

- an array of shape `(n, 2)`: for each farm, in the same order, the point where its ditch meets the canal;
- one number: the total length of all ditches.

The length from $(x_1, y_1)$ to $(x_2, y_2)$ is the usual $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$. If `a` and `b` are the same point, the canal is just a well and every ditch goes there. A farm on the canal has a ditch of length 0. There is always exactly one shortest ditch.

Do not change the inputs. The program around your function reads the cases and prints the results.
