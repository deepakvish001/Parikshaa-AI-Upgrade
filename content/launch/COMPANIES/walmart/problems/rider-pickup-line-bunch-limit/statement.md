A store has one pickup counter and one line of delivery riders. Riders of the same delivery app like to stand together, but the guard allows a **bunch** of at most `c` riders.

The line is a row of bunches. All riders of one bunch belong to one app. Events happen one after another:

- **A rider of app `g` arrives.** Look only at the **newest** bunch of app `g` (the one started last). If it is still in the line and fewer than `c` riders are waiting in it right now, the rider joins at the end of that bunch. Otherwise the rider starts a new bunch at the back of the line.
- **The counter serves.** The first rider of the front bunch leaves. A bunch with no riders left is removed from the line.

Riders are numbered `1, 2, 3, ...` in the order they arrive.

**For every serve event, report the number of the rider who leaves, or `-1` if nobody is waiting.**

Write the function `serveOrder(c, events)` (in Python and C: `serve_order`). An event `0` is a serve, and an event `g > 0` is the arrival of a rider of app `g`.
