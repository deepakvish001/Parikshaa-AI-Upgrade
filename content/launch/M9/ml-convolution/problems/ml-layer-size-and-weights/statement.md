Before a team rents a machine, it fills in an order sheet for each layer of its network: how large the output is and how many numbers the layer must learn. No image is needed, only a small sum.

A layer reads `c_in` tables (channels) of size $H \times W$ and writes `c_out` tables. It slides a kernel of $k_h \times k_w$ weights over the image, with these settings, each given first for the rows and then for the columns:

- **pad** $p$: this many empty rows or columns are added on **both** sides of the image;
- **stride** $s$: the kernel moves this many places at a time;
- **dilation** $d$: neighbouring weights lie $d$ places apart, so $d = 1$ is a normal kernel and $k$ weights reach over $d(k - 1) + 1$ places.

The kernel starts at the first padded row and column and must stay inside the padded image. Rows that are left over at the end are not used.

The channels are split into `groups` equal groups. An output channel reads only the input channels of its own group, and it has its own $k_h \times k_w$ weights for each of them. With `bias` equal to 1, every output channel also has one extra number of its own.

**Write `layer_sheet(c_in, c_out, size, kernel, stride, pad, dilation, groups, bias)`.** The arguments `size`, `kernel`, `stride`, `pad` and `dilation` are pairs (rows, columns). Return `(out_h, out_w, params)`: the height and width of the output and the count of all learned numbers. Return `None` when the layer is impossible: when `groups` does not divide both `c_in` and `c_out`, or when the kernel does not fit even once in one of the two directions.

The program around your function reads the cases and prints the results.
