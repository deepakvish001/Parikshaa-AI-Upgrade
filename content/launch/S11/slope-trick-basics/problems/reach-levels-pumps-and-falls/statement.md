`n` reaches stand in a row, and the bed of reach `i` is at height `a_i` cm. Set every reach to any whole-number height `h_i`. **Find the smallest total cost.**

The cost has two parts:

- **Earthwork:** reach `i` costs `|h_i - a_i|`.
- **Joints:** between reaches `i` and `i+1`, if the next reach is higher, every cm of rise costs `u_i`. If the next reach is lower, every cm of fall costs `d_i`.

Write the function `canalCost(a, u, d)` (in Python and C: `canal_cost`) that returns this cost.
