Ek phone widget me `k` photo frames hain. Photos `1, 2, 3, ...` ek ek karke aati hain. Pehli `k` photos frames `1` se `k` me chali jaati hain.

Uske baad har photo `i` ke liye phone ke paas ek random number `r_i` hai. Maano `p = r_i % i + 1`. Agar `p ≤ k` hai, to photo `i` frame `p` wali photo ki jagah le leti hai. Warna photo `i` dikhayi nahi jaati.

Baad me user sawaal `t f` puchta hai: **photo `t` aane ke theek baad frame `f` me kaunsi photo thi?** Agar tab frame `f` khaali tha, to jawab `0` hai.

Function `framePhotos(n, k, draws, queries)` likho (Python aur C me: `frame_photos`) jo jawab lautaye.
