A stage crew has `n` control boxes joined by `m` cables. Every box can reach every other box through the cables. Two cables may join the same two boxes.

A cable is **risky** if, when it alone is cut, some box can no longer reach some other box.

The head of the crew is thinking about `q` plans. In each plan the crew adds **two** backup cables: one between boxes `a` and `b`, and one between boxes `c` and `d`. Each plan is judged alone, starting from the original `m` cables. **For every plan, how many of the original `m` cables are still risky?**

Write the function `stillRisky` (in Python and C: `still_risky`) that returns one number for each plan.
