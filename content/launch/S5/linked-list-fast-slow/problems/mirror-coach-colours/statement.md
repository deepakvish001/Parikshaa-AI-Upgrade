For the Holi special, Sitapur loco shed paints every coach of a train in one colour. Each colour has a code. The shed calls a train a **mirror train** if its colour codes read the same from the engine to the guard van as from the guard van to the engine.

The train is a linked list. There are `n` coaches, numbered `1` to `n`. Coach `i` has the colour code `val[i]`, and it is coupled to coach `nxt[i]` behind it. The engine pulls coach `h`, the first coach. The last coach has `nxt = 0`. Every coach is on the train exactly once, but the numbers are in no special order.

**For each train, print `YES` if it is a mirror train and `NO` otherwise. Then, on the next line, print the colour codes of the train from the first coach to the last, separated by spaces.**

The second line is a check. The shed's rule is that you may re-couple coaches while you check, using only a few variables, but the train must leave exactly as it came. So after your check, walk the train again from coach `h` and print what you see.

The coaches are nodes kept in arrays: `val[i]` is the value of node `i`, `nxt[i]` is its `next`, and `0` plays the role of `nullptr` / `null`. You may walk the arrays, or build real nodes with pointers (C++) or references (Java).

Write two functions:

- `reverseChain(nxt, start)` (in Python and C: `reverse_chain`) reverses the chain that starts at coach `start` and ends at `0`, and returns its new first coach;
- `isMirror(val, nxt, head)` (in Python and C: `is_mirror`) returns whether the train is a mirror train, and leaves `nxt` exactly as it was.

The idea: find the middle with a slow and a fast pointer, reverse the second half, compare the two halves, then reverse the second half back. A train of one coach is a mirror train.
