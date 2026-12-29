Stop a server for an update without losing the ticket sales that are running on it.

A metro station has two servers, and a router spreads the sales over them. At the last update a passenger had paid, the server was stopped, and no ticket came out.

**Write `shut_down(server, notice, limit)`.** The order to stop comes at second `0`. `server` is given:

- `server.say_not_ready()`: tells the router to use the other server. It notices late: for `notice` more seconds new sales still come here.
- `server.close_door()`: from now on every new sale is refused.
- `server.open_sales()`: the sales running now, in the order they began, as dicts with `id` and `paid` (`true` once the money is taken).
- `server.keep(id)`: writes a sale down, so that the updated server finishes it.
- `server.cancel(id)`: ends a sale; the passenger must start again.
- `server.stop()`: ends the program. Sales still open are lost.
- `server.now()` gives the second, `server.sleep(s)` waits `s` whole seconds.

**Do this:**

1. Tell the router at once. Close the door at second `notice`, not before and not later, even if no sale is running.
2. Then look every second, starting right away, and stop the server in the first second in which no sale is open.
3. If sales are still open at second `limit`, counted from the order to stop: `keep` each one **paid by then**, `cancel` the others, in the order in which they began. Then stop.

The program around your function plays the server and the router, and prints what happened.
