After every match, report the best sum of a streak ending there, where one match in the streak may be replaced by a fixed penalty.

Match `i` changes your points by `points[i]`, which may be negative. A **streak** is one or more matches in a row that ends with the match just played. Its value is the sum of its points.

You own one **shield**: inside a streak you may use it on at most one match, and that match then counts as `-fee` instead of its own points. Using it is optional. Each streak is judged on its own, so the shield can sit on a different match each time.

**After every match, return the largest value of a streak that ends with that match.** Matches arrive one at a time; try to use only fixed memory besides the output.

Write the function `bestStreaks(points, fee)` (in Python and C: `best_streaks`) that returns one value for each match.
