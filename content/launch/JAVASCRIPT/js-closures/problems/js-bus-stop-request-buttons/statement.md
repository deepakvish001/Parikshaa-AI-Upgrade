A bus has `n` seats. The passenger on seat `i` has told the conductor where they get down. Every seat gets its own request button.

**Write the function `makeButtons(stops)`.** `stops` is an array of `n` words; `stops[i]` is the stop of seat `i + 1`. Return an array of `n` functions. The function at index `i`, when called, returns the text `seat stop times`:

- `seat` is `i + 1`,
- `stop` is `stops[i]`,
- `times` is how often **this** button has been pressed, this press included.

Two seats may have the same stop. Their buttons still count separately.

The program around your function is written for you. It first makes all buttons and presses them later.
