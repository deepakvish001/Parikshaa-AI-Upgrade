A godown keeps `n` crates in one row, each with a tag number. A request `i x j y` names two lots: lot A is the `x` crates starting at place `i`, and lot B is the `y` crates starting at place `j`. Places count from 1, and lot A ends before lot B begins.

**The two lots trade places.** Lot B now starts at place `i`. After it come the crates that stood between the lots, and after those comes lot A. Inside each of the three parts the order stays the same. The lots may have different lengths, so the middle crates may move.

**Write the function**

```c
void exchange(int *a, int x, int *b, int y);
```

`a` points to the first crate of lot A and `b` to the first crate of lot B, in the same array. Rearrange the crates in place, with pointers. `main` calls it for every request and prints the final row.
