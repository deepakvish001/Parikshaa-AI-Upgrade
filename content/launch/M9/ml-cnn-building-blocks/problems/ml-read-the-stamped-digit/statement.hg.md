Ek post office har parcel slip par ek digit ka stamp lagata hai aur use scan karta hai. Clerk jaldi mein hai, isliye stamp slip par **kahin bhi** lag jaata hai, aur scan mein noise hai.

Ek scan $H \times W$ pixels ki grey image hai, index (row, column). Har pixel 0 (safed) se 9 (kaala) tak ka poora number hai. Stamp 5 rows ooncha aur 3 columns chauda hai aur hamesha poora image ke andar hota hai. Digits 0 se $K - 1$ tak hain.

Tumhe $n$ scans unke digits ke saath milte hain aur $m$ scans bina digit ke. In $m$ scans mein se har ek ka digit batao.

**`read_stamps(photos, digits, unseen, classes)` likho.** `photos` $(n, H, W)$ shape ka float array hai, `digits` $n$ lambai ka integer array, `unseen` $(m, H, W)$ shape ka float array, aur `classes` $K$ hai. 0 se $K - 1$ tak ke $m$ poore numbers return karo. Inputs ko mat badalna.

**Bar:** har test mein tumhare kam se kam **80 percent** digits judge ke digits se milne chahiye. Raw pixels par seedhi line wala classifier 4 ya 5 digits hone par 40 percent se neeche rehta hai.

Starter mein chaar taiyaar functions hain, taaki tum gradients dobara nikale bina ek chhota network train kar sako. Wahan images ka shape $(N, C, H, W)$ hai aur kernels ka $(O, C, k, k)$:

- `conv(x, w, b)` bina padding ke slide karta hai aur output aur ek note return karta hai; `conv_back(g, w, note)` `w`, `b` aur `x` ke gradients return karta hai;
- `pool(x, kh, kw)` har block ki sabse badi value rakhta hai aur output aur ek note return karta hai; `pool_back(g, note)` `x` ka gradient return karta hai.

Ek plan jo chalta hai: conv, ReLU, pool, conv, ReLU, pool, dense. ReLU ka matlab $\max(0, z)$ hai. Saare random numbers ke liye ek fixed seed rakho. Ek test ke paas ek thread par 6 seconds hain; lagbhag 200 chhote steps kaafi hain.
