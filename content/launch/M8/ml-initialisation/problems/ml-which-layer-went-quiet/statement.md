From a table of per-layer gradient norms, name what is wrong with each run.

Each row of `norms` is one run; its `L` columns are layers 1 to `L`, **layer 1 next to the input**. The gradient travels from layer `L` back to layer 1. A layer with norm above 0 is alive.

**The growth.** Over the alive layers, with $x$ the layer number and $y = \log_{10}(\text{norm})$, the least squares line has slope

$$b = \frac{\sum (x - \bar{x})(y - \bar{y})}{\sum (x - \bar{x})^2}$$

where $\bar{x}$, $\bar{y}$ are means over the alive layers. The growth is $g = -b$: how much the log norm goes up per layer on the way **back**. With fewer than 2 alive layers it is 0.

**The verdict.** Use the first rule that fits:

1. `silent`: fewer than 2 layers are alive.
2. `dead`: some layer has norm 0 although a layer with a **smaller** number is alive. Name the smallest such dead layer.
3. `vanishing`: layer 1 has norm 0, or $g \cdot (L - 1) \le -3$.
4. `exploding`: $g \cdot (L - 1) \ge 3$.
5. `healthy`: everything else.

**Write `read_run(norms)`.** `norms` is a 2-D float array of shape `(runs, L)`. Return three lists or arrays with one entry per run: the growth, the verdict word, and the dead layer number (0 when the verdict is not `dead`).
