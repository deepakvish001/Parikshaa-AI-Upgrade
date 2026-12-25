A typist played `n` speed rounds. In round `i` she typed `s[i]` words per minute.

A **reel** is any non-empty choice of rounds, shown in the order they were played. A round in a reel is a **personal best** if its speed is **strictly higher** than every round shown before it in that reel. So the first round of a reel is always a personal best.

The **points** of a reel are the **product** of the speeds of its personal bests.

**Find the sum of the points over all reels.** Two reels are different if they choose different rounds, even when the speeds look the same. Print the sum modulo `1000000007`.

Write the function `totalPoints(n, s)` (in Python and C: `total_points`) that returns this sum.
