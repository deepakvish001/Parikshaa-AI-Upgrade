A toy train couples coaches at the **engine end** (front) or the **back**, and uncouples only from an end. Each coach number is attached at most once in the whole input. Process `q` commands:

- `F x`: attach coach `x` next to the engine; `B x`: attach it at the back;
- `f`: detach the coach next to the engine; `b`: detach the last coach. Answer its number, or `EMPTY`;
- `P x`: answer the position of coach `x` from the engine (next to the engine is 1), or `GONE` if it is not attached now.

**Print the answer to every `f`, `b` and `P`.**

Write five functions: `attachFront(x)`, `attachBack(x)`, `detachFront()`, `detachBack()` and `positionOf(x)`. The detach functions return `-1` for an empty train, and `positionOf(x)` returns `-1` when `x` is not attached. In Python and C the names are `attach_front`, `attach_back`, `detach_front`, `detach_back` and `position_of`. Every command must be `O(1)`.
