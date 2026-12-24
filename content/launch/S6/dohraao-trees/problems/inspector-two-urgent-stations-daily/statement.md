A railway line branches out as a tree of `n` stations. Station `1` is the junction. Every other station `i` hangs from an earlier station `p` (`p < i`) and has urgency `u_i`.

An inspector works day by day, starting on day `1`. A station is **open** on a day if it is the junction, or its parent station was checked **on an earlier day**. Each day the inspector checks the two open unchecked stations with the highest urgency (only one, if only one is open). Equal urgency: the smaller station number first.

A station checked on day `d` costs `u × d`.

**Find the total cost after all stations are checked.**

Write the function `waitingCost(n, parent, u)` (in Python and C: `waiting_cost`) that returns this total.
