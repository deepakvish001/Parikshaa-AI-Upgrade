Ek rangoli team ek lambi deewar par kaam karti hai. Har artist wahan lage **saare** sketches dekhta hai, kuch naye jodta hai, aur kuch bhi kabhi utaara nahi jaata. Network ka ek block bhi isi tarah kaam kar sakta hai.

Input `x` ka shape $(C, H, W)$ hai: channel, row, column. Deewar par sabse pehle wahi lagta hai. Phir layers $l = 1, \dots, L$ aati hain. Layer $l$ deewar par lagi har cheez dekhti hai, saare channels usi kram mein jisme wo lage the, aur $G_l$ naye channels jodti hai:

$$y_l = K_l * \max(0, \; [x, y_1, \dots, y_{l-1}])$$

- Square brackets channels ko ek ke baad ek rakhte hain. 0 par kaatna sirf us par hota hai jo layer padhti hai: **deewar par bina kaate hue numbers rehte hain**.
- Star ka nishaan kernel ko bina ghumaye chalata hai. $K_l$ ka shape (naye channels, ab tak deewar par lage channels, $k_l$, $k_l$) hai aur $k_l$ odd hai. Sketches ke chaaron taraf zeros se size $H \times W$ hi rehta hai.
- Block ka output ant mein poori deewar hai: $[x, y_1, \dots, y_L]$.

Phir baaki network `g` deta hai, yaani **us poori deewar** ke hisaab se loss ka gradient, usi shape mein. $\max(0, v)$ ka slope $v > 0$ par 1 hai aur baaki jagah 0, $v = 0$ par bhi.

**`dense_block(x, kernels, g)` likho.** `kernels` $L$ arrays ki list hai. Teen cheezein return karo: aakhri deewar, `x` ke hisaab se loss ka gradient, aur har kernel ke gradient ki list, `x` aur kernels ke shapes mein. Inputs ko mat badalna.

Ek akeli layer ke do functions starter mein taiyaar hain: `conv(a, K)` naye channels deta hai, aur `conv_back(a, K, e)` in naye channels ka gradient `e` lekar `a` aur `K` ke gradients return karta hai. Diye gaye saare numbers poore hain, aur saare results bhi. Function ke aas paas ka program cases padhta hai aur result print karta hai.
