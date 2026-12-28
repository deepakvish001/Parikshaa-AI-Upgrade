Beside a railway line stands a sensor box. Whenever a wheel rolls past, it notes `d` readings: shaking, sound, heat and so on. For one box, number `0`, a workshop later opened every wheel and wrote down whether it had a **flat spot** (`1`) or not (`0`). Now `g` more boxes, numbered `1` to `g`, stand at other places. **For the wheels that pass these other boxes, say which have a flat spot.** Nobody opened any of them. You design the method yourself.

What the engineers know:

- All boxes are the same model and measure the same things in the same order, but each was mounted by hand. In **each column each box has its own zero point and its own scale**, and nobody noted them. A reading of 300 may be high at one box and low at the next.
- The same trains pass everywhere: at every box, box `0` too, **half of the wheels have a flat spot**, and wheels behave in the same way.
- The readings of one wheel hang together. No single column decides; the two kinds of wheels differ in how the columns stand to each other.
- On some lines the electronics now and then write a **wild value** in one column, thousands away from the rest, while the other columns of that wheel are fine.
- A program trained on box `0` was right for 95 of 100 wheels there. At the other boxes it was hardly better than tossing a coin.

The score is taken over all wheels at the other boxes, of all cases in one test file:

$$\text{score} = \frac{\#\{\text{wheels judged right}\}}{\#\{\text{wheels to judge}\}}$$

An answer passes when $\text{score} \ge 0.86$.

**Write `flat_wheels(home, flat, box, away)`.** `home` is a float array of shape `(n, d)` with the readings of box `0`, `flat` holds its `n` labels. `away` has the shape `(q, d)`, and `box` holds the `q` box numbers from 1 to `g`. Return `q` whole numbers, 0 or 1. Do not change the inputs.

The program around your function reads the cases and prints your answers.
