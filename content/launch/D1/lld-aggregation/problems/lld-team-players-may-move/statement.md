**Write the classes `Player` and `Team`**, so that a player is in at most one team at a time and can move to another one.

`Player(name)` starts with no team and `0` goals:

- `name()` returns the name.
- `score(n)` adds `n` goals. A player without a team can score too.
- `goals()` returns all goals of the player so far, whatever team they were scored in.
- `team()` returns the `Team` object the player is in now, or null (`None` in Python).

`Team(name, places)` starts empty and can hold `places` players:

- `name()` returns the name.
- `sign(player)` takes the player in and returns true. A player who is in another team leaves that team. If the player is already in this team, or this team is full, it returns false and **nothing changes**: the player stays where he is.
- `release(player)` lets the player go, who then has no team, and returns true. It returns false if the player is not in this team.
- `players()` returns the names in the order of signing, as a new list. The program empties the list it got.
- `goals()` returns the sum of `goals()` of the players who are in the team **now**.
- `disband()` lets all players go. They live on without a team.

You may add methods of your own.
