Diwali mele mein stalls ki `n` jagahein aur `m` sponsors hain. Har stall ek sponsor ka banner dikhata hai, aur **ek sponsor ke saare stalls ek hi banner share karte hain**. Jaise hi banner ko koi na pakde, wo destroy ho jaata hai. Baad mein sponsor phir chahiye to **naya** banner banta hai, naye serial number aur total `0` ke saath.

`Banner` aur `Stall` diye hue hain. `Banner(int serial)` mein `serial` aur `long long total` hai. `Stall(shared_ptr<Banner>)` mein `banner` aur `long long sales` hai.

**Class `Fair` likho.** Fair apne stalls ko `unique_ptr<Stall>` se own karta hai.

- `Fair(int n, int m)`: saari jagahein khaali.
- `bool open(int p, int s)` jagah `p` par sponsor `s` ka stall kholta hai. Jagah bhari ho to `false`. Naye banners ko banne ke order mein serials `1, 2, 3, ...` milte hain.
- `long long close(int p)` `p` ka stall hata kar uski sales lautata hai, jagah khaali ho to `-1`.
- `bool shift(int p, int r)` stall ko `p` se `r` le jaata hai, tabhi jab `p` bhari aur `r` khaali ho.
- `bool sell(int p, int v)` `p` ke stall ki sales aur uske banner ke total mein `v` jodta hai; jagah khaali ho to `false`.
- `shared_ptr<Banner> banner(int s)` sponsor `s` ka zinda banner deta hai, ya khaali pointer. Ye kabhi naya nahi banata.

Program mein ek photographer bhi hai jo ek banner pakad sakta hai, jisse wo zinda rehta hai.
