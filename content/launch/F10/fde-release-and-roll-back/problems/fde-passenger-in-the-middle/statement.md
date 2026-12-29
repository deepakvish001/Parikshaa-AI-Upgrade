Each metro station has two servers, and a small router spreads the machines' ticket sales over them. For an update one server is stopped while the other works on. At the last update a passenger had paid, the server was stopped under him, and no ticket came out. Eleven others saw "sale refused".

**Write `shut_down(server, notice, limit)`.** The order to stop comes at second `0`. `server` is given to you:

- `server.say_not_ready()`: tells the router to send new sales to the other server. The router looks only now and then, so for `notice` more seconds new sales still come here.
- `server.close_door()`: from now on this server refuses every new sale.
- `server.open_sales()`: the sales that are running now, in the order they began, as dicts with `id` and `paid` (`true` once the money is taken).
- `server.keep(id)`: writes a sale down, so that the updated server finishes it.
- `server.cancel(id)`: ends a sale; the machine asks the passenger to start again.
- `server.stop()`: ends the program. Sales that are still open are lost.
- `server.now()` gives the second, `server.sleep(s)` waits `s` whole seconds.

What the metro wants:

1. Tell the router at once. Close the door at second `notice`, not before and not later, even if no sale is running.
2. Then let the open sales finish. Look every second, starting right away, and stop the server in the first second in which none is open.
3. If sales are still open at second `limit`, counted from the order to stop: `keep` each one that is **paid by then**, `cancel` the others, in the order in which they began. Then stop.

The program around your function plays the server and the router, and prints what happened.
