**Dense block**, jahan har layer saare pehle outputs dekhti hai, forward aur backward chalao.

Input `x` ka shape $(C, H, W)$ hai. Layers $l = 1, \dots, L$; layer $l$ ab tak ka sab padhti hai aur $G_l$ channels jodti hai:

$$y_l = K_l * \max(0, \; [x, y_1, \dots, y_{l-1}])$$

- Brackets channels ko ek ke baad ek jodte hain. 0 par cut sirf layer ke padhe hue par hai: **wall par bina cut wale numbers rehte hain**.
- Star kernel ko bina palte slide karta hai. $K_l$ ka shape (naye channels, ab tak ke channels, $k_l$, $k_l$) hai, $k_l$ odd. Zero padding size $H \times W$ rakhti hai.
- Output $[x, y_1, \dots, y_L]$ hai.

`g` **us poore output** ke hisaab se loss ka gradient hai, usi shape ka. $\max(0, v)$ ka slope $v > 0$ par 1, warna 0 ($v = 0$ par bhi).

**`dense_block(x, kernels, g)` likho.** `kernels` $L$ arrays ki list hai. Final output, `x` ke hisaab se gradient, aur har kernel ke gradients ki list return karo, `x` aur kernels ke shape mein. Inputs ko mat badalna.

Starter mein taiyaar: `conv(a, K)` naye channels deta hai, aur `conv_back(a, K, e)` unka gradient `e` lekar `a` aur `K` ke gradients deta hai. Saare numbers whole hain.
