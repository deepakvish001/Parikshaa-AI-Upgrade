**Har number `n` ke liye wo sabse chhota number print karo jo `n` se bada ho aur theek wahi digits use kare, ya `-1` agar koi na ho.** `n = 1432` ke liye digits 1, 2, 3, 4 wale bade numbers 2134, 2143, 2314, aur aage hain, isliye jawab `2134` hai; `n = 4321` ka koi nahi.

- Wahi digits, utni hi baar: `115` se `151` ban sakta hai, `155` nahi.
- Jawab me `n` jitne hi digits hain (0 se shuru nahi ho sakta).
- `n` `10^18` tak ho sakta hai: 64-bit integer me padho.

`nextPerm(d)` function likho (Python aur C me: `next_perm`) jo digit array `d` ko dictionary order ke agle arrangement me badle aur true de, ya `d` pehle se sabse bada ho to false. `nextBigger(n)` (Python aur C me: `next_bigger`) ise use karta hai. Steps khud likho, C++ ke `next_permutation` se nahi:

- **pivot** dhoondo: right se pehla digit jo apne baad wale se chhota ho (koi na ho to false);
- use uske **right ke sabse chhote aise digit se swap karo jo usse bada ho**;
- pivot ke baad ka sab **reverse** karo.
