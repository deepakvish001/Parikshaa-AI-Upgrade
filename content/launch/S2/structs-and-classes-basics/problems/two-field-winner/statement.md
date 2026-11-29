The hill school at Mussoorie holds a Monsoon Hill Run. On the way up, each runner collects stamps at checkpoints, and every stamp is worth points. At the top, the coach notes each runner's **name**, **points** and **time** in seconds.

You get `n` runners. Each runner is one record with three fields: a name, points and time.

**Print the name of the winner.**

The winner is decided like this:

- The runner with the **most points** wins.
- If two or more runners share the most points, the one with the **smallest time** among them wins.
- If they still tie (same points and same time), the runner who comes **first** in the input wins.

Keep each runner as a record: `struct Runner` in C++, `static class Runner` in Java. Then write two functions:

- `beats(a, b)` takes two runners and returns `true` when `a` is strictly better than `b`.
- `winnerIndex(runners)` takes the list of runners and returns the **index** of the winner.

The starter code already reads the input into the list and prints the name of the runner at the index you return.
