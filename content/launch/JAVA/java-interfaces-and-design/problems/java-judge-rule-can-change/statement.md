On the school's sports day each team gets `k` points from `k` judges. A point can be negative. The head teacher may change the scoring rule at any time.

The program has `interface ScoreRule { int score(int[] points); }`. **Write three classes that implement it:**

- `SumAll` adds all the points.
- `DropLowest` adds all the points except **one** lowest point. With one judge the score is `0`.
- `TopTwice` adds all the points and then adds the highest point once more.

A rule must not change the array. The program keeps one current rule, at first `SumAll`. After each team it prints the score and the first judge's point from the array.
