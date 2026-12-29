**Write the classes `Trimmed`, `Masked` and `Counted`.** Each one is a source of texts that is wrapped around another source and adds one duty to it.

The interface `Source` is given. It has one method: `read(key)` returns the text kept under `key`, or the empty text `""` when there is none.

- `Trimmed(inner, limit)`: `read(key)` returns the first `limit` characters of what `inner` returns. A shorter text stays whole.
- `Masked(inner, keep)`: `read(key)` puts `*` in the place of every character except the last `keep` ones. A text of `keep` characters or fewer stays as it is.
- `Counted(inner)`: `read(key)` returns what `inner` returns, unchanged. It also has two methods:
  - `reads()`: how many times this object was read, unknown keys too.
  - `letters()`: how many characters this object has returned in all these reads together.

Rules for all three:

- **One `read` of a wrapper makes exactly one `read` of its `inner`.** The program counts how often its shelf is asked.
- Nothing is remembered: the text on the shelf can change between two reads.
- Every `Counted` has its own numbers. There can be many, also in one stack.

The program wraps your classes in any order and mixes in a wrapper of its own, `Flipped`, that turns a text around.
