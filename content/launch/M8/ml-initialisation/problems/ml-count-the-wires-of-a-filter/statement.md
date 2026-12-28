A rule for starting weights needs two counts. The **fan-in** is the number of wires that arrive at one output number. The **fan-out** is the number of wires that leave one input number. In a convolution a wire joins one input number to one output number, and many wires share one weight, so the table of weights has to be read with care.

A filter bank reads `in` channels and gives `out` channels. Its filter has a size in each direction, for example 5 (sound), 3 by 3 (image) or 2 by 3 by 3 (video). With `groups` = g, the input channels are cut into g equal parts, and so are the output channels: output part 1 is wired **only** to input part 1, and so on. Inside a part, every output channel is wired to every input channel, once for each place of the filter.

The layer is known only by its kind, its `groups` and the shape of its weights:

- `conv`: shape `(out, in / g, k1, k2, ...)`
- `transposed` (the layer that makes a picture bigger): shape `(in, out / g, k1, k2, ...)`

There can be 0 to 3 filter sizes. With none, the filter has just one place, as in a dense layer. Count the wires with the filter moving one step at a time, far from the borders.

The spread of the starting weights is then one of:

- `xavier`: $\sqrt{\frac{2}{\text{fan-in} + \text{fan-out}}}$
- `he-in`: $\sqrt{\frac{2}{\text{fan-in}}}$
- `he-out`: $\sqrt{\frac{2}{\text{fan-out}}}$

**Write `count_wires(shape, kind, groups, rule)`.** `shape` is a tuple of whole numbers. Return the fan-in, the fan-out and the spread.

The program around your function reads the layers and prints the results.
