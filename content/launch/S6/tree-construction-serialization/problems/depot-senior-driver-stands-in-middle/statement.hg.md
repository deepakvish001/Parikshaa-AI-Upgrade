Bus depot par `n` drivers ek line me khade hain, jagah `1` se `n`. Jagah `i` wale driver ki service `years[i]` saal hai.

Depot apna reporting chart aise banata hai.

- Padosi drivers ke ek group me jiske **saal sabse zyada** hon, wo group ka head banta hai. Agar `k` drivers ke saal sabse zyada aur barabar hain, to unhe left se gino aur driver number `k / 2` **upar round karke** lo.
- Head ke left wale drivers ek group hain aur right wale doosra. In dono groups ke heads is head ko report karte hain.
- Shuru me poori line ek group hai.

**Har driver ke liye batao ki wo kis jagah wale driver ko report karta hai.** Poori line ka head kisi ko report nahi karta, to `0` likho.

Function `bossSeats(years)` likho (Python aur C me: `boss_seats`).
