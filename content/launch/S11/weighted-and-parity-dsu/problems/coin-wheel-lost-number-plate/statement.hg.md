Ek wheel par circle me `K` slots hain, clockwise numbered, par `K` pata nahi; do coins ek slot me ho sakte hain. `n` coins aur `q` lines hain:

- `1 a b d`: coin `a` ke slot se `d` steps clockwise chalo to coin `b` ke slot par pahunchoge. Steps kai chakkar laga sakte hain.
- `2 a b`: coin `a` se coin `b` tak kitne steps hain?

Har note sach hai. Sirf ab tak padhi lines use karo.

**Har note ke baad sabse bada `K` print karo jo saare notes par fit ho, ya `0` agar koi sabse bada nahi. Har sawaal ke liye steps print karo, ya `?` agar notes dono coins ko link nahi karte.**

Coins linked hain agar notes ki chain unhe jodti hai. Sabse bada `K` na ho to chain se ek seedha number of steps milta hai (chain ke ulte step minus ginta hai); wahi print karo, negative ho tab bhi. Warna sabse bada `K` lo aur `0` se `K - 1` tak ke clockwise steps print karo.

Function `wheelLog(n, lines)` likho (Python aur C me: `wheel_log`) jo output lines text ke roop me lautaye.
