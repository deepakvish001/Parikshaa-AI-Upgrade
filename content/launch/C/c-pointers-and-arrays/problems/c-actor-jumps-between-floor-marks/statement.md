On a film set, `n` marks lie in a row on the floor, numbered 1 to `n`. Each mark has a count of how many times the actor has been sent there, starting at a given value. The actor starts on mark 1. The director then calls `q` jumps: `d` marks forward, or backward when `d` is negative. **A jump that would leave the row is ignored**, and the actor stays.

Write two functions:

- `int *moveActor(int *at, int *first, int n, int d)`: `at` points to the actor's mark and `first` to mark 1. Return a pointer to the mark the actor is on after the call.
- `int markNumber(const int *at, const int *first)`: return the number of the mark `at` points to.

The program around them is written for you. After every call it adds 1 to the count through your pointer and prints the mark number and the new count.
