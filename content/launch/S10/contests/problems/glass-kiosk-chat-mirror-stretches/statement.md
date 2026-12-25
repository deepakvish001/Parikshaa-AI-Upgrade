A help desk kiosk shows the chat on a glass screen, and people behind the glass see it flipped left to right. Some letters still look like letters after the flip:

- `i`, `l`, `o`, `v`, `w`, `x` look the same;
- `b` looks like `d`, and `d` looks like `b`;
- `p` looks like `q`, and `q` looks like `p`;
- every other letter looks like no letter at all.

A **stretch** is a non-empty run of neighbouring letters of the message `s`. Seen from behind, its letters appear in reverse order and each one is flipped. A stretch is **glass safe** if what is seen from behind is exactly the same text as the stretch itself.

For example, `bod` is glass safe, but `bob` is not.

**Count the glass safe stretches.** Stretches at different places are counted separately, even if their text is equal.

Write the function `countMirror(s)` (in Python and C: `count_mirror`) that returns the count.
