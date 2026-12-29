Count the substrings of `s` that look exactly the same seen in a mirror.

Seen from behind glass, a stretch of letters appears in reverse order and each letter is flipped:

- `i`, `l`, `o`, `v`, `w`, `x` look the same;
- `b` looks like `d`, and `d` looks like `b`;
- `p` looks like `q`, and `q` looks like `p`;
- every other letter looks like no letter at all.

A **stretch** is a non-empty run of neighbouring letters of `s`. It is **glass safe** if the text seen from behind is exactly the stretch itself. `bod` is glass safe, but `bob` is not.

**Count the glass safe stretches.** Stretches at different places count separately, even if their text is equal.

Write the function `countMirror(s)` (in Python and C: `count_mirror`).
