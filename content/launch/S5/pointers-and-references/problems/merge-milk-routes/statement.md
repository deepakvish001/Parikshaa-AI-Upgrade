Every morning two milkmen, Bhau and Ganesh, deliver milk packets to the flats of Shivaji Nagar. There are `n` packets, numbered `1` to `n`. Each packet has a delivery time `time[i]`, in minutes after midnight (from `1` to `1440`).

Bhau's packets form **route A** and Ganesh's packets form **route B**. Each route is a chain of links: `a` is the first packet of route A, `b` is the first packet of route B, and `next[i]` is the packet that comes after packet `i` on its own route, or `0` if packet `i` is the last one. A route can be empty (its first packet is `0`), but not both. Every packet is on exactly one route.

Each route is already in time order: on a route, no packet has an earlier time than the packet before it.

Today Ganesh is down with fever, so Bhau carries everything on one route, again in time order. He builds it like this:

- he looks at the first packet left on route A and the first packet left on route B;
- the one with the earlier time goes next on the new route;
- if both have the **same time, the packet from route A goes first**;
- when one route is used up, the rest of the other route follows in its own order.

**Print the packet numbers of the new route, in order.**

Write a function `mergeRoutes(tm, nxt, a, b)` (in Python and C: `merge_routes`) that **relinks the packets**, without copying them into a new list, and returns the first packet of the new route. You may use real nodes with pointers or references, or the arrays as the input gives them, where `0` plays the role of `nullptr` / `null`.

> **Note:** Keep a pointer `tail` to the last packet of the new route, and start it at a dummy packet. Each step links one packet behind `tail` and moves `tail` onto it. At the end, one link joins the rest of the route that is left over.
