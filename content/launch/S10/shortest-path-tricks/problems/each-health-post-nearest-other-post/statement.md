A mountain district has `n` villages and roads that can be walked in both directions. Some villages have a **health post**. When a post runs out of a medicine, a runner brings it from another post, so every post wants to know how far its nearest neighbour post is.

You get the `k` villages with posts, all different.

**For every post, find the shortest walking distance to any other post.** If no other post can be reached from it, the value is `-1`.

The route may pass through any villages, including villages that have posts.

Write the function `nearestPost(n, posts, roads)` (in Python and C: `nearest_post`) that returns the `k` values, in the order the posts are given.
