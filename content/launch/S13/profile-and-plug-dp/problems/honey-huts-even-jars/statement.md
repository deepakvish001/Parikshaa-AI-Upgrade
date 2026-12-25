A honey farm in the hills has `n` rows of `m` huts. Hut `(i, j)` holds `jars[i][j]` full jars. Jars are sold only in **pairs**.

Farida can build roads between huts that are side by side in a row or in a column. Each road has its own price, and at some places the slope is too steep and no road can be built. Two huts are in the same **group** when you can go from one to the other on built roads. A hut without roads is a group of its own. Inside a group the jars can be moved freely, so a group can sell everything when its total number of jars is even.

**Find the smallest total price of roads so that every group has an even number of jars.** If this cannot be done, the answer is `-1`.

Write the function `roadCost(n, m, jars, right, down)` (in Python and C: `road_cost`) that returns this price. `right[i][j]` is the price of the road between huts `(i, j)` and `(i, j + 1)`, `down[i][j]` is the price of the road between huts `(i, j)` and `(i + 1, j)`, and `-1` means that this road cannot be built.
