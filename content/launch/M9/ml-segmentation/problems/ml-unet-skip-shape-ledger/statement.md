Compute every size, crop and the parameter count of a **U-Net**, without running it.

The input has `C` channels. Levels `0` (top) to `D - 1`; level `i` uses $B \cdot 2^i$ channels.

- A **block** is two `K × K` convolutions, stride 1, `P` zero padding; each turns a side $s$ into $s + 2P - K + 1$. The first changes channels to the block's, the second keeps them.
- **Down.** At levels `0, 1, ..., D - 1`: a block, stored as that level's **skip**; then a `2 × 2` max pool with stride 2, which halves each side.
- **Bottom.** One block with $B \cdot 2^D$ channels.
- **Up.** At levels `D - 1, ..., 1, 0`: a `2 × 2` transposed convolution, stride 2 (doubles sides, halves channels). The skip is **centre cropped** to that size and concatenated. Then a block with $B \cdot 2^i$ channels.
- **End.** A `1 × 1` convolution to `N` channels.

Every convolution, transposed too, has one bias per output channel:

$$\text{parameters} = (\text{kernel height} \cdot \text{kernel width} \cdot \text{channels in} + 1) \cdot \text{channels out}$$

Pooling, cropping, concatenating have none.

**Sizes.** A side works if every max pool gets an **even** side and every convolution gives a side of at least 1, going up too. A height that does not work is grown to the **smallest height above that works**; width likewise, on its own.

**Write `unet_ledger(H, W, C, B, D, K, P, N)`.** Return: the `(height, width)` really used; `D` rows for levels `0` to `D - 1`, each `(skip height, skip width, rows cropped, columns cropped, channels after joining)`; the `(output height, output width)`; and total parameters. "Rows cropped" counts from the top (same as bottom); columns likewise.
