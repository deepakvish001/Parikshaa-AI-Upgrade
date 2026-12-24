A bus depot has one wash bay. You get `q` events in time order. Event `i` happens at minute `t[i]`.

- If `g[i] > 0`, a bus arrives with `g[i]` units of grime. Buses are numbered `1, 2, 3, ...` in the order they arrive.
- If `g[i] = 0`, the bay is free and takes one waiting bus.

The **score** of a waiting bus is its grime **plus the number of minutes it has waited**. The bay takes the bus with the highest score at that moment. On a tie it takes the bus with the smaller number.

**For every free-bay event, give the number of the bus taken, or `0` if no bus is waiting.**

Write the function `washOrder(t, g)` (in Python and C: `wash_order`) that returns these numbers in order.
