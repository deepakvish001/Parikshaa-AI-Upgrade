At a festival show, players hold up **hand signs** cut from card, with a torch behind each. A sign shines on the wall as a small picture. You get some photos of the wall with **one** sign each and its number. In the photos to be read, **two different players shine two different signs at the same time**, and where light falls on light it adds up.

**Name both signs in every such photo.** You may use any method; only the score counts.

What the show's cameraman says about the data:

- Every sign has the same palm in the middle; only the fingers differ.
- The two torches are not equally strong. The weaker one can have less than half the light of the other.
- With one sign, the player stood exactly in the middle. With two, each player may be off by one cell to the left or right and by one cell up or down, each in his own way.
- The lamps of the ground also fall on the wall, more on one side than on the other, and differently in every photo. The camera adds a little grain.

**Write `read_two_signs(train, labels, photos, side, k)`.** `train` and `photos` are float arrays with one photo a row, `side * side` brightness values, row after row of the wall from the top. `labels` holds the sign (`0` to `k - 1`) of each row of `train`. Return a whole-number array of shape `(len(photos), 2)`; the order of the two signs in a row does not matter.

The judge takes all cases of a test file together:

$$\text{score} = \frac{\text{photos with both signs right}}{\text{all photos to be read}}$$

A file is accepted when the score is **at least 0.85**. The answers shown in the samples are those of our own solution; yours may differ.

The first line of a case is a ticket. Its first two numbers are only a receipt for the judge and carry no clue.
