On a festival night, small lamps are set afloat from a few ghats (river steps). The lamps of one ghat follow each other along **one bent stream**. Streams may wind around each other but do not cross. At midnight a drone writes down the place of every lamp. Only **one to three lamps of each ghat** carry a mark that tells where they came from.

**Name the ghat of every lamp.** You may use any method; only the score counts.

What the drone's pilot says about the data:

- The lamps of a ghat leave at nearly even times, so a stream has no long empty part. It is narrow, with lamps a little to the left and right of its middle.
- A lamp may be much nearer to a mark of another ghat than to any mark of its own.
- The map is turned by an unknown angle, and its unit of length is unknown too.
- A few lamps were blown away and now float just anywhere. Nobody can say which ones, and they do not count in the score.

**Write `trace_lamps(spots, marks, k)`.** `spots` is a float array of shape `(n, 2)`. `marks` is a 1-D whole-number array: the ghat (`0` to `k - 1`) of a marked lamp and `-1` for a lamp without a mark. Return one ghat number for each lamp, in order, also for the marked ones.

The judge takes all cases of a test file together. It leaves out the marked lamps and the blown-away ones:

$$\text{score} = \frac{\text{counted lamps named right}}{\text{all counted lamps}}$$

A file is accepted when the score is **at least 0.80**. The answers shown in the samples are those of our own solution; yours may differ.

The first line of a case is a ticket. Its first two numbers are only a receipt for the judge and carry no clue.
