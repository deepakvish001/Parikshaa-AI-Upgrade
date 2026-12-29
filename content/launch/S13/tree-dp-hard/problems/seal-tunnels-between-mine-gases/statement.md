Seal tunnels of a tree at the least total cost, so that two different kinds of gas can never reach the same chamber.

- There are `n` chambers. For `i = 2, ..., n`, one tunnel joins chamber `i` to chamber `p_i`, so they form a tree.
- `g_i` is the kind of gas that leaks in chamber `i`; `g_i = 0` means no gas leaks there.
- Gas spreads through every open tunnel, as far as it can.
- Two **different** kinds must never reach the same chamber. The same kind may leak in many chambers and may mix freely.
- You may seal any tunnels. Sealing the tunnel between `i` and `p_i` costs `w_i` rupees, and then no gas passes through it.

**Return the least total cost that keeps every two different gases apart.**

Write `leastSealing(n, up, w, gas)` (in Python and C: `least_sealing`) that returns it.
