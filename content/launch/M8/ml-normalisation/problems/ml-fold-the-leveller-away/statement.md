A trained image model is going onto a cheap phone. Around one of its convolutions sit levelling layers that now only use stored numbers. They cost time and memory at every picture. Replace them all by **one** convolution that gives the same output for every input.

**A levelling layer** with $C$ channels stores four numbers a channel: `mean`, `var`, `gain`, `shift`. It turns every value $x$ of channel $c$ into

$$y = \text{gain}_c \cdot \frac{x - \text{mean}_c}{\sqrt{\text{var}_c + eps}} + \text{shift}_c$$

**The convolution** has $C_{in}$ input channels, $C_{out}$ output channels and $G$ groups. $G$ divides both. The input channels are cut in order into $G$ equal blocks, and so are the output channels; an output channel of block $g$ sees only the input channels of block $g$. So `weight` has shape $(C_{out},\ C_{in} / G,\ H, W)$, and for a window $x$ of shape $(C_{in}, H, W)$, with $q = C_{in} / G$ and $g$ the block of output channel $o$:

$$\text{out}_o = \text{bias}_o + \sum_{j=0}^{q-1} \sum_{a, b} \text{weight}_{o,j,a,b} \cdot x_{g q + j,\ a,\ b}$$

The window slides over the picture without any padding.

The part of the model is: levelling layer `before` on the input channels (**it may be missing**), then the convolution (**its bias may be missing**, then it is 0), then levelling layer `after` on the output channels, which is always there.

**Write `fold_layers(weight, bias, groups, before, after, eps)`.** `bias` is an array of length $C_{out}$ or `None`. `after` is an array of shape $(4, C_{out})$ with the rows `mean`, `var`, `gain`, `shift`; `before` is the same with $C_{in}$ columns, or `None`. Return the new weight, with the shape of the old one, and the new bias, of length $C_{out}$. The new convolution has the same number of groups. Do not change the inputs.

To prove it, the program around your function also sends one given window through **your** convolution and prints what comes out. It must be what the three layers give.
