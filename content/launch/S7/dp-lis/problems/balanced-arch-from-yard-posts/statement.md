A bridge builder has `n` steel posts lying in a row, with heights `h[1], ..., h[n]`. For an arch she picks some posts and keeps them **in row order**. The picked heights must **strictly rise to one top post and then strictly fall**, and the arch must be balanced: **as many posts before the top as after it**. A single post is an arch too.

**Find the largest number of posts in such an arch, and the row position of its top post.** If several top posts give that number, take the smallest position.

Write the function `bestArch(n, h)` (in Python and C: `best_arch`) that returns the size and the position.
