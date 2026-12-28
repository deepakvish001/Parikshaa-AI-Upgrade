GPU kiraye par lene se pehle ek team ko satellite photos wale **U-Net** ka bahi-khata chahiye: har size, har crop aur parameters ki ginti. Yahan koi network nahi chalta; sab hisaab hai.

**Network.** Input mein `C` channels hain. `D` levels hain, `0` (sabse upar) se `D - 1` tak. Level `i` mein $B \cdot 2^i$ channels hote hain.

- **Block** yaani ek ke baad ek do convolutions, har ek `K × K` kernel, stride 1 aur har taraf `P` zeros ki padding ke saath. Ek convolution side $s$ ko $s + 2P - K + 1$ bana deta hai. Pehla channels ki ginti ko block wali ginti banata hai, doosra use waisa hi rakhta hai.
- **Neeche ka raasta.** Levels `0, 1, ..., D - 1` par: ek block, jiska result us level ka **skip** bankar rakha jaata hai; phir stride 2 wala `2 × 2` max pool, jo har side ko aadha karta hai.
- **Sabse neeche.** Ek block, $B \cdot 2^D$ channels ke saath.
- **Upar ka raasta.** Levels `D - 1, ..., 1, 0` par: stride 2 wala `2 × 2` transposed convolution, jo har side ko double aur channels ko aadha karta hai. Is level ka skip **beech se crop** hokar usi size ka banta hai aur channels ki disha mein isse jud jaata hai. Phir $B \cdot 2^i$ channels wala block.
- **Ant.** `N` channels tak ek `1 × 1` convolution.

Har convolution mein, transposed mein bhi, weights hain aur har output channel ka ek bias:

$$\text{parameters} = (\text{kernel height} \cdot \text{kernel width} \cdot \text{channels in} + 1) \cdot \text{channels out}$$

Pooling, crop aur jodne mein koi parameter nahi.

**Jo sizes nahi chalte.** Side tab chalti hai jab har max pool ko **even** side mile aur har convolution kam se kam 1 ki side de, upar ke raaste mein bhi. Agar photo ki height nahi chalti, to use badha kar **usse upar ki sabse chhoti chalne wali height** banaya jaata hai. Width ke saath bhi yahi, alag se.

**`unet_ledger(H, W, C, B, D, K, P, N)` likho.** Chaar cheezein return karo: sach mein istemaal hui jodi `(height, width)`; levels `0` se `D - 1` ki `D` rows ki list, har ek `(skip height, skip width, rows cropped, columns cropped, channels after joining)`; jodi `(output height, output width)`; aur parameters ki kul ginti. "Rows cropped" yaani upar se kaati gayi rows, neeche se bhi utni hi; columns bhi waise hi, baayein aur daayein.
