The lanes of a village start from a house on the main road. From every house at most two lanes go on, a left one and a right one. A left lane ends one step **west**, a right lane one step **east**, and both end one row further **south**.

The distance of a house from the main road is how many steps east or west it is. A ration van serves the houses column by column, where a **column** is all houses at the same east-west position. The order of the columns is:

the main road (`0`), then `1` step west, `1` step east, `2` steps west, `2` steps east, and so on.

Inside a column it goes from north to south. Houses of the same column and row are served left to right, as they appear in that row. A column with no house is just passed by.

**Print the house numbers in the order in which they get ration.**

Write the function `rationOrder(root)` (in Python and C: `ration_order`) that returns them as a list.
