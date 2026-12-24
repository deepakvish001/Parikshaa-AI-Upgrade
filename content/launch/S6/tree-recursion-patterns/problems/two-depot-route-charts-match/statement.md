A bus company has two depots. Each depot keeps a chart of how its routes split. The chart is a tree: every stop has a stop number, and at most two next stops, a left one and a right one.

The two charts should be exact copies. They **match** when they have the same shape, with left and right kept apart, and every pair of stops in the same place has the same number.

**Print 1 if the two charts match, and 0 if they do not.**

Write the function `sameChart(first, second)` (in Python and C: `same_chart`) that returns `1` or `0`. `first` and `second` are the top stops of the two charts; both trees are already built for you from the input.
