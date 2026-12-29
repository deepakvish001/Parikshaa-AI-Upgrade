For one person, find the tree's answer and the narrowest range the asked questions prove for each column, to say things like "your income is above 20 and at most 35, your age is above 30".

The tree is in five arrays; node 0 is the top. A node `i` that asks a question sends the row to `left[i]` when `x[feature[i]] <= threshold[i]`, else to `right[i]`. A leaf has `left[i] = right[i] = -1` (`feature` `-1`, `threshold` 0) and answer `value[i]`; other nodes have value 0.

The same column may be asked many times on one way down, and a later question may say **less** than an earlier one. Using only the questions this person was asked, find for every column `j`

$$\text{low}_j < x_j \le \text{high}_j$$

When no question gives a lower end, `low[j]` is `-1000000`; no upper end, `high[j]` is `1000000`.

**Write `reasons(x, feature, threshold, left, right, value)`.** `x` is a 1-D float array of length `d`. **Return `answer, low, high`:** the number at the leaf and two arrays of length `d`. Do not change the inputs.
