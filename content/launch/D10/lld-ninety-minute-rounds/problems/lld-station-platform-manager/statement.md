**Write the class `Station`**, which gives platforms to trains, moves them when they are late and tells every listener. Invent any helper classes you like.

The interface `Listener` is given: `hear(train, text)`. The program has its own listeners. Some of them **ask your `Station` a question while they hear**.

`Station(gap)`: times are whole minutes. A train is at its platform from its arrival to its departure. Between a departure and the next arrival on the same platform at least `gap` minutes must pass; two trains that break this are in conflict.

- `addPlatform(name, coaches)`: a platform for trains of at most that many coaches. False if the name is known.
- `addListener(listener)`: hears everything said from now on.
- `plan(train, coaches, arrival, departure)`: the train gets the first platform, in the order of adding, that is long enough and has no conflict. Returns the platform's name; `wait` if there is none, and the train joins the end of the waiting line; `known` if the train's name is in use.
- `delay(train, minutes)`: both times move later. The train keeps its platform if that still has no conflict; else it gets a platform as in `plan`; else it goes to the end of the waiting line. Returns its platform, `wait`, or `unknown`. A waiting train is tried in the same way.
- `cancel(train)`: forgets the train. False if unknown.
- `platformOf(train)`: its platform, `wait` or `unknown`.
- `board(platform)`: a new list of `train:arrival-departure`, by arrival; empty if unknown.
- `conflicts(platform, arrival, departure)`: a new list of the trains in conflict with such a stay, by arrival; empty if unknown.

**After a new platform, a `delay` and a `cancel`**, each waiting train is tried once as in `plan`, in the order of the line.

What is said, in the order in which it happens:

- `platform p` when a train gets a platform other than the one it had
- `waits` when a train joins the line and was not already in it
- `late m` for a delay of `m` minutes, before what follows from it
- `cancelled`

**Everything is said at the end of the call, when all changes are made.** Each text goes to all listeners, in the order of adding, before the next text. Python names: `add_platform`, `add_listener`, `platform_of`.
