A cricket board times every ball with a clock that was started years ago, so a reading can be near ten crore seconds. Scorers keep notebooks, and a notebook has no room for the readings. It may keep only **a few numbers**, however many balls it has seen.

The class `Spread` in the starter is one notebook:

- `add(values)`: note a 1-D float array of new readings (at least one).
- `absorb(other)`: take in everything another notebook has seen, as if its readings had been added here too. `other` itself does not change.
- `report()`: return the number of readings $n$, their mean $\bar{x}$, and their variance, which here divides by $n$. A notebook that has seen nothing reports `0, 0.0, 0.0`.

$$\text{variance} = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

**The class is broken. Repair it**; you may change what a notebook keeps. The scorers saw this:

- in practice, with a clock started at 0, a notebook with only `add` was right, but on the real clock the variance came out as 0, as a number below 0, or many times too large;
- after a notebook with 200 balls absorbed one with 2 balls, even the mean was wrong;
- a report from a new notebook stopped the program.

Notebooks absorb each other again and again, so a count can grow up to $10^{15}$: storing the readings is not possible. The program around the class is right.
