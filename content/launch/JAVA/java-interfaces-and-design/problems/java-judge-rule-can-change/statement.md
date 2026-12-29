Write three classes implementing `interface ScoreRule { int score(int[] points); }`, for the `k` judges' points of a team. Points can be negative.

- `SumAll` adds all the points.
- `DropLowest` adds all except **one** lowest point. With one judge the score is `0`.
- `TopTwice` adds all the points and then the highest point once more.

A rule must not change the array. The program keeps one current rule, at first `SumAll`, which may be changed at any time. After each team it prints the score and the first judge's point from the array.
