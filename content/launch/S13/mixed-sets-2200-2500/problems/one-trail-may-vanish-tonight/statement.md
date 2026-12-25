An explorer walks by the stars from camp `1` to camp `n`. There are `m` trails. Each joins two different camps, can be walked both ways, and has a fixed time. Two camps may be joined by several trails.

A storm is in the air. It can bury **at most one** trail, at any moment before or during the journey, or never. A buried trail stays buried and cannot be walked any more. The storm never buries a trail while the explorer is on it.

The explorer knows the map, but not the plans of the storm. As long as he stands at a camp (also at the start), he sees which trails of **that** camp are buried. About other trails he learns nothing. Then he chooses where to go next. Waiting does not help him.

**Find the smallest time `X` such that he can always reach camp `n` within time `X`, whatever the storm does.** If the storm can stop him from ever arriving, print `-1`.

Write the function `safeTime(n, m, trails)` (in Python and C: `safe_time`) that returns `X` or `-1`.
