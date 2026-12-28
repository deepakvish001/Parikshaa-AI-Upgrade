Before renting a GPU, a team wants the ledger of a **U-Net** for satellite photos: every size, every crop and the number of parameters. No network is run here; it is all arithmetic.

**The network.** The input has `C` channels. There are `D` levels, numbered `0` (top) to `D - 1`. Level `i` works with $B \cdot 2^i$ channels.

- A **block** is two convolutions, one after the other, each with a `K × K` kernel, stride 1 and `P` zeros of padding on every side. One convolution turns a side $s$ into $s + 2P - K + 1$. The first one changes the number of channels to that of the block, the second keeps it.
- **Way down.** At levels `0, 1, ..., D - 1`: a block, whose result is stored as the **skip** of that level; then a `2 × 2` max pool with stride 2, which halves each side.
- **Bottom.** One block with $B \cdot 2^D$ channels.
- **Way up.** At levels `D - 1, ..., 1, 0`: a `2 × 2` transposed convolution with stride 2, which doubles each side and halves the channels. The skip of this level is **cropped at its centre** to the same size and joined to it along the channels. Then a block with $B \cdot 2^i$ channels.
- **End.** A `1 × 1` convolution to `N` channels.

Every convolution, transposed ones too, has weights and one bias for each output channel:

$$\text{parameters} = (\text{kernel height} \cdot \text{kernel width} \cdot \text{channels in} + 1) \cdot \text{channels out}$$

Pooling, cropping and joining have none.

**Sizes that do not work.** A side works if every max pool receives an **even** side and every convolution gives a side of at least 1, on the way up as well. If the photo's height does not work, it is made larger to the **smallest height above it that works**. The same is done for the width, on its own.

**Write `unet_ledger(H, W, C, B, D, K, P, N)`.** Return four things: the pair `(height, width)` that is really used; a list of `D` rows for the levels `0` to `D - 1`, each `(skip height, skip width, rows cropped, columns cropped, channels after joining)`; the pair `(output height, output width)`; and the total number of parameters. "Rows cropped" is the number taken from the top, which is the same as from the bottom; columns likewise, left and right.
