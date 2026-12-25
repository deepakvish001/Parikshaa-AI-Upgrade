A junction asks several signal cabins for a route at once. The first cabin to answer, **yes or no**, decides. All the others must then be told to stop.

**Write the function `raceAndStop(runners)`.** Each runner is an object with a property `job` (a number or a promise) and a method `stop()`. Return a promise that settles like the **first** job to settle: it fulfils with its value or rejects with its reason. A number counts as already fulfilled.

When that happens:

- call `runner.stop()` on **every other** runner, in the order of the array, **exactly once**. Never call it on the winner.
- some `stop()` calls throw. That changes nothing: the rest must still be stopped.

If several jobs are already settled when you are called, the one with the smallest position wins. With no runners the promise stays pending for ever and nothing is stopped.

Do not use `Promise.all`, `allSettled`, `race` or `any`: the program removes them.
