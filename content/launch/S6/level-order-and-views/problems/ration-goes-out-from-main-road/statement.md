**Print the house numbers in the order in which they get ration.**

- From every house at most two lanes go on. A left lane ends one step **west**, a right lane one step **east**, and both end one row further **south**.
- A **column** is all houses at the same east-west position. The first house is on the main road, column `0`.
- Columns are served in this order: `0`, then `1` step west, `1` step east, `2` steps west, `2` steps east, and so on. A column with no house is passed by.
- Inside a column go from north to south. Houses of the same column and row are served left to right, as they appear in that row.

Write `rationOrder(root)` (in Python and C: `ration_order`) that returns them as a list.
