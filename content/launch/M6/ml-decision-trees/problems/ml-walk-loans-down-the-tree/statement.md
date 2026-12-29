Send every person down a decision tree and return each answer and the number of questions asked.

The tree is in five arrays; node 0 is the top. For a node `i` that asks a question:

- `feature[i]` is the column and `threshold[i]` the limit;
- a row goes to `left[i]` when `x[feature[i]] <= threshold[i]`, and to `right[i]` when larger.

A leaf has `left[i]` and `right[i]` both `-1` (`feature` `-1`, `threshold` 0) and its answer is `value[i]`. The `value` of a question node is 0 and is never an answer. Nodes may stand in any order: a child can have a smaller number than its parent.

**Write `walk_down(X, feature, threshold, left, right, value)`.** `X` has shape `(n, d)`, a row per person. **Return two arrays** of length `n`: the answer each row reaches and the number of questions it was asked. Do not change the inputs.
