**Give the answer to every event of kind 2: how many ranges the slip of a branch has now.**

- `n` stations form a tree. Station `1` is the final dock. Every other station `v` feeds its parent `par_v`, where `par_v < v`.
- The **branch** of station `v` is `v` together with all stations that feed it directly or through others.
- Each station holds one crate. The crates have the serial numbers `1` to `n`, each exactly once.
- A slip for a branch lists its serial numbers as ranges, always as few as possible. For example `3, 4, 5, 9` need two ranges: `3-5` and `9-9`.

There are `q` events:

- `1 u v`: the crates at stations `u` and `v` are swapped.
- `2 v 0`: how many ranges has the slip of the branch of `v` now?

Write the function `answerDispatcher(n, parent, serial, queries)` (in Python and C: `answer_dispatcher`).
