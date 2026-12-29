**Name both hand signs in every photo** where two players shine two different signs on a wall at once and their light adds up, learning from one-sign photos.

**Write `read_two_signs(train, labels, photos, side, k)`.** `train`, `photos` float arrays, one photo per row: `side * side` brightness values, row by row from the top. `labels`: sign (`0` to `k - 1`) of each `train` row. Return whole numbers `(len(photos), 2)`; order within a row does not matter.

About the data:

- Every sign has the same palm in the middle; only fingers differ.
- The torches are not equally strong: the weaker can give less than half the light.
- With one sign the player stood exactly in the middle. With two, each may be off by one cell left or right and up or down, independently.
- Ground lamps also fall on the wall, more on one side, differently per photo; the camera adds grain.

Over all cases of a file:

$$\text{score} = \frac{\text{photos with both signs right}}{\text{all photos to be read}}$$

Accepted when the score is **at least 0.85**. Sample answers are our solution's. A case's first two numbers are a ticket receipt with no clue.
