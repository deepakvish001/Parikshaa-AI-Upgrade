Hamare board game **Nadi Paar** mein ek token `S` patharon ke beech koodta hai, jo 0 se numbered hain. Har pathar par wahi `A` moves hain, 0 se numbered. Niyam `(S, A)` shape ki do tables hain: `goes[s, a]` wo pathar hai jahan pathar `s` se move `a` le jaata hai (ho sakta hai wahi pathar), ya `-1` agar us move se game khatam ho; `points[s, a]` us move ke points hain.

Computer player zeros ki score table `Q` se shuru karta hai, shape `(S, A)`, aur `n` moves khelta hai. Move ki har **choice** ek pair `(u, v)` leti hai; choice number `k`, 0 se gin kar, `draws` ki row `k` leti hai.

- Agar `u < eps`, to player kuch naya aazmata hai: move `floor(v * A)` leta hai.
- Warna wo row `Q[s]` mein sabse achhe score wala move leta hai. Taiyaar function `best_move(row)` use deta hai: best se `1e-9` ke andar ke scores barabar maane jaate hain, aur sabse chhota number jeetta hai.

Ek move aise chalta hai. Player pathar $s$ par hai aur $a$ pehle hi chun chuka hai. Use points $r$ milte hain aur wo $z$ par pahunchta hai.

1. Game chal raha ho to wo pathar $z$ par apna agla move $b$ **abhi** chunta hai, table jaisi hai usi se, aur aage sach mein wahi move karega. Target $r + \gamma \, Q[z, b]$ hai.
2. Game khatam hua ho to target $r$ hai. Naya game pathar `start` par shuru hota hai.
3. Phir wo seekhta hai: $Q[s, a] \leftarrow Q[s, a] + \alpha \, (\text{target} - Q[s, a])$.
4. Naya game shuru hua ho to uska pehla move isi tareeke se chuna jaata hai, seekhne ke baad.

Isliye move number `k` hamesha choice number `k` se aata hai.

**`learn_by_playing(goes, points, start, draws, alpha, gamma, eps)` likho.** `draws` ka shape `(n + 1, 2)` hai; uski aakhri row sirf aakhri move ke target ke kaam aati hai, aur wo move game khatam kare to use nahi hoti. `n` moves ke baad ka `Q` aur khatam hue games ki ginti return karo.
