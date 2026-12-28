At a village cricket ground a hand-made scoreboard shows one small painted **sign** for each event: four, six, wicket and so on. A phone on a pole takes a photo of `14 × 14` light readings each time. **For new photos, name the sign.** You design the method yourself.

What the scorer knows about the photos:

- The ground has its own set of `k` signs, numbered `0` to `k - 1`. A few old photos of each sign come with their right number.
- A sign is painted in light paint, fits in 6 by 6 readings, and always has the same size and stands upright. The whole sign is in the photo, but **the pole swings, so it can be anywhere in it**.
- The light changes from photo to photo: how dark the board is, and how strongly the paint shines.
- In the evening the sun comes from one side. The board then gets **steadily lighter from one side to the other**, in any direction, and this can be stronger than the paint itself.
- Every reading also has a little grain of its own.

The score is taken over all new photos of all cases in one test file:

$$\text{score} = \frac{\#\{\text{new photos with the right sign}\}}{\#\{\text{new photos}\}}$$

An answer passes when $\text{score} \ge 0.85$.

**Write `name_signs(old, names, new)`.** `old` is a float array of shape `(n, 14, 14)`, `names` holds the `n` sign numbers, and `new` has the shape `(q, 14, 14)`. Return `q` whole numbers. Do not change the inputs.

The program around your function reads the cases and prints your answers.
