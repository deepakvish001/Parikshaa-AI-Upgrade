Surveyors have fixed `n` posts in a field, all at different points with whole-number coordinates. A rope is stretched tightly around all of them. It forms straight **sides**, and each side runs from one corner post to the next. Some posts may stand on a side between its two corners.

The office wants every side to look neat: on one side, the gap between each pair of neighbouring posts must be the same. New posts may be fixed only on the rope and only at points with whole-number coordinates. No post may be removed. Different sides may have different gaps.

**Find the smallest number of new posts needed.** If all posts lie on one straight line, that single segment is the only side.

Write the function `postsToAdd(xs, ys)` (in Python and C: `posts_to_add`) that returns this number.
