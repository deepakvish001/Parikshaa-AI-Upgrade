An air show has `n` parking stands, numbered `1` to `n`, with one marshal at each. `n - 1` field phone lines join pairs of stands, so that every two stands are connected by exactly one chain of lines.

The flying schedule changes, and the news is given to **one** marshal at minute `0`. After a marshal at stand `v` gets the news:

1. he first spends `d_v` minutes marking it on his chart;
2. then he phones the marshals joined to him by a line, **one call at a time**, in any order he likes. Each call takes `1` minute, and the other marshal has the news when the call ends.

A marshal never calls back the person who told him. Different marshals can be on calls at the same time.

**For every stand `s`, if the news starts at `s`, find the smallest possible minute at which all marshals have the news.** A marshal who has nobody left to call does not need to mark his chart before the job counts as done.

Write the function `spreadTimes(d, u, v)` (in Python and C: `spread_times`). It returns `n` minutes, for `s = 1` to `n`.
