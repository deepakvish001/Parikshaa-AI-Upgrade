There are `n` clue cards numbered `1` to `n`. Card `i` has points `val[i]` and the next card `nxt[i]`, with `0` meaning the hunt ends. A team starts at card `s` and follows the chain. **Print the points on every card the team reads, in reading order.**

The cards are nodes in arrays: `val[i]` is the value of node `i`, `nxt[i]` its arrow, `0` as null. Follow the arrays or build real nodes.

Write the function `walkChain(start, val, nxt)` (in Python and C: `walk_chain`) that returns the values read from `start`, in order.

- The chain from `s` always ends at `0`; no card on it is read twice.
- Cards never reached can point anywhere.
- Card `s` is always read, so the answer has at least 1 number.
- The next card is `nxt[cur]`, **not** `cur + 1`.
