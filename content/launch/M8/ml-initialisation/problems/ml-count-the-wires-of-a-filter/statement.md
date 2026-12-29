Compute the fan-in, fan-out and weight spread of a convolution layer from the shape of its weights.

The **fan-in** is the number of wires arriving at one output number; the **fan-out** is the number leaving one input number. A wire joins one input to one output, and many wires share one weight.

A layer reads `in` channels and gives `out` channels, with a filter of some size in each direction, such as 5 (sound) or 3 by 3 (image). With `groups` = g, the input and output channels are each cut into g equal parts: output part 1 is wired **only** to input part 1, and so on. Inside a part, every output channel is wired to every input channel, once for each place of the filter.

The layer is given by its kind, its `groups` and the shape of its weights:

- `conv`: `(out, in / g, k1, k2, ...)`
- `transposed` (makes the picture bigger): `(in, out / g, k1, k2, ...)`

There can be 0 to 3 filter sizes; with none the filter has one place, as in a dense layer. Count with the filter moving one step at a time, far from the borders.

The spread is one of:

- `xavier`: $\sqrt{\frac{2}{\text{fan-in} + \text{fan-out}}}$
- `he-in`: $\sqrt{\frac{2}{\text{fan-in}}}$
- `he-out`: $\sqrt{\frac{2}{\text{fan-out}}}$

**Write `count_wires(shape, kind, groups, rule)`.** `shape` is a tuple of whole numbers. Return the fan-in, the fan-out and the spread.
