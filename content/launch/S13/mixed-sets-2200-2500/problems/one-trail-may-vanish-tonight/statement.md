**Find the smallest time `X` within which you can always reach camp `n` from camp `1`, whatever the storm does, or `-1`.** There are `m` trails. Each joins two different camps, goes both ways and has a fixed time. Two camps may have several trails.

The storm can bury **at most one** trail, at any moment before or during the journey, or never. It stays buried. It never buries a trail while you are on it.

You know the map but not the storm's plan. While you stand at a camp (also at the start) you see which trails of **that** camp are buried, and nothing about others. Then you choose where to go. Waiting does not help.

If the storm can stop you from ever arriving, print `-1`.

Write `safeTime(n, m, trails)` (in Python and C: `safe_time`) that returns `X` or `-1`.
