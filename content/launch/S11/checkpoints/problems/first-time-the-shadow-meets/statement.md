The city museum has `n` rooms joined by `n - 1` corridors, so there is exactly one route between any two rooms. Walking through one corridor takes exactly 1 minute, and nobody stops inside a room.

Detective Farida has `q` possible stories about one night. In each story:

- the thief enters room `a` at minute `s1`, walks the route from `a` to `b` without turning back, and leaves the museum the moment he reaches `b`,
- the guard enters room `c` at minute `s2`, walks the route from `c` to `d` in the same way, and leaves the moment he reaches `d`.

They **meet** if at some moment they are at the same point: in the same room, or inside the same corridor while walking in opposite or equal directions. A person who has not yet entered, or has already left, meets nobody. The moment of entering and the moment of reaching the last room both count.

**For every story, find the first moment at which they meet, and print twice that minute** (twice, because they can meet in the middle of a corridor). If they never meet, print `-1`. The stories are independent.

Write the function `firstMeetings(n, corridors, stories)` (in Python and C: `first_meetings`).
