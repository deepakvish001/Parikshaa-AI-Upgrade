**For every health post, find the shortest walking distance to any other post.** If no other post can be reached from it, the value is `-1`.

The input is:

- `n` villages;
- roads that can be walked in both directions;
- the `k` villages that have a health post, all different.

The route may pass through any villages, including villages that have posts.

Write the function `nearestPost(n, posts, roads)` (in Python and C: `nearest_post`) that **returns the `k` values, in the order the posts are given**.
