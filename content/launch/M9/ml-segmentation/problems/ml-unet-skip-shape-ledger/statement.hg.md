**U-Net** ko chalaye bina uske saare sizes, crops aur parameters ki ginti nikaalo.

Input mein `C` channels hain. Levels `0` (upar) se `D - 1`; level `i` $B \cdot 2^i$ channels use karta hai.

- **Block** do `K × K` convolutions hai, stride 1, `P` zero padding; har ek side $s$ ko $s + 2P - K + 1$ banata hai. Pehla channels block ke banata hai, doosra wahi rakhta hai.
- **Down.** Levels `0, 1, ..., D - 1` par: ek block, jo us level ka **skip** store hota hai; phir `2 × 2` max pool, stride 2.
- **Bottom.** $B \cdot 2^D$ channels wala ek block.
- **Up.** Levels `D - 1, ..., 1, 0` par: `2 × 2` transposed convolution, stride 2 (sides double, channels aadhe). Skip ko us size tak **centre se crop** karke jodo. Phir $B \cdot 2^i$ channels wala block.
- **End.** `N` channels wali `1 × 1` convolution.

Har convolution, transposed bhi, mein har output channel ka ek bias:

$$\text{parameters} = (\text{kernel height} \cdot \text{kernel width} \cdot \text{channels in} + 1) \cdot \text{channels out}$$

Pooling, cropping, jodne mein koi parameter nahi.

**Sizes.** Side chalti hai agar har max pool ko **even** side mile aur har convolution kam se kam 1 side de, upar jaate hue bhi. Na chalne wali height ko **uske upar ki sabse chhoti chalne wali height** tak badhate hain; width bhi waise, alag.

**`unet_ledger(H, W, C, B, D, K, P, N)` likho.** Return karo: sach mein use `(height, width)`; levels `0` se `D - 1` ki `D` rows, har ek `(skip height, skip width, rows cropped, columns cropped, channels after joining)`; `(output height, output width)`; aur kul parameters. "Rows cropped" upar se gina (neeche se bhi utna); columns waise.
