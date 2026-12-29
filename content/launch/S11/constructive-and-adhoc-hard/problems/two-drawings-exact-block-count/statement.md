Give the height of every stack in an `n × m` model that matches both drawings and uses exactly `V` blocks, or say that no such model exists.

- Every tile holds a stack of unit blocks, possibly empty.
- The side drawing gives, for every row `i`, the height `r_i` of its **tallest** stack.
- The front drawing gives, for every column `j`, the height `c_j` of its tallest stack.
- **Exactly** `V` blocks are used.

Any matching model is accepted.

Write the function `buildModel(r, c, V)` (in Python and C: `build_model`). **Return the `n × m` heights, or an empty result (in C: `NULL`) if there is no model.**
