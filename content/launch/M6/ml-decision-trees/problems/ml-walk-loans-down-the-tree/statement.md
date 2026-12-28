A loan desk sorts people with a chart of yes/no questions. A person starts at the top, answers one question at each step, and stops at a box with a final risk number. Thousands of people wait, and the desk wants all the answers in one go.

The chart is a tree kept in five arrays. Node 0 is the top. For a node `i` that asks a question:

- `feature[i]` is the column to look at and `threshold[i]` is the limit;
- a row goes to `left[i]` when `x[feature[i]] <= threshold[i]`, and to `right[i]` when it is larger.

A node that asks nothing is a leaf: `left[i]` and `right[i]` are both `-1` (its `feature` is `-1` and its `threshold` is 0) and its answer is `value[i]`. The `value` of a node that asks a question is 0 and is never an answer. The nodes may stand in any order: a child can have a smaller number than its parent.

**Write `walk_down(X, feature, threshold, left, right, value)`.** `X` has shape `(n, d)`, one row for each person. Return two arrays of length `n`: the answer that each row reaches, and the number of questions it was asked. Do not change the inputs.

The program around your function reads the cases and prints the results.
