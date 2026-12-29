Class `Fair` likho, jahan **ek sponsor ke saare stalls ek hi banner share karte hain**. Koi hold na kare to banner turant destroy hota hai; sponsor phir chahiye to **naya** banner banta hai, naya serial aur total `0`.

Diye hue: `Banner(int serial)`, jisme `serial` aur `long long total`; `Stall(shared_ptr<Banner>)`, jisme `banner` aur `long long sales`. Fair stalls ko `unique_ptr<Stall>` se own karta hai.

- `Fair(int n, int m)`: `n` jagah, sab khaali, aur `m` sponsors.
- `bool open(int p, int s)`: jagah `p` par sponsor `s` ka stall; bhari ho to `false`. Naye banners ko banne ke order mein serial `1, 2, 3, ...`.
- `long long close(int p)`: `p` ka stall hatao aur uski sales do, khaali ho to `-1`.
- `bool shift(int p, int r)`: `p` se `r` le jao, sirf jab `p` bhari aur `r` khaali ho.
- `bool sell(int p, int v)`: stall ki sales aur banner ke total mein `v` jodo; khaali ho to `false`.
- `shared_ptr<Banner> banner(int s)`: `s` ka zinda banner, ya khaali pointer. Ye kabhi banata nahi.

Program mein ek photographer ek banner pakad sakta hai, jo use zinda rakhta hai.
