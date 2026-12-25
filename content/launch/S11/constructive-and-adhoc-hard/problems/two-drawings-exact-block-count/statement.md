An architect makes a model on a base of `n × m` square tiles. On every tile she stacks some unit blocks, possibly none. The model is lost, but she still has two drawings of it:

- the side drawing gives, for every row `i`, the height `r_i` of the **tallest** stack in that row;
- the front drawing gives, for every column `j`, the height `c_j` of the tallest stack in that column.

She also knows that she used **exactly** `V` blocks.

**Give the height of every stack in a model that matches both drawings and uses exactly `V` blocks, or say that no such model exists.** Any matching model is accepted.

Write the function `buildModel(r, c, V)` (in Python and C: `build_model`) that returns the `n × m` heights, or an empty result (in C: `NULL`) if there is no model.
