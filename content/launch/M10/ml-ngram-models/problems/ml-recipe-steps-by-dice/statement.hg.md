Bigram counts se naye steps shabd dar shabd banao. Har agla shabd diye gaye random numbers se chuna jaata hai, isliye zyada aane wale shabd zyada chune jaate hain.

- `counts`: whole numbers, shape `(V + 1, V + 1)`. Rows `0` se `V - 1` shabd hain aur row `V` step ki shuruaat hai. Columns `0` se `V - 1` agla shabd hain aur column `V` step ka ant hai.
- `dice`: shape `(n, L)`. Row `i` me step `i` ke random numbers hain, har ek $u$ jahan $0 \le u < 1$.

Step `i` ke liye row `V` se shuru karo. `s = 0, 1, ..., L - 1` ke liye:

1. $T$ us row ka sum hai jisme tum ho. Agar $T = 0$, to step yahin khatam.
2. $u$ = `dice[i, s]` lo. Row ke counts baayein se jodte jao. **Pehla** column $j$ chuno jiska running sum $u \cdot T$ **se bada** ho:

$$c_0 + c_1 + \dots + c_j > u \cdot T$$

3. Agar $j$, `V` hai, to step khatam. Nahi to shabd $j$ jagah `s` par likha jaata hai, aur tum row $j$ par jaate ho.

**`roll_steps(counts, dice)` likho.** Likhe gaye shabdon ka `(n, L)` shape ka int array return karo. Step khatam hone ke baad ki har jagah me `-1` hai. Step me zyada se zyada `L` shabd hote hain. Bache hue numbers koi doosra step use nahi karta. Har $u$, $1/256$ ka multiple hai, isliye $u \cdot T$ me rounding error nahi hota.

Function ke aas paas ka program cases padhta hai aur rows print karta hai.
