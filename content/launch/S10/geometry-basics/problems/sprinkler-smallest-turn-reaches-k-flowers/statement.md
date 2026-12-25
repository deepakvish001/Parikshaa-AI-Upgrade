A sprinkler stands at the point `(0, 0)` of a temple garden. There are `n` flower plants at `(x[i], y[i])`, numbered from 1. The water reaches as far as needed.

You aim the sprinkler straight at one plant, and then it turns **anticlockwise** by an angle `T`. Every plant it passes gets water, including the plants exactly at the start and at the end of the turn. `T` is from 0 up to less than a full circle.

For each choice of the first plant, there is a smallest angle `T` that waters at least `k` plants. **Find the first plant whose smallest angle is the least.** If several plants give the same least angle, take the smallest number.

Write the function `bestFlower(k, x, y)` (in Python and C: `best_flower`) that returns the number of that plant.
