Choose a village for one more rescue post so that the fewest villages stay exposed.

- There are `n` villages and `m` two-way roads, all connected. Two villages may have more than one road. `k` villages already have a **rescue post**.
- A village is **exposed** if closing some single road leaves it with no route to any post. A village with a post is never exposed.

**Choose the village so that the number of exposed villages is as small as possible.** On a tie, take the smallest village number.

Write the function `onePost(n, posts, roads)` (in Python and C: `one_post`) that returns two numbers: the chosen village, and the number of villages still exposed after the new post opens.
