**`n` seats wale gol hall me har badlaav ke baad sabse chhota accha `d` aur uska `t` batao.**

- Seats ke number clockwise `1` se `n` hain, yaani seat `n` ke baad seat `1` aati hai.
- Har seat kisi party ki hai, aur parties ke number `0` se `c - 1` hain.
- **`d` se ghumana** (`1 ≤ d ≤ n`) tab **accha** hai jab koi ek number `t` ho aisa ki har seat ke liye, `d` jagah aage (clockwise) wali seat ki party = (is seat ki party + `t`) mod `c`. Saari seats ke liye wahi ek `t` chalna chahiye.
- `n` se ghumana hamesha accha hai, `t = 0` ke saath.
- `q` badlaav hote hain, aur wo bane rehte hain. Badlaav `l r v` me seat `l` se seat `r` tak clockwise (dono shaamil) har seat ki party me `v` (mod `c`) jud jaata hai. Agar `l > r` hai, to ye raasta seat `n` se seat `1` par jaata hai.

Function `hallTurns(c, seats, changes)` likho (Python aur C me: `hall_turns`) jo har badlaav ke liye ek pair `d, t` lautaye.
