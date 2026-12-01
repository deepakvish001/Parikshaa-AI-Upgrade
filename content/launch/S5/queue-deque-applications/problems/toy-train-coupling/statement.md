At the Dussehra fair in Mysuru, Raju runs a toy train for children. Coaches can be coupled at the **engine end** (the front) or at the **back**, and they can be uncoupled only from one of the two ends. Parents keep asking Raju how far their child's coach is from the engine.

There are `q` commands, one per line. Every coach has a number, and every coach number is attached at most once in the whole input.

- `F x`: attach coach `x` next to the engine.
- `B x`: attach coach `x` at the back.
- `f`: detach the coach next to the engine. The answer is its number, or `EMPTY` if the train has no coaches.
- `b`: detach the last coach. The answer is its number, or `EMPTY` if the train has no coaches.
- `P x`: the answer is the position of coach `x` counted from the engine (the coach next to the engine is at position 1), or `GONE` if coach `x` is not attached right now.

**Run the commands in order and print the answer to every `f`, `b` and `P` on its own line.**

Write five functions: `attachFront(x)`, `attachBack(x)`, `detachFront()`, `detachBack()` and `positionOf(x)`. The two detach functions return `-1` for an empty train, and `positionOf(x)` returns `-1` when coach `x` is not attached. In Python and C the names are `attach_front`, `attach_back`, `detach_front`, `detach_back` and `position_of`. Every command must take `O(1)` time.
