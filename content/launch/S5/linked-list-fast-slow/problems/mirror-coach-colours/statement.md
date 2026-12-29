A train is a linked list of `n` coaches numbered `1` to `n`. Coach `i` has colour code `val[i]` and is coupled to coach `nxt[i]`; the first coach is `h`, and the last has `nxt = 0`. It is a **mirror train** if its codes read the same from the front and from the back.

**For each train, print `YES` if it is a mirror train and `NO` otherwise. On the next line, print the colour codes from the first coach to the last.**

The second line checks that your work left the train as it was. You may change the links while checking, using only a few variables, but restore them, then walk the train again from `h`.

The coaches are nodes in arrays: `val[i]` is the value of node `i`, `nxt[i]` is its `next`, and `0` plays the role of `nullptr` / `null`. You may walk the arrays or build real nodes.

Write two functions:

- `reverseChain(nxt, start)` (in Python and C: `reverse_chain`) reverses the chain that starts at `start` and ends at `0`, and returns its new first coach;
- `isMirror(val, nxt, head)` (in Python and C: `is_mirror`) says whether the train is a mirror train, and leaves `nxt` exactly as it was.

Idea: find the middle with a slow and a fast pointer, reverse the second half, compare the halves, then reverse it back. One coach is a mirror train.
