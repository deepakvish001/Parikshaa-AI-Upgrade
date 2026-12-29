Add up the points of every non-empty selection of rounds.

- There are `n` speed rounds. Round `i` has speed `s[i]`.
- A **reel** is any non-empty choice of rounds, shown in the order they were played.
- A round in a reel is a **personal best** if its speed is **strictly higher** than every round before it in that reel. The first round of a reel is always one.
- The **points** of a reel are the **product** of the speeds of its personal bests.

**Find the sum of the points over all reels**, modulo `1000000007`. Reels are different if they choose different rounds, even when the speeds look the same.

Write the function `totalPoints(n, s)` (in Python and C: `total_points`) that returns this sum.
