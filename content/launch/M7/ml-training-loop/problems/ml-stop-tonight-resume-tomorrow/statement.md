Save a training run so that resuming it gives **the same weights after every step, to the last decimal**, as if it never stopped.

The starter gives the class `Run`. It fits $\hat{y} = X w$ with small batches, momentum, a rate that warms up and a fresh shuffle every epoch, and it remembers the weights of its best epoch. `run.step()` does one batch. Read the class well: which fields does a step change?

**Write two functions.**

1. `pack(run)` returns a dictionary with everything needed to go on later. It will be written to a text file with `json.dumps`, so it may hold only plain Python numbers, strings, booleans, lists and dictionaries, no arrays. It is a snapshot: the run goes on after it, and the snapshot must not change with it.
2. `unpack(state, X, y, settings)` gets the dictionary back from the file, the same data and settings, and returns a `Run` that goes on from the snapshot. `Run(X, y, **settings)` makes a run at its very beginning.

`X`, `y` and `settings` are stored elsewhere; do not pack them. Python's `json` keeps every float exactly, `inf` too.

The program plays `k` power cuts. For each it goes to step `save`, calls `pack`, goes on to step `crash` and throws the run away. Then it calls `unpack` and goes on from step `save`. In the end it runs to step `total`.
