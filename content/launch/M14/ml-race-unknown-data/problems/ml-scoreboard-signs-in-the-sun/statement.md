**Name the painted sign in each new `14 × 14` photo** of light readings from a cricket scoreboard.

**Write `name_signs(old, names, new)`.** `old` `(n, 14, 14)` floats, `names` the `n` sign numbers, `new` `(q, 14, 14)`. Return `q` whole numbers. Do not change the inputs. You design the method.

About the photos:

- The ground has `k` signs, numbered `0` to `k - 1`; a few old photos of each come with the right number.
- A sign is light paint, fits in 6 by 6 readings, has the same size and stands upright. It is wholly in the photo, but **the pole swings, so it can be anywhere in it**.
- How dark the board is and how strongly the paint shines change between photos.
- In the evening the board gets **steadily lighter from one side to the other**, in any direction, possibly stronger than the paint.
- Each reading has a little grain.

Over all new photos of a file:

$$\text{score} = \frac{\#\{\text{new photos with the right sign}\}}{\#\{\text{new photos}\}}$$

You pass when $\text{score} \ge 0.85$.
