An editor has a reel of `n` frames, each with a brightness. She never copies frames. She only looks at a **view**: a run of neighbouring frames, held as `struct Slice { const int *ptr; int len; };`, where `ptr` is its first frame. At the start the view is the whole reel.

Write two functions:

- `struct Slice cut(struct Slice s, int from, int count)`: the view of `count` frames of `s`, starting at its `from`-th frame (1 is the first of `s`). If `s` has fewer frames from there, take only those. If `from` is greater than `s.len`, the result is empty.
- `long long total(struct Slice s)`: the sum of the brightness in `s`.

The program around them is written for you. There are three kinds of command:

- `1 from count`: the view becomes `cut(view, from, count)`.
- `2 pos value`: frame `pos` of the whole reel gets the brightness `value`.
- `3`: the view becomes the whole reel again.

After every command it prints the view.
