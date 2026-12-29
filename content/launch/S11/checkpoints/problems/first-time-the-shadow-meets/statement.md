For each story, find the first moment a thief and a guard meet, and print twice that minute.

- `n` rooms are joined by `n - 1` corridors, with exactly one route between any two rooms. A corridor takes exactly 1 minute, and nobody stops in a room.
- There are `q` independent stories. The thief enters room `a` at minute `s1`, walks from `a` to `b` without turning back, and leaves the moment he reaches `b`. The guard does the same from `c` to `d`, entering at minute `s2`.
- They **meet** if at some moment they are at the same point: the same room, or the same spot inside a corridor, walking in opposite or equal directions.
- Before entering or after leaving, a person meets nobody. The moments of entering and of reaching the last room both count.

Write the function `firstMeetings(n, corridors, stories)` (in Python and C: `first_meetings`). **Print twice the first meeting minute** (they can meet mid-corridor), **or `-1` if they never meet.**
