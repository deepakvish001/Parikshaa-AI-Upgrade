**Write the class `Journey`**, a barrier for rider threads that join at station `b` and leave at station `d`, over stations `1, 2, ..., s`. A rider finishes one task at each station from `b` to `d`; the train leaves only when **everyone on board** has finished. The guard is the main thread.

- `void board()`: the guard calls it once for every rider who boards at the current station, before that rider's thread starts.
- `void finishStation()`: a rider who travels on has finished this station's task. It returns only after the train has left this station.
- `void getOff()`: a rider at station `d` has finished the last task and leaves for good. It does **not** wait.
- `int leaveStation()`: the guard calls it once per station. It waits until every rider on board has called `finishStation` or `getOff`, lets the train leave, and returns how many riders are still on board.

The program around the class is written for you. If the threads stay stuck, it prints `STUCK`.
