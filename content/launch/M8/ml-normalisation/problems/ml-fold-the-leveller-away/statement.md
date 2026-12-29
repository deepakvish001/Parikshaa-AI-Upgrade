Replace the normalisation layers around a convolution by **one** convolution with the same output for every input.

**A levelling layer** with $C$ channels stores `mean`, `var`, `gain`, `shift` per channel and turns each value $x$ of channel $c$ into

$$y = \text{gain}_c \cdot \frac{x - \text{mean}_c}{\sqrt{\text{var}_c + eps}} + \text{shift}_c$$

**The convolution** has $C_{in}$ input channels, $C_{out}$ output channels and $G$ groups ($G$ divides both). Both sets of channels are cut in order into $G$ equal blocks; an output channel of block $g$ sees only input block $g$. So `weight` has shape $(C_{out}, C_{in} / G, H, W)$, and for a window $x$ of shape $(C_{in}, H, W)$, with $q = C_{in} / G$ and $g$ the block of output channel $o$:

$$\text{out}_o = \text{bias}_o + \sum_{j=0}^{q-1} \sum_{a, b} \text{weight}_{o,j,a,b} \cdot x_{g q + j,\ a,\ b}$$

There is no padding.

The model part is: levelling layer `before` on the inputs (**it may be missing**), the convolution (**its bias may be missing**, then it is 0), then levelling layer `after` on the outputs, always there.

**Write `fold_layers(weight, bias, groups, before, after, eps)`.** `bias` has length $C_{out}$ or is `None`. `after` has shape $(4, C_{out})$ with rows `mean`, `var`, `gain`, `shift`; `before` is the same with $C_{in}$ columns, or `None`. Return the new weight, shaped like the old, and the new bias, of length $C_{out}$, with the same number of groups. Do not change the inputs.

The program also sends one window through **your** convolution and prints the result; it must match the three layers.
