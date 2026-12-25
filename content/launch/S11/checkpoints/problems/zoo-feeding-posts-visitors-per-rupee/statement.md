A zoo has `n` enclosures in a row along one lane. The zoo can set up a feeding post at any of them. A post at enclosure `i` costs `c_i` rupees a day and draws `s_i` visitors a day.

The keepers have one rule: among **every `w` enclosures in a row**, at least one must have a post.

The manager does not care how many posts there are. She judges a plan by one number: **the total visitors of all posts divided by the total cost of all posts**.

**Find the largest value this number can have, as a fraction `p / q` in lowest terms.**

Write the function `bestRatio(w, s, c)` (in Python and C: `best_ratio`) that returns `p` and `q`.
