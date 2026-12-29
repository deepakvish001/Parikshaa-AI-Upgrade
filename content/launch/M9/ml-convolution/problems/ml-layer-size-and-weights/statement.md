Compute the output size and number of learned numbers of one convolution layer, or say it is impossible.

A layer reads `c_in` channels of size $H \times W$ and writes `c_out`, with a $k_h \times k_w$ kernel. Each setting is given (rows, columns):

- **pad** $p$: empty rows or columns added on **both** sides;
- **stride** $s$: how far the kernel moves at a time;
- **dilation** $d$: neighbouring weights lie $d$ apart, so $k$ weights reach over $d(k - 1) + 1$ places.

The kernel starts at the first padded row and column and stays inside. Leftover rows are not used.

Channels are split into `groups` equal groups. An output channel reads only its own group's input channels, with its own $k_h \times k_w$ weights for each. With `bias` 1, every output channel also has one extra number.

**Write `layer_sheet(c_in, c_out, size, kernel, stride, pad, dilation, groups, bias)`.** `size`, `kernel`, `stride`, `pad`, `dilation` are pairs. Return `(out_h, out_w, params)`, or `None` when `groups` does not divide both `c_in` and `c_out`, or the kernel does not fit even once in a direction.
