**Write two functions** for an actor who jumps along `n` marks in a row, numbered 1 to `n`. A jump `d` goes forward, or backward when `d` is negative. **A jump that would leave the row is ignored**, and the actor stays.

- `int *moveActor(int *at, int *first, int n, int d)`: `at` points to the actor's mark and `first` to mark 1. Return a pointer to the mark the actor is on after the call.
- `int markNumber(const int *at, const int *first)`: return the number of the mark `at` points to.

Each mark has a count of how many times the actor was sent there. The actor starts on mark 1 and gets `q` jumps. The program around the functions is written for you. After every call it adds 1 to the count through your pointer and prints the mark number and the new count.
