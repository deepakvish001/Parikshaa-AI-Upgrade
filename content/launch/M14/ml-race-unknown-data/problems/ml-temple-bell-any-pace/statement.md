A temple has a few bell tunes, one for each kind of prayer. A phone in the yard records how loud the bell is, several times a second, so one ringing becomes a row of numbers.

You get some recordings with the name of their tune and many without. **Name the tune of every recording that has no name.** You may use any method; only the score counts.

What the temple's record keeper says about the data:

- A tune is a fixed order of strikes, some soft, some hard. Each strike is loud at once and then dies away.
- Different people ring. One is quick, one is slow, and most of them change their pace **in the middle** of a tune. So two recordings of one tune rarely have the same length.
- The phone is not always at the same distance from the bell, and there is some street noise. A recording may begin or end with a little silence.

**Write `name_tunes(train, labels, queries, k)`.** `train` and `queries` are lists of 1-D float arrays of different lengths. `labels` is a 1-D whole-number array with the tune (`0` to `k - 1`) of each row of `train`. Return one tune number for each row of `queries`, in order.

The judge takes all cases of a test file together:

$$\text{score} = \frac{\text{recordings named right}}{\text{all recordings to be named}}$$

A file is accepted when the score is **at least 0.80**. The answers shown in the samples are those of our own solution; yours may differ.

The first line of a case is a ticket. Its first two numbers are only a receipt for the judge and carry no clue.
