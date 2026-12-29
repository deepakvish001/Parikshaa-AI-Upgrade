Residual bottleneck block mein **bugs dhoondho**: teen convolutions ka main path aur usme judne wala side path.

Maps $X$ $(N, C, H, W)$ hain. Kernels (out, in, rows, columns) hain, biases nahi, palte nahi jaate:

- `w1` $(M, C, 1, 1)$, stride 1, phir ReLU;
- `w2` $(M, M, 3, 3)$, stride $s$, zeros ka ek border, phir ReLU;
- `w3` $(O, M, 1, 1)$, stride 1.

ReLU $\max(0, z)$ hai. Teeno ke result $F(X)$ ke saath block deta hai

$$Y = \text{ReLU}(F(X) + S(X))$$

Shape wahi rahe ($s = 1$ aur $O = C$) to side path $S(X)$ khud $X$ hai. Warna wo `wp` $(O, C, 1, 1)$ se $X$ ka convolution hai, stride $s$, bina border.

**Program toota hai.** Error kabhi nahi aata aur output shape sahi hai, lekin:

- shape wahi rakhne wale blocks mein koi output us jagah ke input se kabhi chhota nahi;
- channels badhane wale blocks mein kuch outputs 0 se neeche hain;
- stride 2 aur utne hi channels wale blocks mein output par photo ka top left hissa chadha lagta hai.

**`shortcut_block(x, w1, w2, w3, wp, stride)` theek karo.** Sab float arrays; shape wahi ho to `wp` `None` hai. $Y$ return karo, $(N, O, H', W')$, $H' = ⌊(H - 1)/s⌋ + 1$, $W'$ bhi waise. Inputs ko mat badalna. Helper `conv(x, w, stride, pad)` sahi hai.
