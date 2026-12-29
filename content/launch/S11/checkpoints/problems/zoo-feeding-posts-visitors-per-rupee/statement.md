Find the largest value of total visitors divided by total cost over all valid plans.

- `n` enclosures stand in a row. A feeding post at enclosure `i` costs `c_i` rupees a day and draws `s_i` visitors a day.
- Among **every `w` enclosures in a row**, at least one must have a post.
- The number of posts does not matter.

A plan's number is **the total visitors of all posts divided by the total cost of all posts**.

Write the function `bestRatio(w, s, c)` (in Python and C: `best_ratio`). **Return the largest value as a fraction `p / q` in lowest terms: `p` and `q`.**
