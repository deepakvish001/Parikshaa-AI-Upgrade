A drama troupe has `n` dancers with heights `1, 2, ..., n`, all different. They stand in one line. At each end of the line there is a low stool that is shorter than every dancer, so every dancer has two neighbours.

In the finished line each dancer has one of three roles:

- `P` (**peak**): both neighbours are shorter.
- `V` (**dip**): both neighbours are taller.
- `S` (**slope**): one neighbour is shorter and the other is taller.

The director gives a string `roles` of length `n`. Its `i`-th letter is the role wanted for the dancer of height `i`: `P`, `V`, `S`, or `?` if any role is fine.

**Count the orders of the `n` dancers that match the string**, modulo `1000000007`.

Write the function `countLineups(n, roles)` (in Python and C: `count_lineups`) that returns this count.
