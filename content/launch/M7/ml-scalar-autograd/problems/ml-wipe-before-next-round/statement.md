Four parameters $a, w, b, c$ each keep a page in an accounts book. Every round writes one more slope on every page. Some pages are settled each round, some only every few rounds, and some never.

The model and the loss of a round with the row $(x, y)$ are

$$\text{guess} = a \cdot \tanh(w x + b) + c, \qquad \text{loss} = (\text{guess} - y)^2$$

The starter gives a small engine:

- `Entry` holds a `value` and a `slope` (0.0 at first) and remembers how it was made.
- `round_loss(params, x, y)` builds the loss of one row as a new `Entry`.
- `loss.settle()` finds the slope of the loss for every entry below it and **adds** it to that entry's `slope`. It never clears an old slope.

**Write two functions.**

1. `wipe(entries)` sets the `slope` of these entries, and of no others, back to 0.0.
2. `train(params, rows, every, rate)` uses the rows in order, one row a round. Round 1 is the first row. In each round build the loss and settle it. Then look at each parameter `i`: if `every[i]` is not 0 and divides the round number, it is that parameter's day. It moves by `value = value - rate * slope`, with all that stands on its page, and then its page is wiped.

A parameter with `every[i]` equal to 0 never moves and is never wiped. All moves of a round come after that round's settling. `train` changes the four entries in `params` and returns nothing.
