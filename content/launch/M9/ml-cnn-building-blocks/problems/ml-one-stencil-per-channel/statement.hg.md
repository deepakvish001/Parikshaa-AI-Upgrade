Do patle steps mein bata convolution chalao, aur uski keemat normal layer se compare karo.

Photos ka shape $(N, C, H, W)$ hai. Pehle chaaron taraf `pad` zero rows aur columns jodo, ye $P$ hai.

**Step 1: depthwise.** `stencils` $(C, 1, k_h, k_w)$ hai: har channel ki **apni stencil**, `stride` $s$ ke kadam, palti nahi jaati, phir 0 se 6 ki range mein clip:

$$D[n, c, i, j] = \min\left(6, \max\left(0, \sum_{a, b} \text{stencils}[c, 0, a, b] \cdot P[n, c, s i + a, s j + b]\right)\right)$$

**Step 2: pointwise.** `mix` $(O, C)$ hai, `bias` mein $O$ numbers, clipping nahi:

$$Y[n, o, i, j] = \text{bias}[o] + \sum_{c} \text{mix}[o, c] \cdot D[n, c, i, j]$$

Output mein $A = (H + 2 \cdot \text{pad} - k_h)/s$ neeche round, plus 1 rows, aur $B = (W + 2 \cdot \text{pad} - k_w)/s$ neeche round, plus 1 columns.

Normal layer ke kernels $(O, C, k_h, k_w)$ hote hain aur output shape wahi. Weight guna number ke multiplications gino, padding zeros samet, bias aur clipping nahi. `share` do patle steps ki ginti divide normal layer ki ginti.

**`thin_layer(photos, stencils, mix, bias, stride, pad)` likho.** $Y$, shape $(N, O, A, B)$, aur `share` return karo. Stencils hamesha fit hoti hain. Inputs ko mat badalna.
