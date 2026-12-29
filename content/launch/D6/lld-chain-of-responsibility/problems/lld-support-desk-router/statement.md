**Write the classes `Agent`, `Waiting` and `Router`**, so that each support ticket goes to the first desk that can take it, and to the waiting list when none can.

Given are `Ticket` with the fields `id`, `topic` and `weight`, the interface `Clock` with `hour()` from 0 to 23, and the interface `Desk`:

- `name()` returns the desk's name.
- `offer(ticket)`: the desk takes the ticket and returns `true`, or returns `false` and stays as it was.
- `finish(id)`: when the desk holds an open ticket with this id, the ticket is gone and the answer is `true`. Otherwise `false`.

`Agent(name, topics, from, to, limit, clock)` is a `Desk`. The agent takes a ticket when all three hold:

- its topic is in `topics`;
- the agent is at work **at the moment of the offer**: from hour `from` on, before hour `to`. When `from` is larger than `to`, the shift goes over midnight. When they are equal, it lasts the whole day;
- the weights of the agent's open tickets and of this one together are at most `limit`.

`load()` returns the sum of the weights of the open tickets.

`Waiting(name)` is a `Desk` that takes every ticket. `ids()` returns the ids of its open tickets in the order in which they came.

`Router(waiting)`:

- `add(desk)` puts a desk at the end of the row, but always before `waiting`.
- `route(ticket)` offers the ticket to the desks in order until one takes it, and to `waiting` last. Returns the name of the desk that took it. When a ticket with this id is still open anywhere, no desk is asked and the answer is `again`.
- `close(id)` finishes the open ticket. Returns the name of the desk that held it, or `none`. The id may be used again afterwards.
- `retry()` goes over the waiting tickets, the oldest first, and offers each one to the desks in the row, from the first on, until one takes it. A ticket that is taken leaves the waiting list; the others keep their order. Returns the ids that were taken, in that order.

The program fills one and the same list of topics anew for each agent. It also has a `Desk` of its own, `Robot`, which writes down each offer.
