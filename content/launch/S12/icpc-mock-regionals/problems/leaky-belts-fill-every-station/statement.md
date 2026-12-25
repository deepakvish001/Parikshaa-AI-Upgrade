`n` stations stand in a row. Station `i` has `a_i` bolts. Between stations `i` and `i+1` there is a conveyor belt that loses bolts: it swallows up to `w_i` of the bolts put on it.

Before the shift, each belt may be used **at most once**, in one direction of your choice. If `x` bolts are put on belt `i`, then `max(0, x − w_i)` bolts arrive at the other end. A station may pass on bolts that it received. A station cannot send more than it has.

**Find the largest `T` such that every station can end with at least `T` bolts.**

Write the function `bestStock(a, w)` (in Python and C: `best_stock`).
