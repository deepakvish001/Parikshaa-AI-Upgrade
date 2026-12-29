**Name the ghat of every floating lamp**, from positions and a few marked lamps.

**Write `trace_lamps(spots, marks, k)`.** `spots` `(n, 2)` floats; `marks` 1-D whole numbers: the ghat (`0` to `k - 1`) of a marked lamp, `-1` otherwise. Return one ghat per lamp, in order, marked ones too.

About the data:

- Each ghat's lamps follow each other along **one bent stream**. Streams may wind around each other but do not cross.
- Lamps of a ghat leave at nearly even times, so a stream has no long gap. It is narrow, with lamps slightly left and right of the middle.
- Only **one to three lamps of each ghat** are marked, and a lamp may be much nearer to another ghat's mark than to its own.
- The map is rotated by an unknown angle, and its length unit is unknown.
- A few lamps were blown away and float anywhere; nobody knows which, and they do not count.

The judge takes all cases of a file together, leaving out marked and blown-away lamps:

$$\text{score} = \frac{\text{counted lamps named right}}{\text{all counted lamps}}$$

A file is accepted at a score **at least 0.80**. Sample answers are our own solution's; yours may differ. A case's first two numbers are a ticket receipt and carry no clue.
