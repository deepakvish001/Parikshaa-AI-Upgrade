Stamped digits ke scans par chhota network train karo aur naye scans ka digit batao.

Scan grey $H \times W$ image hai, har pixel 0 (safed) se 9 (kaala) tak whole number. Stamp 5 rows ooncha aur 3 columns chauda hai, image ke andar **kahin bhi** poora, aur scan noisy hai. Digits 0 se $K - 1$ tak.

Tumhe digits wale $n$ scans aur bina digits wale $m$ scans milte hain.

**`read_stamps(photos, digits, unseen, classes)` likho.** `photos` float array $(n, H, W)$, `digits` $n$ lambai ke integers, `unseen` $(m, H, W)$, `classes` $K$ hai. 0 se $K - 1$ tak $m$ whole numbers return karo. Inputs ko mat badalna.

**Bar:** har test mein kam se kam **80 percent** digits judge se milne chahiye. Raw pixels par seedhi line wala classifier 4 ya 5 digits par 40 percent se neeche rehta hai.

Chaar functions taiyaar hain, shapes $(N, C, H, W)$ aur kernels $(O, C, k, k)$ par:

- `conv(x, w, b)` bina padding slide karta hai, output aur ek note deta hai; `conv_back(g, w, note)` `w`, `b`, `x` ke gradients deta hai;
- `pool(x, kh, kw)` har block ka sabse bada rakhta hai, output aur note deta hai; `pool_back(g, note)` `x` ka gradient deta hai.

Ek plan jo chalta hai: conv, ReLU, pool, conv, ReLU, pool, dense. ReLU $\max(0, z)$ hai. Saare random numbers ke liye fixed seed lo. Test ko ek thread par 6 seconds milte hain; lagbhag 200 chhote steps kaafi hain.
