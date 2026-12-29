`n` drivers ki line se reporting chart banao aur har driver ke liye batao ki wo kis jagah wale ko report karta hai.

Jagah `i` (`1` se `n`) wale driver ki service `years[i]` saal hai.

- Padosi drivers ke group me **saal sabse zyada** wala head hai. Agar `k` drivers ke sabse zyada saal barabar hon, to unhe left se gino aur driver number `k / 2` **upar round karke** lo.
- Head ke left wale ek group hain aur right wale doosra. Dono groups ke heads is head ko report karte hain.
- Shuru me poori line ek group hai.

**Har driver ke boss ki jagah batao.** Poori line ka head kisi ko report nahi karta, to `0` likho.

Function `bossSeats(years)` likho (Python aur C me: `boss_seats`).
