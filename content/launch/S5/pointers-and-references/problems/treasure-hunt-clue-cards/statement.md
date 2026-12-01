At the school fest, Riya runs the treasure hunt. She has `n` clue cards, numbered `1` to `n`. Card `i` has a number of points `val[i]` written on it, and the number of the next card to read, `nxt[i]`. If `nxt[i]` is `0`, there is no next card: the hunt ends there.

A team starts at card `s`. They read card `s`, then the card it names, then the card that one names, and so on, until a card says `0`.

**Print the points on every card the team reads, in the order they read them.**

The cards are a chain of nodes kept in arrays: `val[i]` is the value of node `i`, and `nxt[i]` is its arrow to the next node, with `0` as null. You may follow the arrays directly, or build real nodes with pointers (C++) or references (Java) and walk them. Both are fine.

Write the function `walkChain(start, val, nxt)` (in Python and C: `walk_chain`). It returns the values on the cards read from `start`, in order.

Some facts to keep in mind:

- The chain from `s` always ends at `0`. No card on it is read twice.
- Cards the team never reaches can point anywhere. They do not matter.
- Card `s` itself is always read, so the answer has at least 1 number.
- The next card is `nxt[cur]`, **not** `cur + 1`. The chain can jump around in any order.
