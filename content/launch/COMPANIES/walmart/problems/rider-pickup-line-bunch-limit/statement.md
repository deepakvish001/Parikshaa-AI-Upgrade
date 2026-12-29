One line of riders is served at a counter. Riders of the same app stand together in a **bunch** of at most `c` riders, and the line is a row of bunches. **For every serve event, report the number of the rider who leaves, or `-1` if nobody is waiting.**

Events happen one after another:

- **A rider of app `g` arrives.** Look only at the **newest** bunch of app `g` (the one started last). If it is still in the line and fewer than `c` riders are waiting in it right now, the rider joins its end. Otherwise the rider starts a new bunch at the back of the line.
- **The counter serves.** The first rider of the front bunch leaves. A bunch with no riders left is removed.

Riders are numbered `1, 2, 3, ...` in the order they arrive.

Write the function `serveOrder(c, events)` (in Python and C: `serve_order`). An event `0` is a serve, and an event `g > 0` is the arrival of a rider of app `g`.
