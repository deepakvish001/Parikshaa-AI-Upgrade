**Find the total cost after all stations are checked.**

- A line branches out as a tree of `n` stations. Station `1` is the junction. Every other station `i` hangs from an earlier station `p` (`p < i`) and has urgency `u_i`.
- Days start at `1`. A station is **open** on a day if it is the junction, or its parent was checked **on an earlier day**.
- Each day the two open unchecked stations with the highest urgency are checked (only one, if only one is open). On equal urgency, the smaller station number first.
- A station checked on day `d` costs `u × d`.

Write `waitingCost(n, parent, u)` (in Python and C: `waiting_cost`) that returns this total.
