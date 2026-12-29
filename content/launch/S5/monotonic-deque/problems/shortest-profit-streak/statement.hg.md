Tumhe roz ke net amounts `a[1], a[2], ..., a[n]` diye hain; ghaate wala din negative hai. **Streak** lagaatar din `l..r` (`l ≤ r`) hain jinka total `a[l] + a[l+1] + ... + a[r]` **kam se kam `k`** ho.

**Sabse chhota streak dhoondo. Uski lambai aur pehla din print karo.** Kai barabar chhote hon to sabse pehla. Koi streak `k` tak na pahunche to `-1` print karo.

`t` seasons (test cases) hain; har ek ka jawab alag do. `shortestStreak(a, k)` function likho (Python aur C me: `shortest_streak`) jo ek season ke liye lambai aur pehla din lautaaye, din 1 se gine hue.

Ghaate wale dino ki wajah se lamba streak apne andar ke chhote streak se **kam** total rakh sakta hai, isliye right me badhaao, left se ghataao wali window kaam nahi karti. Totals `10^10` tak ja sakte hain: 64-bit integers use karo.
