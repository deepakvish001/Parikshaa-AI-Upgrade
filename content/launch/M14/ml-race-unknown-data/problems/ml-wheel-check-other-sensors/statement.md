**Say which wheels passing other sensor boxes have a flat spot**, training on one labelled box.

**Write `flat_wheels(home, flat, box, away)`.** `home` `(n, d)` floats: readings of box `0`; `flat` its `n` labels (`1` flat spot, `0` not). `away` `(q, d)`, `box` the `q` box numbers 1 to `g`. Return `q` whole numbers, 0 or 1. Do not change the inputs. Other boxes have no labels.

What the engineers know:

- All boxes are the same model, same readings in the same order, but hand mounted: **each column of each box has its own zero and scale**, unrecorded. 300 may be high at one box and low at the next.
- The same trains pass everywhere: at every box, `0` too, **half the wheels have a flat spot**, and wheels behave the same way.
- No single column decides; the two kinds differ in how columns relate.
- Sometimes one column gets a **wild value**, thousands from the rest, while others are fine.
- A program trained on box `0` was right for 95 of 100 there, hardly better than a coin elsewhere.

Over all away wheels of a file:

$$\text{score} = \frac{\#\{\text{wheels judged right}\}}{\#\{\text{wheels to judge}\}}$$

You pass when $\text{score} \ge 0.86$.
