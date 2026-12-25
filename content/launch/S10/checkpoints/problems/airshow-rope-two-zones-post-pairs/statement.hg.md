Air show ka ground ek **convex polygon** hai. Uske kono par `n` fence posts hain, jinke number **counter-clockwise** chalte hue `1` se `n` hain. Koi bhi teen posts ek seedhi line par nahi hain.

Organisers do alag posts `i` aur `j` ke beech ek seedhi rassi baandhte hain. Rassi ground ko do hisson me kaatti hai:

- **aircraft part**: wo hissa jiska border post `i` se counter-clockwise chalta hai (`i, i+1, ..., j`, `n` ke baad `1` aata hai) aur phir rassi se wapas aata hai;
- **public part**: baaki sab.

Aircraft part ke **area ka double** kam se kam `P` hona chahiye, aur public part ke **area ka double** kam se kam `Q`. Fence ke saath lagi rassi ek hisse ka area `0` chhodti hai.

**Un ordered pairs `(i, j)` ko gino jo dono zarooraten poori karte hain.** `(i, j)` aur `(j, i)` alag pairs hain: unme dono hisse adal-badal jaate hain.

Function `countRopes(x, y, p, q)` likho (Python aur C me: `count_ropes`).
