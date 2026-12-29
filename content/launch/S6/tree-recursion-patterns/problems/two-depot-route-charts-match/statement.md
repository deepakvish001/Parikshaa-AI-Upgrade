Check whether two route charts, each a binary tree of stops, are exact copies.

- Every stop has a stop number and at most a left and a right next stop.
- The charts **match** when they have the same shape, with left and right kept apart, and every pair of stops in the same place has the same number.

**Print 1 if the two charts match, and 0 if they do not.**

Write the function `sameChart(first, second)` (in Python and C: `same_chart`) that returns `1` or `0`. `first` and `second` are the top stops; both trees are already built for you from the input.
