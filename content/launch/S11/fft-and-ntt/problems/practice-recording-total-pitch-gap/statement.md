A recording has `n` notes, each with a pitch from `1` to `10`. A short phrase has `m` notes.

The phrase may be laid on the recording so that it starts at note `s` and covers notes `s, s+1, ..., s+m-1`. The **gap** of this start is the sum, over all `m` places, of `|recording pitch − phrase pitch|`.

**Find the gap of every start `s = 1, 2, ..., n−m+1`.**

Write the function `pitchGaps(recording, phrase)` (in Python and C: `pitch_gaps`) that returns these numbers in order.
