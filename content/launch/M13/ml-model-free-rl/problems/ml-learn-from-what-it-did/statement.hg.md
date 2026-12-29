Ek player simulate karo jo `n` moves khelte hue SARSA se `(S, A)` score table seekhta hai.

**`learn_by_playing(goes, points, start, draws, alpha, gamma, eps)` likho.** `goes[s, a]` (`(S, A)`) wo pathar hai jahan pathar `s` se move `a` le jaata hai, ya `-1` agar game khatam; `points[s, a]` uske points. `draws` ka shape `(n + 1, 2)` hai. `Q` zeros se shuru. Pathar aur moves 0 se numbered hain.

Choice number `k` (0 se) `draws` ki row `k`, pair `(u, v)`, use karta hai:

- `u < eps` ho to move `floor(v * A)` lo;
- warna ready function `best_move(row)` se row `Q[s]` ka best lo: best se `1e-9` ke andar wale scores barabar, sabse chhota number jeetta hai.

Ek move, player pathar $s$ par hai aur move $a$ chun chuka hai: points $r$ milte hain, $z$ par pahunchta hai.

1. Game chal raha ho to $z$ par agla move $b$ **abhi** chuno, table jaisi hai; wahi sach mein chala jaayega. Target $r + \gamma \, Q[z, b]$.
2. Game khatam ho to target $r$; naya game pathar `start` se shuru.
3. Seekho: $Q[s, a] \leftarrow Q[s, a] + \alpha \, (\text{target} - Q[s, a])$.
4. Naya game shuru hua ho to uska pehla move usi tarah, seekhne ke baad chuno.

Yaani move number `k` choice number `k` se aata hai. `draws` ki aakhri row sirf aakhri target ke liye hai, us move par game khatam ho to use nahi hoti.

**`n` moves ke baad `Q` aur khatam hue games ki ginti return karo.**
