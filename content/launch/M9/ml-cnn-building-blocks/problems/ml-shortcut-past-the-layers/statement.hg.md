Ek toll plaza gehre network se number plates padhta hai. Uske blocks mein do raaste hain. **Main road** par teen convolutions hain: 1 by 1 ka ek jo channels kam karta hai, 3 by 3 ka ek, aur 1 by 1 ka ek jo unhe phir zyada karta hai. **Side road** input ko inke bagal se le jaata hai, aur dono raaste jod diye jaate hain.

Maps $X$ ka shape $(N, C, H, W)$ hai: photo, channel, row, column. Saare kernels ka shape (out, in, rows, columns) hai aur koi bias nahi hai:

- `w1`, shape $(M, C, 1, 1)$, stride 1, phir ReLU;
- `w2`, shape $(M, M, 3, 3)$, stride $s$, har taraf zeros ka ek border, phir ReLU;
- `w3`, shape $(O, M, 1, 1)$, stride 1.

ReLU ka matlab $\max(0, z)$ hai. Kernels bina ghumaye slide karte hain. In teen steps ke result ko $F(X)$ kaho. Block ko ye return karna hai:

$$Y = \text{ReLU}(F(X) + S(X))$$

Side road $S(X)$ khud $X$ hai jab block shape bachata hai, yaani jab $s = 1$ **aur** $O = C$ ho. Baaki har case mein wo $X$ ka convolution hai, kernel `wp` ke saath jiska shape $(O, C, 1, 1)$ hai, stride $s$, bina border.

**Starter ka program kharab hai.** Wo kabhi error se nahi rukta, aur output ka shape hamesha sahi hota hai. Team ko ye dikhta hai:

- jo blocks shape bachate hain, unme koi bhi output usi jagah ke input se chhota nahi hota;
- jo blocks zyada channels banate hain, unme kuch outputs 0 se neeche hote hain;
- stride 2 aur pehle jitne hi channels wale blocks mein lagta hai ki output par photo ka upar baayan hissa chipka hua hai.

**`shortcut_block(x, w1, w2, w3, wp, stride)` ko theek karo.** Saare arrays float arrays hain, aur jab block shape bachata hai tab `wp` `None` hota hai. $(N, O, H', W')$ shape ka $Y$ return karo, jahan $H' = ⌊(H - 1)/s⌋ + 1$ hai aur $W'$ ke liye bhi yahi. Inputs ko mat badalna. Helper `conv(x, w, stride, pad)` sahi hai, aur function ke aas paas ka program bhi.
