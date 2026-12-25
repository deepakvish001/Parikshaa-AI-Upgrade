Ek space telescope ki electronics `n` modules ka ek rooted tree hai. Module `1` root hai, aur baaki har module `i` apne parent `p[i]` se ek cable se juda hai. Har module par ek sensor hai jo frequency `f[i]` par vibrate karta hai.

Do **alag** modules **clash** karte hain agar unki frequencies ka farak zyada se zyada `K` ho, yaani `|f[x] - f[y]| ≤ K`.

Module `v` ki **assembly** hai `v` aur uske neeche ke saare modules. Do modules ki doori unke beech ke raaste ke cables ki ginti hai.

**Har module `v` ke liye uski assembly ke do clash karne wale modules ki sabse chhoti doori nikalo.** Agar assembly me koi clash wala pair nahi, to `v` ki value `-1` hai.

Function `closestClash(n, k, f, parent)` likho (Python aur C me: `closest_clash`) jo ye `n` values lautaye.
