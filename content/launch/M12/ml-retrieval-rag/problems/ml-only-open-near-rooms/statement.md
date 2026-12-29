Search notes by opening only the rooms (clusters) near each question, and measure how many true nearest notes you still get.

**Write `near_rooms(notes, rooms, asks, probe, k)`.** The first three are integer arrays of shape `(n, d)`, `(r, d)` and `(q, d)`: one point per row. The gap between two points is the sum of the squared differences, place by place.

- A note lives in the room with the **smallest gap** to it. A room may stay empty.
- For a question, open the `probe` rooms with the smallest gap to it. An empty room counts as opened too.
- All notes in opened rooms are **read**. Give the `k` read notes with the smallest gap to the question, nearest first. If fewer than `k` were read, give all.
- The **true** list is the `k` notes with the smallest gap among all notes. The **catch** is how many true notes you gave.

With equal gaps, the smaller number (of the room or note) comes first. Notes and rooms are counted from 0.

**Return three integer arrays**: `given`, shape `(q, k)`, note numbers, filled at the end with `-1` when there are fewer; `read`, shape `(q,)`, how many notes were read; and `catch`, shape `(q,)`. Do not change the inputs.

The surrounding program also prints the mean of `read / n` and of `catch / k`.
