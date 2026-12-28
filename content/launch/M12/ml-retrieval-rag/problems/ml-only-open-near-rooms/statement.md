The library has so many notes that reading all of them for each question takes too long. So the notes are put into rooms, and for a question only a few rooms are opened.

Every note, every room and every question is a point: a row of `d` whole numbers. The gap between two points is the sum of the squared differences, place by place.

- A note lives in the room with the **smallest gap** to it. A room may stay empty.
- For a question the `probe` rooms with the smallest gap to the question are opened. An empty room counts as opened too.
- All notes in the opened rooms are **read**. The helper gives the `k` read notes with the smallest gap to the question, nearest first. If fewer than `k` notes were read, it gives all of them.
- The **true** list holds the `k` notes with the smallest gap among all notes. The question's **catch** is the number of true notes that the helper gave.

In every choice above, with equal gaps the smaller number (of the room or of the note) comes first. Notes and rooms are counted from 0.

**Write `near_rooms(notes, rooms, asks, probe, k)`.** The first three are integer arrays of shape `(n, d)`, `(r, d)` and `(q, d)`. Return three integer arrays: `given` of shape `(q, k)` with the note numbers, filled at the end with `-1` when there are fewer; `read` of shape `(q,)`, how many notes were read; and `catch` of shape `(q,)`. Do not change the inputs.

The program around your function reads the cases and prints the results, with the mean of `read / n` and the mean of `catch / k` for each case.
