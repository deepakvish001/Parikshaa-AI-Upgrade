Apply grouped convolution layers, shuffle channels after each, and report which inputs can reach which outputs.

`x` is `(N, C, H, W)`. A layer is `(w, b, g)`: weights `(M, C/g, kh, kw)`, `M` biases `b`, `g` groups.

**1. Grouped convolution.** The `C` input channels and the `M` output channels are cut into `g` equal groups in order. An output channel of group $a$ sees only input group $a$: kernel channel $c$ meets input channel $a \cdot C/g + c$. Stride 1, `pad` zeros on all sides, no flipping, plus bias.

**2. Shuffle.** With $m = M/g$ channels per group, channel at place $c$ of group $a$ (from 0) moves:

$$\text{old channel } a \cdot m + c \rightarrow \text{new channel } c \cdot g + a$$

The next layer reads the shuffled channels.

**Write `counters_and_shuffle(x, layers, pad)`.** Apply all layers in order with the same `pad`. Return:

- `out`: the result after the last layer and its shuffle, `(N, M, oh, ow)`, with the last layer's `M`;
- `reach`: integers `(M, C)` (last layer's `M`, first input's `C`): 1 if there is a path from that input channel to that output channel through groups and shuffles, else 0. It depends only on the connections; a weight that happens to be 0 is still a way.

Do not change the inputs.
