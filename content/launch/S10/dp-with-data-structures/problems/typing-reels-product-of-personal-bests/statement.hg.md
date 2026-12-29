Rounds ke har non-empty selection ke points ka jod nikaalo.

- `n` speed rounds hain. Round `i` ki speed `s[i]` hai.
- **Reel** rounds ka koi bhi non-empty selection hai, khele gaye kram me.
- Reel me round **personal best** hai agar uski speed usse pehle wale har round se **strictly zyada** ho. Reel ka pehla round hamesha hota hai.
- Reel ke **points** uske personal bests ki speeds ka **product** hain.

**Saari reels ke points ka sum nikaalo**, modulo `1000000007`. Alag rounds chunne wali reels alag hain, chahe speeds same dikhein.

Function `totalPoints(n, s)` likho (Python aur C me: `total_points`) jo ye sum lautaye.
