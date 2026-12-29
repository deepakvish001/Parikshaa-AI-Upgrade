**Name the tune of every unnamed temple bell recording**, from some named ones and many without.

**Write `name_tunes(train, labels, queries, k)`.** `train`, `queries` are lists of 1-D float arrays of different lengths (loudness, several times a second). `labels` is a 1-D whole-number array: tune (`0` to `k - 1`) of each `train` row. Return one tune per `queries` row, in order.

About the data:

- A tune is a fixed order of strikes, soft or hard; each is loud at once and then dies away.
- Different people ring: some quick, some slow, and most change pace **in the middle** of a tune, so recordings of one tune rarely match in length.
- The phone is not always the same distance from the bell, there is street noise, and a recording may start or end with silence.

Over all cases of a file:

$$\text{score} = \frac{\text{recordings named right}}{\text{all recordings to be named}}$$

Accepted when the score is **at least 0.80**. Sample answers are from our solution; yours may differ. A case's first two numbers are a ticket receipt with no clue.
