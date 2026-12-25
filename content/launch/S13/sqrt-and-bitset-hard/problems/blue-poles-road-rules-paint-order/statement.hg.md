Sheher me `n` crossings aur `m` sadkein hain. Har crossing par ek signal ka khamba hai, aur har khambe ko blue ya white rangna hai. Har sadak do alag crossings ko jodti hai aur uska ek niyam hai:

- niyam `0`: dono siron ke khambon ka rang **same** hona chahiye;
- niyam `1`: dono siron ke khambon ka rang **alag** hona chahiye.

Rangai tab allowed hai jab har sadak ka niyam poora ho. Number `k` **possible** hai agar kisi allowed rangai me theek `k` blue khambe hon. Store me `h` khambon ka blue paint pehle se rakha hai.

**Batao ki kitne alag `k` possible hain, aur kaunsa possible `k`, `h` ke sabse paas hai.** Agar do possible numbers barabar paas hon, to chhota wala lo. Agar koi rangai allowed nahi hai, to jawab sirf `-1` hai.

Do crossings ke beech ek se zyada sadkein ho sakti hain, aur unke niyam aapas me takra bhi sakte hain.

Function `bluePoles(n, roads, h)` likho (Python aur C me: `blue_poles`) jo dono numbers lautaye; koi rangai allowed na ho to pehla number `0` ho.
