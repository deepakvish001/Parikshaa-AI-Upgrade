A canal near Nagpur has `n` reaches in a row. Water goes from reach `1` to reach `n`. The bed of reach `i` is now at height `a_i` cm. You may set every reach to any whole-number height `h_i`.

The total cost has two parts:

- **Earthwork:** reach `i` costs `|h_i - a_i|`.
- **Joints:** at the joint between reaches `i` and `i+1`, if the next reach is higher, a pump lifts the water and costs `u_i` for every cm of rise. If the next reach is lower, a drop wall is built and costs `d_i` for every cm of fall.

**Find the smallest total cost.**

Write the function `canalCost(a, u, d)` (in Python and C: `canal_cost`) that returns this cost.
