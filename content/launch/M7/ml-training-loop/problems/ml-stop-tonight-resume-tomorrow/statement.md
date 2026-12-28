The power in the pottery class goes off at night, and the computer that trains there goes off with it. The run must go on the next day **as if nothing had happened**: the same weights after every step, to the last decimal.

The starter gives the class `Run`. It fits $\hat{y} = X w$ with small batches, momentum, a rate that warms up, a fresh shuffle in every epoch, and it remembers the weights of its best epoch. `run.step()` does one batch. Read the class well: which of its fields does a step change?

**Write two functions.**

1. `pack(run)` returns a dictionary with everything that is needed to go on later. The dictionary will be written to a text file with `json.dumps`, so it may hold only plain Python numbers, strings, booleans, lists and dictionaries, no arrays. It is a photo of this moment: the run goes on after it, and the photo must not change with it.
2. `unpack(state, X, y, settings)` gets the dictionary back from the file, the same data and the same settings, and returns a `Run` that goes on from the photo. `Run(X, y, **settings)` makes a run that stands at its very beginning.

`X`, `y` and `settings` are safe on another disk; do not pack them. Python's `json` keeps every float exactly, `inf` as well.

The program around your functions plays `k` power cuts. For each it goes to step `save`, calls `pack`, goes on to step `crash` and throws the run away. Then it calls `unpack` and goes on from step `save`. In the end it runs to step `total`.
