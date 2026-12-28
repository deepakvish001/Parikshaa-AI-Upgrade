Many deep networks were started, each for one step, and for each layer the length (norm) of its weight gradient was written down. The networks have skip wires, so one layer can be dead while the layers before it still learn. Your job is to read this table and name what is wrong with each run.

Each row of `norms` is one run. Its `L` columns are the layers, numbered 1 to `L`; **layer 1 is next to the input**. The gradient travels from layer `L` back to layer 1. A layer whose norm is above 0 is called alive.

**The growth.** For one run take the alive layers only. With $x$ the number of a layer and $y = \log_{10}(\text{norm})$, the best straight line through these points (least squares) has the slope

$$b = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$$

where $\bar{x}$ and $\bar{y}$ are the means over the alive layers. The growth is $g = -b$: how much the logarithm of the norm goes up for each layer on the way **back**. If fewer than 2 layers are alive, the growth is 0.

**The verdict.** Use the first rule that fits:

1. `silent`: fewer than 2 layers are alive.
2. `dead`: some layer has norm 0 although a layer with a **smaller** number is alive. Name the smallest such dead layer.
3. `vanishing`: layer 1 has norm 0, or $g \cdot (L - 1) \le -3$.
4. `exploding`: $g \cdot (L - 1) \ge 3$.
5. `healthy`: everything else.

**Write `read_run(norms)`.** `norms` is a 2-D float array of shape `(runs, L)`. Return three lists or arrays with one entry per run: the growth, the verdict word, and the number of the dead layer (0 when the verdict is not `dead`).

The program around your function reads the cases and prints the results.
