A railway station counts its crowd on a tiny computer. To save work, a layer splits its channels among `g` separate counters: each counter sees only its own channels. Then a shuffle deals the results out, so that the next layer's counters get a mix.

The photos `x` have shape `(N, C, H, W)`: photo, channel, row, column. One layer is a tuple `(w, b, g)`. Its weights `w` have shape `(M, C/g, kh, kw)` and `b` holds `M` biases. It does two things.

**1. Grouped sliding.** The `C` input channels are cut into `g` equal groups in order, and so are the `M` output channels. An output channel of group $a$ slides its kernel over the input channels of group $a$ only: channel $c$ of the kernel meets channel $a \cdot C/g + c$ of the input. Stride 1, `pad` zeros on all four sides, no flipping, and the bias is added.

**2. Shuffle.** With $m = M/g$ channels in a group, the channel at place $c$ of group $a$ (both from 0) moves:

$$\text{old channel } a \cdot m + c \rightarrow \text{new channel } c \cdot g + a$$

The next layer reads the shuffled channels.

**Write `counters_and_shuffle(x, layers, pad)`.** Apply all layers in order, with the same `pad` in each. Return two arrays:

- `out`: the result after the last layer and its shuffle, shape `(N, M, oh, ow)` with the last layer's `M`.
- `reach`: whole numbers of shape `(M, C)`, with the last layer's `M` and the first input's `C`. The entry is 1 if there is a way from that input channel to that output channel through the groups and shuffles, and 0 if not. It depends only on how the channels are connected. A weight that happens to be 0 is still a way.

Do not change the inputs.
