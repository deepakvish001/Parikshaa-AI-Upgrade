There are `n` villages and `m` two-way hill roads. Every village can reach every other one. Two villages may be joined by more than one road. `k` of the villages have a **rescue post**.

A village is **exposed** if there is a single road whose closing leaves that village with no route to any rescue post. A village with a post is never exposed.

The district will open **one more rescue post**, in a village of its choice. **Choose the village so that the number of exposed villages becomes as small as possible.** If several villages are equally good, take the one with the smallest number.

Write the function `onePost(n, posts, roads)` (in Python and C: `one_post`) that returns two numbers: the chosen village, and the number of villages that are still exposed after the new post opens.
