On a rock in the desert, explorers find an inscription: one row of `n` small letters, given as the string `s`. They have pairs of paper frames of every length. The two frames of a pair have the same length, and a frame shows some letters that stand side by side.

An explorer lays one pair of frames on the row so that

- both frames show exactly the same text, and
- no letter is inside both frames. The frames may stand right next to each other.

**Count the different ways to lay a pair of frames.** Two ways are different if the length or a place of a frame is different. The two frames of a pair look the same, so it does not matter which one lies on the left.

Write the function `framePairs(s)` (in Python and C: `frame_pairs`) that returns this number.
