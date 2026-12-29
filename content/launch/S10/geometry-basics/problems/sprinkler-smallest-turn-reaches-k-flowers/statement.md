Find the plant at which to start so that a sprinkler reaches `k` plants with the smallest turn.

The sprinkler stands at `(0, 0)`. There are `n` plants at `(x[i], y[i])`, numbered from 1. The water reaches as far as needed.

You aim straight at one plant, then the sprinkler turns **anticlockwise** by an angle `T`. Every plant it passes gets water, including plants exactly at the start and at the end of the turn. `T` is from 0 up to less than a full circle.

Each choice of first plant has a smallest `T` that waters at least `k` plants. **Return the number of the first plant whose smallest angle is the least.** On a tie, take the smallest number.

Write the function `bestFlower(k, x, y)` (in Python and C: `best_flower`).
