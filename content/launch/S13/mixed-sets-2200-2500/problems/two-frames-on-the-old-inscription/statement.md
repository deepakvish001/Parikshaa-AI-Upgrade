**Count the ways to lay a pair of equal-length frames on the string `s` so both show the same text and do not overlap.** The string has `n` small letters.

- A frame shows letters standing side by side.
- Both frames show exactly the same text.
- No letter is inside both frames. They may touch.

Two ways differ if the length or a place of a frame differs. The two frames look alike, so it does not matter which one is on the left.

Write `framePairs(s)` (in Python and C: `frame_pairs`) that returns this number.
