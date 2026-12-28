A loan desk must tell each person **why** they got their risk number. "You passed nine questions" helps nobody. A short list does: "your income is above 20 and at most 35, your age is above 30".

The questions form a tree kept in five arrays. Node 0 is the top. A node `i` that asks a question looks at column `feature[i]`: the row goes to `left[i]` when `x[feature[i]] <= threshold[i]`, and to `right[i]` when it is larger. A leaf has `left[i] = right[i] = -1` (its `feature` is `-1` and its `threshold` is 0) and its answer is `value[i]`. A node that asks a question has value 0.

People changed the tree by hand over the years, so the same column may be asked many times on one way down, and a later question may say **less** than an earlier one.

For one person `x`, look only at the questions that this person was really asked. For every column `j` find the narrowest range that these questions prove together:

$$\text{low}_j < x_j \le \text{high}_j$$

When no question gives a lower end, `low[j]` is `-1000000`. When no question gives an upper end, `high[j]` is `1000000`.

**Write `reasons(x, feature, threshold, left, right, value)`.** `x` is a 1-D float array of length `d`. Return `answer, low, high`: the number at the leaf and two arrays of length `d`. Do not change the inputs.

The program around your function reads the cases and prints the results.
